<script setup>
const emit = defineEmits(['accept']);
</script>

<template>
	<div class="warning">
		<div class="warning__info">
			<p class="warning__title">Dear healthcare professional!</p>
			<div class="warning__block">
				<svg class="warning__icon" viewBox="0 0 640 512" aria-hidden="true">
					<path
						d="M630.8 469.1 576 426.1V144c0-26.5-21.5-48-48-48h-88l-12.4-32.9C420.6 44.4 402.8 32 382.8 32H257.3c-20 0-38 12.4-45 31.1L200 96h-45.2L38.8 5.1C34.4 1.7 29.2 0 24 0 16.9 0 9.8 3.2 5.1 9.2-3.1 19.6-1.3 34.7 9.1 42.9l592 464c10.5 8.2 25.6 6.3 33.7-4.1 8.2-10.5 6.4-25.6-4-33.7zM414.9 299.9l-128.8-101c10.6-4.1 21.8-6.9 33.9-6.9 53 0 96 43 96 96 0 4.1-.6 7.9-1.1 11.9zM320 384c-53 0-96-43-96-96 0-5 .7-9.8 1.5-14.6L64 146.8V432c0 26.5 21.5 48 48 48h377.1l-131.1-103.5c-12.3 4.8-24.9 7.5-38 7.5z"
					/>
				</svg>
				<p class="warning__label">
					Photo and video recording is prohibited<br />
					<span>For internal use only</span>
				</p>
			</div>
			<button class="warning__button" type="button" @click="emit('accept')">I agree</button>
		</div>
	</div>
</template>

<style scoped lang="scss">
.warning {
	position: fixed;
	inset: 0;
	z-index: 50;
	display: flex;
	align-items: center;
	justify-content: center;
	background: #fff;

	&__info {
		margin-top: -7vh;
		text-align: center;
		color: #cd0000;
	}

	&__title {
		margin-bottom: 4.8vh;
		font-size: clamp(16px, 3.33vh, 1.87vw);
		font-weight: 700;
		text-transform: uppercase;
	}

	&__block {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1.1vw;
		text-align: left;
	}

	&__icon {
		flex: none;
		width: 9.5vh;
		height: 9.5vh;
		fill: currentColor;
	}

	&__label {
		font-size: clamp(16px, 4.1vh, 2.3vw);
		font-weight: 700;
		line-height: 1.2;
		text-transform: uppercase;

		span {
			font-size: clamp(13px, 3.1vh, 1.65vw);
			font-weight: 400;
		}
	}

	&__button {
		margin-top: 5vh;
		padding: 2vh 3vh;
		font-size: clamp(14px, 3.1vh, 1.65vw);
		font-weight: 700;
		color: #fff;
		background: #dc3545;
		transition: opacity 0.3s;
	}
}

@media (hover: hover) {
	.warning__button:hover {
		opacity: 0.7;
	}
}
</style>
