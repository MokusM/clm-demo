<script setup>
import { useTemplateRef } from 'vue';
import gsap from 'gsap';
import { dosage } from '@/constants/content';
import { images } from '@/constants/images';
import { useIntro } from '@/composables/useIntro';
import SlideTitle from '@/components/SlideTitle.vue';
import ProductLogo from '@/components/ProductLogo.vue';
import CompanyLogo from '@/components/CompanyLogo.vue';
import WaterLines from '@/components/WaterLines.vue';
import DottedDivider from '@/components/DottedDivider.vue';

const root = useTemplateRef('root');

const icons = ['effect-nerve', 'effect-shards', 'effect-mask', 'effect-brain', 'effect-lotus', 'effect-rings'];
const cells = [
	{ x: 317, y: 866, label: { x: 176, y: 1066 } },
	{ x: 880.4, y: 866, label: { x: 739.4, y: 1066 } },
	{ x: 1445.1, y: 866, label: { x: 1304.1, y: 1066 } },
	{ x: 317, y: 1160, label: { x: 176, y: 1366.7 } },
	{ x: 880.4, y: 1160, label: { x: 739.4, y: 1366.7 } },
	{ x: 1445.1, y: 1160, label: { x: 1304.1, y: 1366.7 } },
];
const rows = [910.8, 1191.8];
const columns = [692, 1256];
const rules = [311, 876.1, 1439.1];

useIntro(root, (timeline, reduced) => {
	timeline
		.from('.dosage__mist', { opacity: 0, duration: 1.4, stagger: 0.2 }, 0)
		.from('.dosage__lilies', { y: 50, opacity: 0, duration: 1.8, ease: 'power2.out' }, 0.1)
		.from('.slide-title', { x: -60, opacity: 0 }, 0.1)
		.from('.product-logo--corner', { opacity: 0, y: -20 }, 0.3)
		.from('.dosage__pill', { scale: 0, rotate: -90, duration: 0.8, ease: 'back.out(1.6)' }, 0.4)
		.from('.dosage__dose', { x: 40, opacity: 0 }, 0.5)
		.from('.dosage__pack', { x: 160, opacity: 0, duration: 1.4, ease: 'power3.out' }, 0.4)
		.from('.dosage__tab', { x: -60, opacity: 0 }, 0.6)
		.from('.dosage__card', { y: 60, opacity: 0, duration: 1.1 }, 0.6)
		.from('.dosage__divider', { scale: 0, opacity: 0, stagger: 0.05, duration: 0.7 }, 1)
		.from('.dosage__icon', { scale: 0.7, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out' }, 1)
		.from('.dosage__label', { y: 20, opacity: 0, stagger: 0.1 }, 1.15);

	if (reduced) return;
	gsap.to('.dosage__lilies', { y: '-=10', duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 2 });
});
</script>

<template>
	<section ref="root" class="slide dosage">
		<img class="dosage__mist dosage__mist--top" :src="images['mist-top']" alt="" />
		<img class="dosage__mist dosage__mist--bottom" :src="images['mist-bottom']" alt="" />
		<img class="dosage__lilies" :src="images['lilies-row-short']" alt="" />
		<WaterLines :top="850" :band="false" />

		<SlideTitle icon="lines" :width="838" compact>{{ dosage.title }}</SlideTitle>
		<ProductLogo corner />

		<img class="dosage__pill" :src="images['pill-badge']" alt="" />
		<p class="dosage__dose">
			<b>{{ dosage.dose.value }}</b>
			{{ dosage.dose.text }}<sup>1</sup>
		</p>

		<div class="dosage__pack" aria-hidden="true">
			<div class="dosage__box">
				<div class="dosage__front">
					<span class="dosage__print" />
					<ProductLogo class="dosage__brand" />
					<i class="dosage__name">{{ dosage.pack.name }}</i>
					<b class="dosage__strength">{{ dosage.pack.dose }}</b>
					<span class="dosage__route">{{ dosage.pack.route }}</span>
					<span class="dosage__notes">
						<span v-for="note in dosage.pack.notes" :key="note">{{ note }}</span>
					</span>
					<b class="dosage__count">{{ dosage.pack.count }}</b>
					<span class="dosage__badge">
						<svg width="44" height="44" viewBox="0 0 44 44">
							<rect x="4" y="14" width="36" height="16" rx="8" transform="rotate(-45 22 22)" />
							<path d="M22 22 15.6 15.6" />
						</svg>
					</span>
					<CompanyLogo class="dosage__company" />
				</div>
				<div class="dosage__side">
					<ProductLogo />
				</div>
				<div class="dosage__top" />
			</div>
		</div>

		<p class="dosage__tab">{{ dosage.tab }}<sup>1,2</sup>:</p>
		<div class="dosage__card" />
		<img
			v-for="(icon, index) in icons"
			:key="icon"
			class="dosage__icon"
			:src="images[icon]"
			alt=""
			:style="{ left: `${cells[index].x}px`, top: `${cells[index].y}px` }"
		/>
		<p
			v-for="(effect, index) in dosage.effects"
			:key="effect"
			class="dosage__label"
			:style="{ left: `${cells[index].label.x}px`, top: `${cells[index].label.y}px` }"
		>
			{{ effect }}
		</p>
		<template v-for="row in rows" :key="row">
			<DottedDivider
				v-for="column in columns"
				:key="column"
				class="dosage__divider"
				:length="205"
				:gap="1"
				:style="{ left: `${column - 3}px`, top: `${row - 3}px` }"
			/>
		</template>
		<DottedDivider
			v-for="rule in rules"
			:key="rule"
			class="dosage__divider"
			:length="206"
			:gap="1"
			horizontal
			:style="{ left: `${rule - 3}px`, top: '1140px' }"
		/>
	</section>
</template>

<style scoped lang="scss">
.dosage {
	background: linear-gradient(180deg, #fff 0%, #ddebee 100%);

	&__mist {
		position: absolute;
		object-fit: cover;

		&--top {
			top: -256px;
			left: 0;
			width: 2048px;
			height: 1792px;
		}

		&--bottom {
			top: 349px;
			left: -21px;
			width: 2069px;
			height: 1942px;
		}
	}

	&__lilies {
		position: absolute;
		top: 470px;
		left: 44px;
		width: 854px;
		mask-image:
			linear-gradient(90deg, transparent, #000 18%, #000 82%, transparent),
			linear-gradient(180deg, transparent, #000 30%, #000 82%, transparent);
		mask-composite: intersect;
	}

	&__pill {
		position: absolute;
		top: 292.1px;
		left: 125.6px;
		width: 113px;
	}

	&__dose {
		position: absolute;
		top: 285px;
		left: 248px;
		width: 640px;
		color: $text;
		font-size: 44px;
		line-height: 56px;

		b {
			display: block;
			color: $teal;
			font-size: 56px;
			font-weight: 500;
			line-height: 65.6px;
		}
	}

	&__pack {
		position: absolute;
		top: 252px;
		left: 1036px;
		width: 800px;
		height: 450px;
		perspective: 2400px;
		-webkit-box-reflect: below 6px linear-gradient(transparent 58%, rgba(255, 255, 255, 0.28));
	}

	&__box {
		position: relative;
		width: 790px;
		height: 440px;
		transform: rotateX(-7deg) rotateY(-12deg) rotateZ(1.4deg);
		transform-style: preserve-3d;
	}

	&__front {
		position: absolute;
		inset: 0;
		overflow: hidden;
		background: linear-gradient(170deg, #fff 0%, #f4f7f9 60%, #e9eef2 100%);
		box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.06);
		color: #1a5aa0;
	}

	&__print {
		position: absolute;
		top: 10px;
		left: 36px;
		width: 600px;
		height: 12px;
		background: repeating-linear-gradient(90deg, #9aa7b4 0 54px, transparent 54px 64px);
		opacity: 0.45;
	}

	&__brand {
		position: absolute;
		top: 42px;
		left: 20px;
		font-size: 72px;
	}

	&__name {
		position: absolute;
		top: 124px;
		left: 24px;
		font-size: 22px;
	}

	&__strength {
		position: absolute;
		top: 146px;
		left: 22px;
		font-size: 64px;
		font-weight: 700;
		line-height: 72px;
	}

	&__route,
	&__notes,
	&__count {
		position: absolute;
		left: 26px;
		color: #2b3440;
		font-size: 21px;
		line-height: 27px;
	}

	&__route {
		top: 222px;
	}

	&__notes {
		display: flex;
		top: 292px;
		flex-direction: column;
	}

	&__count {
		top: 392px;
		color: #1a5aa0;
		font-weight: 700;
	}

	&__badge {
		display: grid;
		position: absolute;
		top: 66px;
		right: 22px;
		place-items: center;
		width: 78px;
		height: 50px;
		background: #1a7cc0;

		svg {
			fill: none;
			stroke: #fff;
			stroke-width: 3;
		}
	}

	&__company {
		position: absolute;
		right: 26px;
		bottom: 22px;
		width: 136px;
		height: auto;
		color: #1a5aa0;
	}

	&__side {
		display: flex;
		position: absolute;
		top: 0;
		right: 0;
		align-items: center;
		justify-content: center;
		width: 110px;
		height: 100%;
		overflow: hidden;
		background: linear-gradient(90deg, #f6f8fa, #d9e1e8);
		color: #1a5aa0;
		font-size: 40px;
		transform: rotateY(-90deg);
		transform-origin: right center;

		.product-logo {
			transform: rotate(90deg);
		}
	}

	&__top {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 110px;
		background: linear-gradient(180deg, #fafbfc, #e3e9ee);
		transform: rotateX(-90deg);
		transform-origin: center top;
	}

	&__tab {
		position: absolute;
		top: 764px;
		left: 130px;
		width: 919px;
		height: 86px;
		padding: 21px 0 0 36px;
		background: $blue-gradient;
		box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
		color: #fff;
		font-size: 35px;
		font-weight: 600;
		line-height: 41px;
		white-space: nowrap;
	}

	&__card {
		position: absolute;
		top: 850px;
		left: 130px;
		width: 1688px;
		height: 601.4px;
		background: #fff;
	}

	&__icon {
		position: absolute;
		width: 188px;
		height: 188px;
		object-fit: contain;
	}

	&__label {
		position: absolute;
		width: 470px;
		color: $teal;
		font-size: 32px;
		font-weight: 600;
		line-height: 37.5px;
		text-align: center;
	}
}
</style>
