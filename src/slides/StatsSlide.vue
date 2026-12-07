<script setup>
import { ref, useTemplateRef } from 'vue';
import gsap from 'gsap';
import { stats } from '@/constants/content';
import { images } from '@/constants/images';
import { countUp, reducedMotion, useIntro } from '@/composables/useIntro';
import SlideTitle from '@/components/SlideTitle.vue';
import RippleRings from '@/components/RippleRings.vue';
import GlassBar from '@/components/GlassBar.vue';
import WaveTab from '@/components/WaveTab.vue';
import PopupWindow from '@/components/PopupWindow.vue';
import AlertIcon from '@/components/AlertIcon.vue';
import CornerFrame from '@/components/CornerFrame.vue';

const root = useTemplateRef('root');
const open = ref(false);
const kois = [
	{ src: images['koi-left'], x: 20, y: 971.5, width: 229.4 },
	{ src: images['koi-middle'], x: 399.2, y: 952.6, width: 300.9 },
	{ src: images['koi-bottom'], x: 131.2, y: 1044.6, width: 272.1 },
];

useIntro(root, (timeline, reduced) => {
	timeline
		.from('.stats__water', { opacity: 0, scale: 1.08, duration: 1.6 }, 0)
		.from('.slide-title', { x: -60, opacity: 0 }, 0.1)
		.from('.corner-frame__back', { opacity: 0, scale: 0.92 }, 0.3)
		.from('.corner-frame__corner', { scale: 0, opacity: 0, stagger: 0.06, duration: 0.6 }, 0.4)
		.from('.stats__koi--red', { x: -160, y: 120, rotate: -25, opacity: 0, duration: 1.6 }, 0.4)
		.from('.stats__card', { x: 100, opacity: 0 }, 0.5)
		.from('.stats__koi--blue', { x: -90, opacity: 0, stagger: 0.15, duration: 1.5 }, 0.6)
		.from('.stats__chart-title', { y: 30, opacity: 0 }, 0.7)
		.from('.stats__label', { x: -30, opacity: 0, stagger: 0.12 }, 0.8)
		.from('.stats__bar', { width: 67, stagger: 0.15, duration: 1.3, ease: 'power2.inOut' }, 0.9)
		.from('.stats__value', { opacity: 0, x: -30, stagger: 0.15 }, 1)
		.from('.wave-tab', { y: 300, duration: 1.1 }, 0.9);
	countUp(timeline, '.stats__value', 1, 0.15);

	if (reduced) return;
	gsap.to('.ripple-rings', { scale: 1.05, duration: 3.5, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: 1.2 });
	gsap.to('.stats__koi--blue', {
		y: '+=14',
		rotate: 3,
		duration: 2.6,
		ease: 'sine.inOut',
		repeat: -1,
		yoyo: true,
		stagger: 0.7,
		delay: 2,
	});
	gsap.to('.stats__koi--red', { y: '+=10', rotate: -2, duration: 3, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 2 });
});

const showItems = (element) => {
	if (reducedMotion()) return;
	gsap.from(element.querySelectorAll('.stats__item'), {
		y: 30,
		opacity: 0,
		stagger: 0.07,
		duration: 0.6,
		delay: 0.2,
		ease: 'power3.out',
	});
	gsap.from(element.querySelectorAll('.stats__popup-koi'), {
		x: 120,
		opacity: 0,
		stagger: 0.15,
		duration: 1.2,
		delay: 0.3,
		ease: 'power3.out',
	});
};
</script>

<template>
	<section ref="root" class="slide stats">
		<div class="stats__pool" />
		<RippleRings :x="226" :y="1018" :size="886.4" />
		<RippleRings :x="-230" :y="721" :size="704.4" />
		<img class="stats__water" :src="images['water']" alt="" />
		<SlideTitle>{{ stats.title }}<sup>1</sup></SlideTitle>

		<div class="stats__chart">
			<h2 class="stats__chart-title">{{ stats.chart }}<sup>2</sup></h2>
			<span v-for="x in stats.grid" :key="x" class="stats__grid" :style="{ left: `${x - 821}px` }" />
			<span class="stats__axis" />
			<div v-for="bar in stats.bars" :key="bar.label" class="stats__row" :style="{ top: `${bar.top - 965}px` }">
				<span class="stats__label">{{ bar.label }}</span>
				<GlassBar class="stats__bar" :tone="bar.tone" :length="bar.length" horizontal />
				<span class="stats__value" :data-value="bar.value" data-decimals="1" data-suffix="%">{{ bar.value.toFixed(1) }}%</span>
			</div>
		</div>

		<CornerFrame class="stats__frame" />
		<img class="stats__koi stats__koi--red" :src="images['koi-red']" alt="" />
		<img
			v-for="koi in kois"
			:key="koi.src"
			class="stats__koi stats__koi--blue"
			:src="koi.src"
			alt=""
			:style="{ left: `${koi.x}px`, top: `${koi.y}px`, width: `${koi.width}px` }"
		/>

		<div class="stats__card">
			<strong class="stats__accent">{{ stats.card.accent }}</strong>
			<p class="stats__text">{{ stats.card.text }}<sup>1</sup></p>
		</div>

		<WaveTab :x="123" @open="open = true">{{ stats.tab }}<sup>3</sup></WaveTab>

		<Transition name="fade">
			<span v-if="open" class="stats__patch" />
		</Transition>
		<Transition name="popup" @enter="showItems">
			<PopupWindow v-if="open" :title="stats.popup.title" :top="422" :strip="536" :body="797" @close="open = false">
				<template #heading>{{ stats.popup.heading }}<sup>1</sup></template>
				<div class="stats__columns">
					<ul v-for="(column, index) in stats.popup.columns" :key="index" class="stats__list">
						<li v-for="item in column" :key="item.strong" class="stats__item">
							<AlertIcon />
							<p v-if="item.after">
								{{ item.text }} <b>{{ item.strong }}</b>
							</p>
							<p v-else>
								<b>{{ item.strong }}</b> {{ item.text }}
							</p>
						</li>
					</ul>
				</div>
				<img
					class="stats__popup-koi"
					:src="images['koi-popup-left']"
					alt=""
					:style="{ left: '1000px', top: '826px', width: '210px' }"
				/>
				<img
					class="stats__popup-koi"
					:src="images['koi-popup-right']"
					alt=""
					:style="{ left: '1385px', top: '836px', width: '270px' }"
				/>
			</PopupWindow>
		</Transition>
	</section>
</template>

<style scoped lang="scss">
.stats {
	background: #fff;

	&__pool {
		position: absolute;
		top: 915px;
		left: 0;
		width: $content-width;
		height: 621px;
		background: $sky;
	}

	&__water {
		position: absolute;
		top: 316px;
		left: -38px;
		width: 1986px;
		height: 599px;
		object-fit: cover;
	}

	&__chart {
		position: absolute;
		top: 965px;
		left: 821px;
		width: 1061px;
		height: 500px;
	}

	&__chart-title {
		color: $text;
		font-size: 46px;
		font-weight: 600;
		line-height: 53.9px;
		white-space: nowrap;
	}

	&__grid {
		position: absolute;
		top: 90px;
		width: 2px;
		height: 406px;
		background: repeating-linear-gradient(180deg, #97b8c1 0 7px, transparent 7px 14px);
		opacity: 0.4;
	}

	&__axis {
		position: absolute;
		top: 86px;
		left: 216.5px;
		width: 796px;
		height: 412.5px;
		border-bottom: 5px solid $text;
		border-left: 5px solid $text;
		border-bottom-left-radius: 46px;
	}

	&__row {
		display: flex;
		position: absolute;
		left: 3px;
		align-items: center;
		height: 67px;
	}

	&__label {
		flex: none;
		width: 219px;
		padding-right: 20px;
		color: $red;
		font-size: 35px;
		font-weight: 500;
		line-height: 38px;
	}

	&__value {
		margin-left: 18px;
		color: $red;
		font-size: 53px;
		line-height: 62px;
	}

	&__frame {
		top: 427.2px;
		left: 128.9px;
		width: 583px;
	}

	&__koi {
		position: absolute;

		&--red {
			top: 422.1px;
			left: 191.4px;
			width: 435.6px;
		}
	}

	&__card {
		display: flex;
		position: absolute;
		top: 430px;
		left: 828px;
		flex-direction: column;
		justify-content: center;
		width: 1003px;
		height: 362px;
		padding: 0 90px;
		background: #fff;
		box-shadow: 0 31px 55px rgba(0, 0, 0, 0.43);
	}

	&__accent {
		color: $red;
		font-size: 71px;
		font-weight: 700;
		line-height: 70px;
	}

	&__text {
		color: $text;
		font-size: 40px;
		font-weight: 500;
		line-height: 52.7px;
	}

	&__patch {
		position: absolute;
		z-index: 5;
		top: 916px;
		left: 1831px;
		width: 51px;
		height: 366px;
		background: $sky;
	}

	&__columns {
		display: grid;
		position: absolute;
		top: 355px;
		left: 141px;
		grid-template-columns: 841px 600px;
	}

	&__list {
		display: flex;
		flex-direction: column;
		gap: 40px;
	}

	&__item {
		display: flex;
		align-items: center;
		gap: 43px;
		max-width: 760px;
		color: $text-dark;
		font-size: 45px;
		line-height: 52px;

		b {
			font-weight: 600;
		}
	}

	&__popup-koi {
		position: absolute;
	}
}
</style>
