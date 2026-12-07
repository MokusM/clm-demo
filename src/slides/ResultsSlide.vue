<script setup>
import { ref, useTemplateRef } from 'vue';
import gsap from 'gsap';
import { results } from '@/constants/content';
import { images } from '@/constants/images';
import { reducedMotion, revealChart, useIntro } from '@/composables/useIntro';
import SlideTitle from '@/components/SlideTitle.vue';
import ProductLogo from '@/components/ProductLogo.vue';
import WaterLines from '@/components/WaterLines.vue';
import DottedDivider from '@/components/DottedDivider.vue';
import WaveTab from '@/components/WaveTab.vue';
import PopupWindow from '@/components/PopupWindow.vue';
import ColumnChart from '@/components/ColumnChart.vue';
import ChartLegend from '@/components/ChartLegend.vue';

const root = useTemplateRef('root');
const open = ref(false);

useIntro(root, (timeline, reduced) => {
	timeline
		.from('.results__mist', { opacity: 0, duration: 1.4 }, 0)
		.from('.results__lotus', { y: 50, opacity: 0, duration: 1.8, ease: 'power2.out' }, 0)
		.from('.slide-title', { x: -60, opacity: 0 }, 0.1)
		.from('.product-logo--corner', { opacity: 0, y: -20 }, 0.3)
		.from('.results__glass', { x: -120, opacity: 0, duration: 1.1 }, 0.2)
		.from('.results__lead', { y: 30, opacity: 0 }, 0.4)
		.from('.results__tab', { x: -60, opacity: 0 }, 0.5)
		.from('.results__card, .results__shadow', { y: 60, opacity: 0, duration: 1.1 }, 0.55)
		.from('.results__divider', { scaleY: 0, duration: 1 }, 0.9)
		.from('.results__circle', { scale: 0, stagger: 0.12, duration: 0.8, ease: 'back.out(1.6)' }, 0.85)
		.from('.results__icon', { scale: 0.6, rotate: -10, opacity: 0, stagger: 0.12, duration: 1.1, ease: 'back.out(1.4)' }, 1)
		.from('.results__effect', { y: 30, opacity: 0, stagger: 0.12 }, 1.1)
		.from('.wave-tab', { y: 300, duration: 1.1 }, 1.1);

	if (reduced) return;
	gsap.to('.results__lotus', { y: '-=10', duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 2 });
	gsap.to('.results__icon', { y: '-=10', duration: 2.4, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: 0.8, delay: 2.2 });
});

const showChart = (element) => {
	revealChart(element, 0.4);
	if (reducedMotion()) return;
	gsap.from(element.querySelectorAll('.results__chart-title, .chart-legend__item'), {
		y: 20,
		opacity: 0,
		stagger: 0.1,
		duration: 0.6,
		delay: 0.3,
		ease: 'power3.out',
	});
};
</script>

<template>
	<section ref="root" class="slide results">
		<img class="results__mist" :src="images['mist-top']" alt="" />
		<img class="results__lotus" :src="images['lotus-wide']" alt="" />
		<span class="results__glass" />

		<SlideTitle icon="lines" :width="838">{{ results.title }}</SlideTitle>
		<ProductLogo corner />
		<p class="results__lead">
			{{ results.lead.text }} <b>{{ results.lead.strong }}<sup>1,2</sup></b>
		</p>

		<WaterLines />
		<span class="results__shadow" />
		<p class="results__tab">{{ results.tab }}<sup>3</sup>:</p>
		<div class="results__card">
			<DottedDivider class="results__divider" :length="416" />
			<span class="results__circle results__circle--left" />
			<span class="results__circle results__circle--right" />
			<img class="results__icon results__icon--left" :src="images.intestine" alt="" />
			<img class="results__icon results__icon--right" :src="images['stomach-blue']" alt="" />
			<p v-for="effect in results.effects" :key="effect.strong" class="results__effect">
				<template v-if="effect.text">{{ `${effect.text} ` }}</template><b>{{ effect.strong }}</b>
			</p>
		</div>

		<WaveTab :x="279" :y="1265" wide @open="open = true">{{ results.button }}</WaveTab>

		<Transition name="popup" @enter="showChart">
			<PopupWindow v-if="open" :title="results.popup.title" :top="316" :strip="1358" :body="935" :width="1694" @close="open = false">
				<template #title>{{ results.popup.title }}<sup>4</sup></template>
				<h3 class="results__chart-title">{{ results.popup.heading }}</h3>
				<span class="results__caption">{{ results.popup.caption }}</span>
				<ColumnChart
					class="results__chart"
					:ticks="results.popup.ticks"
					:step="63.66"
					:width="1366"
					:columns="results.popup.columns"
					:thickness="75"
					:labels="results.popup.labels"
					suffix="%"
				/>
				<ChartLegend class="results__legend" :items="results.popup.legend" row />
			</PopupWindow>
		</Transition>
	</section>
</template>

<style scoped lang="scss">
.results {
	background: #fff;

	&__mist {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	&__lotus {
		position: absolute;
		top: 0;
		left: 372px;
		width: 1676px;
		mask-image: linear-gradient(90deg, transparent, #000 240px);
	}

	&__glass {
		position: absolute;
		top: 316px;
		left: 0;
		width: 1161px;
		height: 676px;
		background: linear-gradient(180deg, rgba(152, 183, 192, 0.4), rgba(198, 225, 233, 0.4));
		backdrop-filter: blur(25px);
	}

	&__lead {
		position: absolute;
		top: 372px;
		left: 129px;
		width: 939px;
		color: #000;
		font-size: 37px;
		line-height: 43.4px;

		b {
			color: $red;
			font-weight: 600;
		}
	}

	&__shadow {
		position: absolute;
		top: 863px;
		left: 296px;
		width: 1328px;
		height: 385px;
		background: rgba(9, 37, 63, 0.4);
		filter: blur(50px);
	}

	&__tab {
		position: absolute;
		top: 599px;
		left: 279px;
		width: 521px;
		height: 86px;
		padding: 21px 0 0 35px;
		background: $blue-gradient;
		box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
		color: #fff;
		font-size: 35px;
		font-weight: 600;
		line-height: 41px;
	}

	&__card {
		position: absolute;
		top: 685px;
		left: 279px;
		width: 1379px;
		height: 508px;
		background: #fff;
	}

	&__divider {
		top: 46px;
		left: 692px;
	}

	&__circle {
		position: absolute;
		width: 258px;
		height: 258px;
		border-radius: 50%;
		background: $blue-gradient;

		&--left {
			top: 67px;
			left: 223px;
		}

		&--right {
			top: 70px;
			left: 903.7px;
		}
	}

	&__icon {
		position: absolute;

		&--left {
			top: 96.6px;
			left: 225.1px;
			width: 260.6px;
		}

		&--right {
			top: 109.1px;
			left: 935.1px;
			width: 196.1px;
		}
	}

	&__effect {
		position: absolute;
		top: 358px;
		left: 116px;
		width: 470px;
		color: $text-dark;
		font-size: 37px;
		line-height: 43.4px;
		text-align: center;
		white-space: pre-line;

		b {
			color: $teal;
			font-size: 40px;
			font-weight: 600;
		}

		& + & {
			top: 360px;
			left: 742px;
			width: 588px;
		}
	}

	&__chart-title {
		position: absolute;
		top: 131px;
		left: 68px;
		color: $teal;
		font-size: 40px;
		font-weight: 600;
		line-height: 46.9px;
	}

	&__caption {
		position: absolute;
		top: 401px;
		left: 101px;
		color: $teal;
		font-size: 33.5px;
		font-weight: 300;
		line-height: 39px;
		white-space: nowrap;
		transform: translate(-50%, -50%) rotate(-90deg);
	}

	&__chart {
		top: 249px;
		left: 185px;

		:deep(.column-chart__tick) {
			font-size: 31px;
		}

		:deep(.column-chart__value) {
			font-size: 44.7px;
			line-height: 52px;
		}

		:deep(.column-chart__label) {
			margin-top: 4px;
			font-size: 33.5px;
		}
	}

	&__legend {
		top: 931px;
		left: 238px;
	}
}
</style>
