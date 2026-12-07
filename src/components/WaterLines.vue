<script setup>
defineProps({
	top: { type: Number, default: 826 },
	band: { type: Boolean, default: true },
});
</script>

<template>
	<div class="water-lines" aria-hidden="true">
		<span class="water-lines__lines" :style="{ top: `${top}px`, height: `${1510 - top}px` }" />
		<span v-if="band" class="water-lines__band" />
	</div>
</template>

<style scoped lang="scss">
.water-lines {
	position: absolute;
	inset: 0;
	pointer-events: none;

	&__lines {
		position: absolute;
		left: 0;
		width: 1799px;
		background: repeating-linear-gradient(180deg, rgba(255, 255, 255, 0.4) 0 2px, transparent 2px 27.3px);
	}

	&__band {
		position: absolute;
		top: 665px;
		left: 0;
		width: $content-width;
		height: 491px;
		background: linear-gradient(
			180deg,
			rgba(172, 202, 209, 0) 0%,
			rgba(172, 202, 209, 1) 30.2%,
			rgba(172, 202, 209, 1) 68.8%,
			rgba(172, 202, 209, 0) 100%
		);
	}
}
</style>
