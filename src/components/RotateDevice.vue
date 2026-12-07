<template>
	<div class="rotate-device">
		<svg class="rotate-device__phone" viewBox="0 0 64 104" width="64" height="104" aria-hidden="true">
			<rect x="3" y="3" width="58" height="98" rx="9" />
			<path d="M24 11h16" />
			<circle cx="32" cy="90" r="4" />
		</svg>
		<p class="rotate-device__text">Please rotate your device</p>
	</div>
</template>

<style scoped lang="scss">
.rotate-device {
	position: fixed;
	inset: 0;
	z-index: 60;
	display: none;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 28px;
	background: linear-gradient(45deg, #58b6d5 0%, #8dcdce 68%);
	color: #fff;

	&__phone {
		fill: none;
		stroke: currentColor;
		stroke-width: 4;
		animation: rotate-device 4s 1s ease-out infinite;
	}

	&__text {
		font-size: 18px;
		font-weight: 500;
	}
}

@keyframes rotate-device {
	0% {
		transform: rotate(0);
	}
	50%,
	80% {
		transform: rotate(90deg);
	}
	60% {
		transform: rotate(100deg);
	}
	70% {
		transform: rotate(80deg);
	}
	90% {
		transform: rotate(275deg) scale(0);
	}
	100% {
		transform: rotate(360deg) scale(1);
	}
}

@media (orientation: portrait) and (max-width: 1100px) {
	.rotate-device {
		display: flex;
	}
}
</style>
