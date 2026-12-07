import { onBeforeUnmount, onMounted } from 'vue';
import gsap from 'gsap';

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const countUp = (timeline, targets, position = 0, stagger = 0.15) => {
	gsap.utils.toArray(targets).forEach((element, index) => {
		const value = Number(element.dataset.value);
		const decimals = Number(element.dataset.decimals ?? 0);
		const suffix = element.dataset.suffix ?? '';
		const counter = { value: 0 };
		const render = () => {
			element.textContent = `${counter.value.toFixed(decimals)}${suffix}`;
		};
		render();
		timeline.to(counter, { value, duration: 1.2, ease: 'power2.out', onUpdate: render }, position + index * stagger);
	});
};

export const revealChart = (element, delay = 0.3) => {
	if (reducedMotion()) return;
	const timeline = gsap.timeline({ delay });
	timeline.from(element.querySelectorAll('.column-chart__bar'), {
		height: (index, bar) => parseFloat(bar.style.width),
		duration: 1,
		stagger: 0.25,
		ease: 'power2.inOut',
	});
	countUp(timeline, element.querySelectorAll('.column-chart__value'), 0.1, 0.25);
};

export const useIntro = (root, build) => {
	let context;

	onMounted(() => {
		context = gsap.context(() => {
			const timeline = gsap.timeline({ defaults: { duration: 0.9, ease: 'power3.out' } });
			const reduced = reducedMotion();
			build(timeline, reduced);
			if (reduced) timeline.progress(1);
		}, root.value);
	});

	onBeforeUnmount(() => context?.revert());
};
