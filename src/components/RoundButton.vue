<script setup>
defineProps({
	icon: { type: String, default: 'plus' },
	label: { type: String, default: '' },
	tag: { type: String, default: 'button' },
});
</script>

<template>
	<component
		:is="tag"
		:type="tag === 'button' ? 'button' : undefined"
		class="round-button"
		:class="`round-button--${icon}`"
		:aria-label="label || undefined"
		:aria-hidden="label ? undefined : 'true'"
	>
		<slot>
			<svg class="round-button__icon" viewBox="0 0 38 38" aria-hidden="true">
				<path d="M19 0v38M0 19h38" />
			</svg>
		</slot>
	</component>
</template>

<style scoped lang="scss">
.round-button {
	display: grid;
	place-items: center;
	width: 90px;
	height: 90px;
	border: 4px solid $coral;
	border-radius: 50%;
	background: $coral-light;
	color: $red;
	transition:
		transform 0.3s $ease,
		background-color 0.3s;

	&:active {
		transform: scale(0.92);
	}

	&__icon {
		width: 38px;
		height: 38px;
		stroke: currentColor;
		stroke-width: 4px;
	}

	&--close {
		width: 60px;
		height: 60px;
		color: $coral;
	}

	&--close &__icon {
		width: 29px;
		height: 29px;
		stroke-width: 3px;
		transform: rotate(45deg);
	}
}
</style>
