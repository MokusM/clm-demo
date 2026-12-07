<script setup>
import { useId } from 'vue';
import { images } from '@/constants/images';
import RoundButton from '@/components/RoundButton.vue';

defineProps({
	organ: { type: Object, required: true },
	open: { type: Boolean, default: false },
});

defineEmits(['toggle']);

const id = useId();
</script>

<template>
	<div class="organ-card" :class="{ 'is-open': open }">
		<div class="organ-card__panel">
			<ul class="organ-card__list">
				<li v-for="item in organ.items" :key="item" class="organ-card__item">{{ item }}</li>
			</ul>
		</div>
		<button type="button" class="organ-card__head" :aria-expanded="open" @click="$emit('toggle')">
			<svg class="organ-card__shadow" width="535" height="518" viewBox="0 0 535 518" aria-hidden="true">
				<filter :id="`${id}-blur`" x="0" y="0" width="535" height="518" filterUnits="userSpaceOnUse">
					<feGaussianBlur stdDeviation="40" />
				</filter>
				<path :filter="`url(#${id}-blur)`" d="M80 80h374.5v307.8h-34.7c-42.3 0-73.8 50-152.6 50s-103.6-50-151.7-50H80z" />
			</svg>
			<svg class="organ-card__shape" width="424" height="400" viewBox="0 0 424 400" aria-hidden="true">
				<linearGradient :id="`${id}-fill`" x1="0" y1="0" x2="0" y2="393" gradientUnits="userSpaceOnUse">
					<stop stop-color="#0088A4" />
					<stop offset="1" stop-color="#1382BD" />
				</linearGradient>
				<path
					class="organ-card__wave"
					d="M0 341.4a3.3 3.3 0 0 1 3.3-3.3h416.5c2.2 0 4.1 1 4.2 3.2.1 1.8-1.5 3.4-3.3 3.4h-41.8c-46.4 0-81 55-167.5 55s-113.7-55-166.5-55H3.3A3.3 3.3 0 0 1 0 341.4"
				/>
				<path :fill="`url(#${id}-fill)`" d="M5.8 0h410.4v338.1h-37.9c-46.4 0-81 54.9-167.3 54.9s-113.6-54.9-166.3-54.9H5.8z" />
			</svg>
			<span
				class="organ-card__glow"
				:style="{
					left: `${organ.shadow.x}px`,
					top: `${organ.shadow.y}px`,
					width: `${organ.shadow.width}px`,
					height: `${organ.shadow.height}px`,
				}"
			/>
			<img
				class="organ-card__icon"
				:src="images[organ.image]"
				alt=""
				:style="{ left: `${organ.icon.x}px`, top: `${organ.icon.y}px`, width: `${organ.icon.width}px` }"
			/>
			<span class="organ-card__label">{{ organ.label }}</span>
			<RoundButton class="organ-card__toggle" tag="span" />
		</button>
	</div>
</template>

<style scoped lang="scss">
.organ-card {
	position: absolute;
	top: 1032px;
	width: 411px;
	height: 400px;
	transition: transform 0.7s $ease;

	&.is-open {
		z-index: 2;
		transform: translateY(-463px);
	}

	&__head {
		position: absolute;
		inset: 0;
		color: #fff;
		text-align: center;
	}

	&__shadow {
		position: absolute;
		top: -13.8px;
		left: -63px;
		transition: opacity 0.5s;
		pointer-events: none;
	}

	&.is-open &__shadow {
		opacity: 0;
	}

	&__shape {
		position: absolute;
		top: 0;
		left: -5.8px;
		pointer-events: none;
	}

	&__wave {
		fill: $red;
	}

	&__glow {
		position: absolute;
		border-radius: 50%;
		background: rgba(0, 0, 0, 0.75);
		filter: blur(37px);
	}

	&__icon {
		position: absolute;
		transition: transform 0.7s $ease;
	}

	&:not(.is-open) &__head:active &__icon {
		transform: scale(0.96);
	}

	&__label {
		position: absolute;
		top: 172px;
		left: 30px;
		width: 351px;
		font-size: 44px;
		font-weight: 600;
		line-height: 48px;
	}

	&__toggle {
		position: absolute;
		top: 284px;
		left: 160px;
		border-width: 5px;
		color: $coral;

		:deep(.round-button__icon) {
			stroke-width: 3px;
			transition: transform 0.5s $ease;
		}
	}

	&.is-open &__toggle :deep(.round-button__icon) {
		transform: rotate(45deg) scale(0.75);
	}

	&__panel {
		position: absolute;
		top: 316px;
		left: 0;
		width: 410px;
		height: 539px;
		padding: 105px 20px 0 33px;
		background: #fff;
		box-shadow: 0 4px 50px rgba(0, 0, 0, 0.5);
		clip-path: inset(0 -60px 100% -60px);
		transition: clip-path 0.7s $ease;
	}

	&.is-open &__panel {
		clip-path: inset(0 -60px -60px -60px);
	}

	&__list {
		display: flex;
		flex-direction: column;
		gap: 12.6px;
	}

	&__item {
		display: flex;
		align-items: center;
		gap: 18px;
		color: $text-dark;
		font-size: 37px;
		line-height: 43.4px;

		&::before {
			display: grid;
			flex: none;
			place-items: center;
			width: 32px;
			height: 32px;
			border-radius: 50%;
			background: $red;
			color: #fff;
			font-size: 26px;
			font-weight: 700;
			content: '!';
		}
	}
}
</style>
