<script setup>
import { computed, nextTick, ref, useId, useTemplateRef } from 'vue';
import gsap from 'gsap';
import { study } from '@/constants/content';
import { images } from '@/constants/images';
import { reducedMotion, revealChart, useIntro } from '@/composables/useIntro';
import SlideTitle from '@/components/SlideTitle.vue';
import ProductLogo from '@/components/ProductLogo.vue';
import ColumnChart from '@/components/ColumnChart.vue';
import ChartLegend from '@/components/ChartLegend.vue';

const root = useTemplateRef('root');
const id = useId();
const mode = ref(0);
const height = 504;
const gap = 57;

const chart = computed(() => study.charts[mode.value]);
const step = computed(() => height / (chart.value.ticks.length - 1));
const columns = computed(() =>
	chart.value.groups.flatMap((group, index) =>
		group.values.map((value, bar) => ({
			x: chart.value.start + index * chart.value.spacing + bar * gap,
			value,
			tone: bar ? 'blue' : 'mint',
		})),
	),
);
const labels = computed(() =>
	chart.value.groups.map((group, index) => ({ x: chart.value.start + index * chart.value.spacing + 51, text: group.label })),
);

const select = async (index) => {
	if (index === mode.value) return;
	mode.value = index;
	await nextTick();
	revealChart(root.value.querySelector('.column-chart'), 0.1);
	if (reducedMotion()) return;
	gsap.from(root.value.querySelectorAll('.study__chart-title, .study__line, .study__icon'), {
		y: 20,
		opacity: 0,
		stagger: 0.08,
		duration: 0.6,
		ease: 'power3.out',
	});
};

useIntro(root, (timeline, reduced) => {
	timeline
		.from('.study__mist, .study__haze', { opacity: 0, duration: 1.4 }, 0)
		.from('.study__lilies', { y: 50, opacity: 0, duration: 1.8, ease: 'power2.out' }, 0.1)
		.from('.slide-title', { x: -60, opacity: 0 }, 0.1)
		.from('.product-logo--corner', { opacity: 0, y: -20 }, 0.3)
		.from('.study__toggle', { y: 30, opacity: 0 }, 0.4)
		.from('.study__chart-title, .study__scale, .chart-legend__item', { y: 20, opacity: 0, stagger: 0.08 }, 0.6)
		.from('.column-chart__grid, .study__caption', { opacity: 0, stagger: 0.03, duration: 0.6 }, 0.6)
		.from('.column-chart__label', { y: 20, opacity: 0, stagger: 0.04, duration: 0.6 }, 0.9)
		.from('.study__strip', { y: 60, opacity: 0 }, 0.9)
		.from('.study__icon', { scale: 0, duration: 0.7, ease: 'back.out(1.8)' }, 1.2)
		.from('.study__line', { x: 30, opacity: 0, stagger: 0.12 }, 1.2);
	revealChart(root.value.querySelector('.column-chart'), 0.8);

	if (reduced) return;
	gsap.to('.study__lilies', { y: '-=10', duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 2 });
});
</script>

<template>
	<section ref="root" class="slide study">
		<img class="study__mist" :src="images['mist-top']" alt="" />
		<span class="study__haze" />
		<span class="study__band" />
		<img class="study__lilies" :src="images['lilies-row']" alt="" />

		<SlideTitle icon="lines" :width="838" compact>{{ study.title }}</SlideTitle>
		<ProductLogo corner />

		<div class="study__toggle" role="tablist">
			<span class="study__thumb" :style="{ transform: `translateX(${mode * 100}%)` }" />
			<button
				v-for="(tab, index) in study.tabs"
				:key="tab"
				type="button"
				role="tab"
				class="study__tab"
				:class="{ 'is-active': mode === index }"
				:aria-selected="mode === index"
				:aria-controls="id"
				@click="select(index)"
			>
				{{ tab }}
			</button>
		</div>

		<div :id="id" class="study__panel" role="tabpanel">
			<h2 class="study__chart-title">{{ chart.title }}</h2>
			<p class="study__scale">{{ study.scale }}</p>
			<ChartLegend class="study__legend" :items="study.legend" row />
			<span class="study__caption">{{ study.caption }}</span>
			<ColumnChart
				:key="mode"
				class="study__chart"
				:ticks="chart.ticks"
				:step="step"
				:width="1775"
				:columns="columns"
				:thickness="45"
				:labels="labels"
				:values="chart.values"
			/>

			<div class="study__strip">
				<svg v-if="chart.icon === 'down'" class="study__icon" width="96" height="81" viewBox="0 0 96 81" aria-hidden="true">
					<defs>
						<linearGradient :id="`${id}-arrow`" x1="0" y1="0" x2="1" y2="0">
							<stop offset="0.5" stop-color="#c9c9c9" />
							<stop offset="0.75" stop-color="#fbfbfb" />
						</linearGradient>
					</defs>
					<path d="M33 6h38v34h20L52 79 13 40h20z" fill="#000" opacity="0.12" />
					<path d="M28 0h38v34h20L47 73 8 34h20z" :fill="`url(#${id}-arrow)`" />
					<path d="M47 0h19v34h20L47 73z" fill="#fff" />
				</svg>
				<svg v-else class="study__icon" width="96" height="94" viewBox="0 0 96 94" aria-hidden="true">
					<path d="M4 88h88" stroke="#c9c9c9" stroke-width="6" stroke-linecap="round" />
					<rect x="10" y="52" width="18" height="32" rx="2" fill="#e2e2e2" />
					<rect x="36" y="40" width="18" height="44" rx="2" fill="#f2f2f2" />
					<rect x="62" y="28" width="18" height="56" rx="2" fill="#fff" />
					<path
						d="M8 40 34 20l14 10L80 6"
						fill="none"
						stroke="#fff"
						stroke-width="6"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
					<path d="M66 4h16v16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
				</svg>
				<div class="study__summary">
					<p v-for="(line, index) in chart.summary" :key="`${mode}-${index}`" class="study__line">
						<component :is="part.bold ? 'b' : 'span'" v-for="part in line" :key="part.text">{{ `${part.text} ` }}</component>
					</p>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
.study {
	background: linear-gradient(180deg, #fff 0%, #ddebee 100%);

	&__mist {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	&__haze {
		position: absolute;
		top: 335px;
		left: 0;
		width: $content-width;
		height: 883px;
		background: linear-gradient(180deg, #fff 0%, #a4c4ca 45.3%, #c6e1e9 100%);
	}

	&__band {
		position: absolute;
		top: 269px;
		left: 0;
		width: $content-width;
		height: 405px;
		background: linear-gradient(180deg, rgba(172, 202, 209, 0) 8%, rgba(172, 202, 209, 1) 52.5%);
		opacity: 0.5;
	}

	&__lilies {
		position: absolute;
		top: 139px;
		left: 900px;
		width: 1048px;
		mask-image: linear-gradient(180deg, transparent, #000 80px), linear-gradient(90deg, transparent, #000 260px);
		mask-composite: intersect;
	}

	&__toggle {
		display: grid;
		position: absolute;
		top: 398px;
		left: 130px;
		grid-template-columns: 1fr 1fr;
		width: 753px;
		height: 113px;
		overflow: hidden;
		border: 5px solid $red;
		border-radius: 100px;
		background: #f0f6f7;
		box-shadow:
			inset 3.5px 3.5px 9px rgba(207, 207, 207, 0.9),
			inset -3.5px -3.5px 7px rgba(255, 255, 255, 0.9);
	}

	&__thumb {
		position: absolute;
		top: 0;
		left: 0;
		width: 50%;
		height: 100%;
		background: #ff6966;
		transition: transform 0.5s $ease;
	}

	&__tab {
		position: relative;
		color: $red;
		font-size: 40px;
		font-weight: 400;
		transition: color 0.3s;

		&.is-active {
			color: #fff;
			font-weight: 600;
		}
	}

	&__panel {
		position: absolute;
		top: 574px;
		left: 0;
		width: $content-width;
		height: 962px;
		background: linear-gradient(180deg, #fff 0, #fff 930px, transparent 930px);
	}

	&__chart-title {
		position: absolute;
		top: 44px;
		left: 130px;
		color: $teal;
		font-size: 44px;
		font-weight: 600;
		line-height: 51.6px;
	}

	&__scale {
		position: absolute;
		top: 56px;
		left: 1081px;
		color: $text-dark;
		font-size: 30px;
		line-height: 35px;
	}

	&__legend.chart-legend {
		top: 57px;
		left: 1497px;
		gap: 40px;
	}

	&__caption {
		position: absolute;
		top: 200px;
		left: 54px;
		color: $teal;
		font-size: 24px;
		line-height: 28px;
		white-space: nowrap;
		transform: translate(-50%, -50%) rotate(-90deg);
	}

	&__chart {
		top: 148px;
		left: 133px;

		:deep(.column-chart__tick) {
			font-size: 26px;
		}

		:deep(.column-chart__value) {
			margin-bottom: 4px;
			font-size: 36px;
			line-height: 42px;
		}

		:deep(.column-chart__label) {
			margin-top: 10px;
			font-size: 24px;
			line-height: 27px;
		}
	}

	&__strip {
		display: flex;
		position: absolute;
		top: 767px;
		left: 0;
		align-items: center;
		gap: 24px;
		width: 100%;
		height: 195px;
		padding-left: 130px;
		background: #e4eef0;
	}

	&__icon {
		flex: none;
		filter: drop-shadow(0 10px 12px rgba(0, 0, 0, 0.25));
	}

	&__summary {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	&__line {
		color: $text;
		font-size: 44px;
		line-height: 51.6px;

		b {
			font-weight: 600;
		}
	}
}
</style>
