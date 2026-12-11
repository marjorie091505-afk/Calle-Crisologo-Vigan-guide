import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const scrollProgress = document.querySelector('[data-scroll-progress]');

if (scrollProgress) {
	gsap.fromTo(
		scrollProgress,
		{ scaleX: 0 },
		{
			scaleX: 1,
			ease: 'none',
			scrollTrigger: {
				trigger: document.documentElement,
				start: 'top top',
				end: 'max',
				scrub: true,
				invalidateOnRefresh: true,
			},
		},
	);
}

const motion = gsap.matchMedia();

motion.add('(prefers-reduced-motion: no-preference)', () => {
	const homeIntro = document.querySelector('[data-home-intro]');

	if (homeIntro) {
		const homeIntroTimeline = gsap.timeline({
			defaults: {
				duration: 0.6,
				ease: 'power2.out',
			},
		});

		homeIntroTimeline.from(homeIntro.children, {
			autoAlpha: 0,
			y: 20,
			stagger: 0.12,
			clearProps: 'all',
		});
	}

	const pageHeading = document.querySelector('[data-page-heading]');

	if (pageHeading) {
		gsap.from(pageHeading, {
			autoAlpha: 0,
			y: 18,
			duration: 0.55,
			ease: 'power2.out',
			clearProps: 'all',
		});
	}

	gsap.utils.toArray('.reveal').forEach((element) => {
		gsap.from(element, {
			autoAlpha: 0,
			y: 24,
			duration: 0.6,
			ease: 'power2.out',
			clearProps: 'all',
			scrollTrigger: {
				trigger: element,
				start: 'top 88%',
				toggleActions: 'play none none none',
			},
		});
	});
});
