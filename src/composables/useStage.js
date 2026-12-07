import { computed } from 'vue';
import { useWindowSize } from '@vueuse/core';

export const STAGE_WIDTH = 2048;
export const STAGE_HEIGHT = 1536;

export function useStage() {
	const { width, height } = useWindowSize();
	const scale = computed(() => Math.min(width.value / STAGE_WIDTH, height.value / STAGE_HEIGHT));

	const style = computed(() => ({
		transform: `translate(-50%, -50%) scale(${scale.value})`,
	}));

	return { scale, style };
}
