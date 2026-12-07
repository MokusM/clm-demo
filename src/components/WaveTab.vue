<script setup>
import { useId } from 'vue';
import RoundButton from '@/components/RoundButton.vue';

defineProps({
	x: { type: Number, required: true },
	y: { type: Number, default: 1258 },
	wide: { type: Boolean, default: false },
});

defineEmits(['open']);

const id = useId();
</script>

<template>
	<button
		type="button"
		class="wave-tab"
		:class="{ 'wave-tab--wide': wide }"
		:style="{ left: `${x}px`, top: `${y}px` }"
		@click="$emit('open')"
	>
		<svg v-if="wide" class="wave-tab__shape" width="1539" height="552" viewBox="0 0 1539 552" aria-hidden="true">
			<defs>
				<filter :id="`${id}-blur`" x="0" y="0" width="1539" height="552" filterUnits="userSpaceOnUse">
					<feGaussianBlur stdDeviation="40" />
				</filter>
				<linearGradient :id="`${id}-fill`" x1="80" y1="472" x2="80" y2="80" gradientUnits="userSpaceOnUse">
					<stop stop-color="#0088A4" />
					<stop offset="1" stop-color="#1382BD" />
				</linearGradient>
			</defs>
			<path
				:filter="`url(#${id}-blur)`"
				fill="#000"
				fill-opacity="0.6"
				d="M80 468h1361.8V176.3h-129.1C1137.8 176.3 1047.4 103 760.9 103S359.7 176.3 205.9 176.3H80z"
			/>
			<path :fill="`url(#${id}-fill)`" d="M80 472h1377V157.4h-130.6C1149.6 157.4 1058.1 80 768.5 80S362.9 157.4 207.3 157.4H80z" />
		</svg>
		<svg v-else class="wave-tab__shape" width="698" height="517" viewBox="0 0 698 517" aria-hidden="true">
			<defs>
				<filter :id="`${id}-blur`" x="0" y="0" width="698" height="517" filterUnits="userSpaceOnUse">
					<feGaussianBlur stdDeviation="40" />
				</filter>
				<linearGradient :id="`${id}-fill`" x1="55" y1="441" x2="55" y2="49" gradientUnits="userSpaceOnUse">
					<stop stop-color="#0088A4" />
					<stop offset="1" stop-color="#1382BD" />
				</linearGradient>
			</defs>
			<path
				:filter="`url(#${id}-blur)`"
				fill="#000"
				fill-opacity="0.6"
				d="M80 437h537.2V151.7h-49.7C506.9 151.7 461.6 80 348.6 80S200 151.7 130.9 151.7H80z"
			/>
			<path
				fill="#FF504D"
				d="M49 123.2a3.8 3.8 0 0 0 3.8 3.8h580.6a3.8 3.8 0 0 0 .4-7.6h-55.1C513.4 119.4 464.7 42 343.1 42S183.1 119.4 108.8 119.4h-56A3.8 3.8 0 0 0 49 123.2"
			/>
			<path :fill="`url(#${id}-fill)`" d="M55 441h578.2V126.4h-53.5C514.4 126.4 465.7 49 344.1 49S184.1 126.4 109.8 126.4H55z" />
		</svg>
		<RoundButton class="wave-tab__plus" tag="span">
			<slot name="icon" />
		</RoundButton>
		<span class="wave-tab__label"><slot /></span>
	</button>
</template>

<style scoped lang="scss">
.wave-tab {
	position: absolute;
	width: 588px;
	height: 278px;
	color: #fff;
	text-align: center;

	&__shape {
		position: absolute;
		top: -42px;
		left: -49px;
		pointer-events: none;
	}

	&__plus {
		position: absolute;
		top: 30px;
		left: 252px;
	}

	&__label {
		position: absolute;
		top: 146px;
		left: 7px;
		width: 578px;
		font-size: 50px;
		font-weight: 600;
		line-height: 54.6px;
	}

	&--wide {
		width: 1379px;
		height: 271px;
	}

	&--wide &__shape {
		top: -80px;
		left: -80px;
	}

	&--wide &__plus {
		top: 23px;
		left: 644.5px;
	}

	&--wide &__label {
		top: 140px;
		left: 129.6px;
		width: 1120px;
		font-size: 43px;
		line-height: 46px;
	}
}
</style>
