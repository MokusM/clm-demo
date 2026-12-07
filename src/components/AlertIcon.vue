<script setup>
import { useId } from 'vue';

const id = useId();
</script>

<template>
	<svg class="alert-icon" width="77" height="79" viewBox="0 0 77 79" aria-hidden="true">
		<defs>
			<linearGradient :id="`${id}-red`" x1="0" y1="0" x2="0" y2="1">
				<stop stop-color="#ff2a33" />
				<stop offset="1" stop-color="#cd0000" />
			</linearGradient>
			<filter :id="`${id}-shadow`" x="-30%" y="-30%" width="160%" height="160%">
				<feGaussianBlur stdDeviation="4" />
			</filter>
		</defs>
		<circle cx="43" cy="44" r="22" fill="#000" opacity="0.3" :filter="`url(#${id}-shadow)`" />
		<g fill="none" :stroke="`url(#${id}-red)`" stroke-width="4" stroke-linecap="round">
			<path d="M9 40a29 29 0 0 0 12 25" />
			<path d="M67 42a29 29 0 0 1-12 24" />
			<path d="M26 5a29 29 0 0 1 26 0" />
			<path d="M17 47a21 21 0 0 1 12-30" opacity="0.7" />
			<path d="M58 34a21 21 0 0 1-6 25" opacity="0.7" />
		</g>
		<circle cx="38.5" cy="39.5" r="20.5" :fill="`url(#${id}-red)`" />
		<path d="M38.5 27v14" stroke="#fff" stroke-width="7" stroke-linecap="round" />
		<circle cx="38.5" cy="50" r="3.8" fill="#fff" />
	</svg>
</template>

<style scoped>
.alert-icon {
	flex: none;
	overflow: visible;
}
</style>
