<script setup>
import { ref, useTemplateRef } from 'vue';
import gsap from 'gsap';
import { scheme } from '@/constants/content';
import { images } from '@/constants/images';
import { reducedMotion, revealChart, useIntro } from '@/composables/useIntro';
import SlideTitle from '@/components/SlideTitle.vue';
import CornerFrame from '@/components/CornerFrame.vue';
import WaveTab from '@/components/WaveTab.vue';
import PopupWindow from '@/components/PopupWindow.vue';
import ColumnChart from '@/components/ColumnChart.vue';
import ChartLegend from '@/components/ChartLegend.vue';
import arrow from '@/assets/icons/arrow-icon.svg';

const root = useTemplateRef('root');
const open = ref(false);

useIntro(root, (timeline) => {
	timeline
		.from('.scheme__water', { opacity: 0, scale: 1.08, duration: 1.6 }, 0)
		.from('.slide-title', { x: -60, opacity: 0 }, 0.1)
		.from('.scheme__card', { y: 60, opacity: 0 }, 0.2)
		.from('.scheme__clipboard', { x: -80, rotate: -12, opacity: 0, duration: 1.2 }, 0.5)
		.from('.scheme__lead', { y: 30, opacity: 0 }, 0.7)
		.from('.scheme__arrow', { x: -60, opacity: 0 }, 1)
		.from('.corner-frame__back', { opacity: 0, scale: 0.92 }, 1.1)
		.from('.corner-frame__corner', { scale: 0, opacity: 0, stagger: 0.06, duration: 0.6 }, 1.2)
		.from('.scheme__verdict', { opacity: 0, y: 20 }, 1.3)
		.from('.scheme__definition', { y: 40, opacity: 0 }, 0.9)
		.from('.wave-tab', { y: 300, duration: 1.1 }, 1);
});

const showChart = (element) => {
	revealChart(element, 0.4);
	if (reducedMotion()) return;
	gsap.from(element.querySelectorAll('.scheme__frog'), {
		y: 160,
		opacity: 0,
		stagger: 0.2,
		duration: 1.2,
		delay: 0.5,
		ease: 'power3.out',
	});
	gsap.from(element.querySelectorAll('.chart-legend__item'), {
		x: 30,
		opacity: 0,
		stagger: 0.1,
		duration: 0.6,
		delay: 0.6,
		ease: 'power3.out',
	});
};
</script>

<template>
	<section ref="root" class="slide scheme">
		<img class="scheme__water" :src="images.water" alt="" />
		<SlideTitle :width="520">{{ scheme.title }}</SlideTitle>

		<div class="scheme__card">
			<span class="scheme__glow" />
			<img class="scheme__clipboard" :src="images.clipboard" alt="" />
			<p class="scheme__lead">
				{{ scheme.lead.text }} <b>{{ scheme.lead.strong }}</b>
			</p>
			<img class="scheme__arrow" :src="arrow" alt="" />
			<CornerFrame class="scheme__frame" :arm="105.6" light>
				<p class="scheme__verdict">
					{{ scheme.verdict.text }} <b>{{ scheme.verdict.strong }}<sup>1</sup>!</b>
				</p>
			</CornerFrame>
		</div>

		<p class="scheme__definition">
			<b>{{ scheme.definition.strong }}</b> {{ scheme.definition.text }}<sup>1</sup>
		</p>

		<WaveTab :x="1234" :y="1194.5" @open="open = true">
			{{ scheme.tab }}
			<template #icon>
				<svg class="scheme__chart-icon" viewBox="0 0 48 43" aria-hidden="true">
					<path d="M7 2v34h40M15 31V20M22 31V12M29 31V22M36 31V8M43 31V16M2 41l5-5" />
				</svg>
			</template>
		</WaveTab>

		<Transition name="popup" @enter="showChart">
			<PopupWindow v-if="open" :title="scheme.popup.title" :top="286" :strip="726" :body="797" @close="open = false">
				<template #heading>{{ scheme.popup.heading }}<sup>2</sup></template>
				<ColumnChart
					class="scheme__chart"
					:ticks="scheme.popup.ticks"
					:step="88"
					:width="703"
					:base="49"
					:columns="scheme.popup.columns"
					:decimals="1"
					suffix="%"
					:caption="scheme.popup.caption"
				/>
				<p class="scheme__info">
					<b>{{ scheme.popup.info[0] }}</b><br />
					<b>{{ scheme.popup.info[1] }}<sup>2</sup></b>
				</p>
				<ChartLegend class="scheme__legend" :items="scheme.popup.legend" />
				<img class="scheme__frog scheme__frog--back" :src="images['frog-back']" alt="" />
				<img class="scheme__frog scheme__frog--front" :src="images['frog-front']" alt="" />
			</PopupWindow>
		</Transition>
	</section>
</template>

<style scoped lang="scss">
.scheme {
	background: #fff;

	&__water {
		position: absolute;
		top: 0;
		left: 889px;
		width: 1059px;
		height: 1536px;
		object-fit: cover;
	}

	&__card {
		position: absolute;
		top: 316px;
		left: 129px;
		width: 1693px;
		height: 634px;
		background: $sky;
		box-shadow: 0 31px 55px rgba(0, 0, 0, 0.43);
	}

	&__glow {
		position: absolute;
		top: 219px;
		left: 91px;
		width: 198px;
		height: 269px;
		background: rgba(198, 198, 198, 0.53);
		filter: blur(55px);
		transform: rotate(-5.3deg);
	}

	&__clipboard {
		position: absolute;
		top: 132.8px;
		left: 86px;
		width: 277.7px;
	}

	&__lead {
		position: absolute;
		top: 161px;
		left: 389px;
		width: 553px;
		color: $text;
		font-size: 44px;
		line-height: 48px;

		b {
			font-weight: 700;
		}
	}

	&__arrow {
		position: absolute;
		top: 256px;
		left: 963px;
		width: 111px;
		filter: drop-shadow(-10px 12px 12px rgba(0, 0, 0, 0.12));
	}

	&__frame {
		top: 133px;
		left: 1115.8px;
		width: 525.1px;
	}

	&__verdict {
		position: absolute;
		top: 82px;
		left: 75px;
		width: 410px;
		color: $text;
		font-size: 44px;
		line-height: 48px;

		b {
			color: $red;
		}
	}

	&__definition {
		position: absolute;
		top: 1033px;
		left: 129px;
		width: 709px;
		color: $text-dark;
		font-size: 40px;
		font-weight: 500;
		line-height: 49px;

		b {
			color: $red;
			font-size: 49px;
		}
	}

	&__chart-icon {
		width: 48px;
		height: 43px;
		fill: none;
		stroke: $coral;
		stroke-width: 3px;
	}

	&__chart {
		top: 282px;
		left: 176px;
	}

	&__info {
		position: absolute;
		top: 283px;
		left: 983px;
		width: 655px;
		height: 168px;
		padding: 40px 42px 0;
		background: rgba(215, 233, 240, 0.5);
		color: $teal;
		font-size: 36px;
		line-height: 40px;

		b {
			font-weight: 600;
		}
	}

	&__legend {
		top: 515px;
		left: 978px;
	}

	&__frog {
		position: absolute;
		filter: drop-shadow(0 30px 30px rgba(0, 40, 80, 0.3));

		&--back {
			top: 766px;
			left: 1329.2px;
			width: 247.7px;
		}

		&--front {
			top: 928px;
			left: 1084.2px;
			width: 213.8px;
		}
	}
}
</style>
