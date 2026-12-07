import { computed, ref, watch } from 'vue';
import { keyMessage, slides } from '@/constants/slides';

const veevaSlide = document.querySelector('meta[name="clm-slide"]')?.content;

export const veeva = veevaSlide !== undefined;

const readSlide = () => {
	if (veeva)
		return Math.max(
			0,
			slides.findIndex((slide) => slide.id === veevaSlide),
		);
	const param = new URLSearchParams(window.location.search).get('slide');
	const value = Number(param);
	return param !== null && param !== '' && Number.isInteger(value) && value >= 0 && value < slides.length ? value : null;
};

export function useSlides() {
	const linked = readSlide();
	const index = ref(linked ?? 0);
	const current = computed(() => slides[index.value]);

	const go = (value) => {
		if (value < 0 || value >= slides.length || value === index.value) return;
		if (veeva) {
			window.location.href = `veeva:gotoSlide(${keyMessage(slides[value])}.zip)`;
			return;
		}
		index.value = value;
	};

	if (!veeva) {
		watch(index, (value) => {
			const url = new URL(window.location.href);
			url.searchParams.set('slide', value);
			window.history.replaceState(null, '', url);
		});
	}

	return {
		index,
		current,
		count: slides.length,
		linked: veeva ? linked > 0 : linked !== null,
		go,
		next: () => go(index.value + 1),
		prev: () => go(index.value - 1),
	};
}
