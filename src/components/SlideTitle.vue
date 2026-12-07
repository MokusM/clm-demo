<script setup>
defineProps({
	icon: { type: String, default: 'wave' },
	width: { type: Number, default: 911 },
	compact: { type: Boolean, default: false },
});
</script>

<template>
	<h1 class="slide-title" :class="[`slide-title--${icon}`, { 'slide-title--compact': compact }]" :style="{ width: `${width}px` }">
		<svg v-if="icon === 'wave'" class="slide-title__icon" width="112" height="36" viewBox="0 0 112 36" fill="none" aria-hidden="true">
			<path
				d="M109.67 9.12C106.98 6.02 103.93 2.5 97.97 2.5s-9.01 3.52-11.7 6.62c-2.58 2.97-4.81 5.54-9.4 5.54-4.58 0-6.81-2.57-9.39-5.54C64.79 6.02 61.74 2.5 55.78 2.5s-9.01 3.52-11.7 6.62c-2.58 2.97-4.81 5.54-9.39 5.54-4.59 0-6.82-2.57-9.4-5.54C22.6 6.02 19.55 2.5 13.59 2.5S4.58 6.02 1.89 9.12"
			/>
			<path
				d="M109.67 27.95c-2.69-3.1-5.74-6.62-11.7-6.62s-9.01 3.52-11.7 6.62c-2.58 2.98-4.81 5.55-9.4 5.55-4.58 0-6.81-2.57-9.39-5.55-2.69-3.1-5.74-6.62-11.7-6.62s-9.01 3.52-11.7 6.62c-2.58 2.98-4.81 5.55-9.39 5.55-4.59 0-6.82-2.57-9.4-5.55-2.69-3.1-5.74-6.62-11.7-6.62S4.58 24.85 1.89 27.95"
			/>
		</svg>
		<svg v-else class="slide-title__icon" width="106" height="39" viewBox="0 0 106 39" aria-hidden="true">
			<path d="M0 2.5h106M0 19.5h106M0 36.5h106" />
		</svg>
		<slot />
	</h1>
</template>

<style scoped lang="scss">
.slide-title {
	position: absolute;
	top: 48px;
	left: 129px;
	color: $red;
	font-size: 60px;
	font-weight: 500;
	line-height: 70.3px;

	&__icon {
		position: absolute;
		stroke: currentColor;
		stroke-width: 5px;
	}

	&--wave &__icon {
		top: 17.6px;
		left: -133.5px;
	}

	&--lines {
		color: $teal;
	}

	&--compact {
		top: 47px;
		left: 130px;
		font-size: 56px;
		line-height: 65.6px;
	}

	&--lines &__icon {
		top: 12px;
		left: -129px;
	}
}
</style>
