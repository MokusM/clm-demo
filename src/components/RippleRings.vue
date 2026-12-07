<script setup>
import { rings } from '@/constants/decor';

defineProps({
	x: { type: Number, required: true },
	y: { type: Number, required: true },
	size: { type: Number, required: true },
});
</script>

<template>
	<svg
		class="ripple-rings"
		:style="{ left: `${x}px`, top: `${y}px`, width: `${size}px`, height: `${size}px` }"
		viewBox="-1 -1 2 2"
		aria-hidden="true"
	>
		<circle v-for="ring in rings" :key="ring" class="ripple-rings__ring" :r="ring" />
	</svg>
</template>

<style scoped lang="scss">
.ripple-rings {
	position: absolute;
	overflow: visible;
	pointer-events: none;

	&__ring {
		fill: none;
		stroke: #fff;
		stroke-width: 1px;
		vector-effect: non-scaling-stroke;
	}
}
</style>
