import { Resend } from 'resend';

const maxRequestBytes = 10_000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const jsonResponse = (message, status) =>
	new Response(JSON.stringify({ message }), {
		status,
		headers: {
			'content-type': 'application/json; charset=utf-8',
			'cache-control': 'no-store',
		},
	});

const isRecord = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);

const resendFailureMessage = (statusCode) => {
	if (statusCode === 401 || statusCode === 403) {
		return 'Email setup needs attention. The site owner must replace the Resend API key in Vercel and check its permissions.';
	}
	if (statusCode === 422) {
		return 'Resend rejected the sender or recipient. Verify the sender domain, or use the Resend account email for testing.';
	}
	if (statusCode === 429) {
		return 'The email service is temporarily rate-limited. Please wait a moment and try again.';
	}
	return 'The email service is temporarily unavailable. Please try again later.';
};

export const prerender = false;

/** @type {import('astro').APIRoute} */
export const POST = async ({ request }) => {
	const origin = request.headers.get('origin');
	if (origin && origin !== new URL(request.url).origin) {
		return jsonResponse('Cross-origin form submissions are not allowed.', 403);
	}

	const contentType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase();
	if (contentType !== 'application/json') {
		return jsonResponse('Submit the contact form using JSON.', 415);
	}

	const contentLength = Number(request.headers.get('content-length') ?? '0');
	if (contentLength > maxRequestBytes) {
		return jsonResponse('The submitted message is too large.', 413);
	}

	/** @type {unknown} */
	let payload;
	try {
		const body = await request.text();
		if (new TextEncoder().encode(body).byteLength > maxRequestBytes) {
			return jsonResponse('The submitted message is too large.', 413);
		}
		payload = JSON.parse(body);
	} catch {
		return jsonResponse('The request body must be valid JSON.', 400);
	}

	if (!isRecord(payload)) {
		return jsonResponse('The submitted form is invalid.', 400);
	}

	const name = typeof payload.name === 'string' ? payload.name.trim() : '';
	const email = typeof payload.email === 'string' ? payload.email.trim() : '';
	const message = typeof payload.message === 'string' ? payload.message.trim() : '';
	const website = typeof payload.website === 'string' ? payload.website.trim() : '';

	if (website) {
		return jsonResponse('The submitted form is invalid.', 400);
	}

	if (
		!name ||
		name.length > 100 ||
		!emailPattern.test(email) ||
		email.length > 254 ||
		!message ||
		message.length > 5000
	) {
		return jsonResponse('Enter a valid name, email address, and message.', 400);
	}

	const apiKey = import.meta.env.RESEND_API_KEY?.trim();
	const recipient = import.meta.env.CONTACT_TO_EMAIL?.trim();
	const sender =
		import.meta.env.CONTACT_FROM_EMAIL?.trim() || 'Vigan Field Guide <onboarding@resend.dev>';

	if (!apiKey || !recipient) {
		console.error('Contact email is not configured. Set RESEND_API_KEY and CONTACT_TO_EMAIL.');
		return jsonResponse('The contact form is not configured yet. Please try again later.', 503);
	}

	try {
		const resend = new Resend(apiKey);
		const { error } = await resend.emails.send({
			from: sender,
			to: [recipient],
			replyTo: email,
			subject: 'New Vigan Field Guide inquiry',
			text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
		});

		if (error) {
			console.error('Resend rejected the contact email request.', {
				name: error.name,
				statusCode: error.statusCode,
			});
			return jsonResponse(resendFailureMessage(error.statusCode), 502);
		}
	} catch (error) {
		console.error(
			'Contact email delivery failed.',
			error instanceof Error ? error.name : 'Unknown error',
		);
		return jsonResponse('The email service is temporarily unavailable. Please try again later.', 502);
	}

	return jsonResponse('Your message was sent successfully.', 200);
};
