<script setup>
import { useTemplateRef } from 'vue';
import gsap from 'gsap';
import { benefits } from '@/constants/content';
import { images } from '@/constants/images';
import { useIntro } from '@/composables/useIntro';
import SlideTitle from '@/components/SlideTitle.vue';
import ProductLogo from '@/components/ProductLogo.vue';
import WaterLines from '@/components/WaterLines.vue';
import DottedDivider from '@/components/DottedDivider.vue';

const root = useTemplateRef('root');

useIntro(root, (timeline, reduced) => {
	timeline
		.from('.benefits__mist', { opacity: 0, duration: 1.6 }, 0)
		.from('.benefits__lotus', { y: 60, scale: 0.94, opacity: 0, duration: 2, ease: 'power2.out' }, 0)
		.from('.slide-title', { x: -60, opacity: 0 }, 0.1)
		.from('.benefits__subtitle', { y: 30, opacity: 0 }, 0.3)
		.from('.benefits__brand', { opacity: 0, y: -20 }, 0.4)
		.from('.benefits__tab', { x: -60, opacity: 0 }, 0.5)
		.from('.benefits__card, .benefits__shadow', { y: 60, opacity: 0, duration: 1.1 }, 0.5)
		.from('.benefits__divider', { scaleY: 0, duration: 1 }, 0.9)
		.from('.benefits__circle', { scale: 0, duration: 0.8, ease: 'back.out(1.6)' }, 0.8)
		.from('.benefits__brain', { scale: 0.6, rotate: -14, opacity: 0, duration: 1.1, ease: 'back.out(1.4)' }, 0.95)
		.from('.benefits__pills', { scale: 0.6, y: -40, opacity: 0, duration: 1.1, ease: 'back.out(1.4)' }, 1.05)
		.from('.benefits__effect', { y: 30, opacity: 0, stagger: 0.12 }, 1.1)
		.from('.benefits__strip', { y: 80, opacity: 0, duration: 1 }, 1)
		.from('.benefits__check', { scale: 0, rotate: -90, stagger: 0.12, duration: 0.7, ease: 'back.out(1.8)' }, 1.3)
		.from('.benefits__point p', { x: 30, opacity: 0, stagger: 0.12 }, 1.35);

	if (reduced) return;
	gsap.to('.benefits__lotus', { y: '-=12', duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 2 });
	gsap.to('.benefits__brain, .benefits__pills', {
		y: '-=10',
		duration: 2.4,
		ease: 'sine.inOut',
		repeat: -1,
		yoyo: true,
		stagger: 0.8,
		delay: 2.2,
	});
});
</script>

<template>
	<section ref="root" class="slide benefits">
		<img class="benefits__mist" :src="images['mist-top']" alt="" />
		<img class="benefits__lotus" :src="images.lotus" alt="" />
		<WaterLines />

		<SlideTitle icon="lines" :width="845">{{ benefits.title }}</SlideTitle>
		<p class="benefits__subtitle">
			{{ benefits.subtitle.text }}
			<b>{{ benefits.subtitle.strong }}<sup>1</sup></b>
		</p>
		<ProductLogo class="benefits__brand" corner />

		<span class="benefits__shadow" />
		<div class="benefits__tab"><ProductLogo /></div>
		<div class="benefits__card">
			<DottedDivider class="benefits__divider" :length="416" />
			<span class="benefits__circle" />
			<span class="benefits__brain-shadow" />
			<img class="benefits__brain" :src="images['brain-blue']" alt="" />
			<img class="benefits__pills" :src="images.pills" alt="" />
			<p v-for="effect in benefits.effects" :key="effect.strong" class="benefits__effect">
				<b>{{ effect.strong }}</b> {{ effect.text }}<sup>{{ effect.sup }}</sup>
			</p>
		</div>

		<ul class="benefits__strip">
			<li v-for="point in benefits.points" :key="point.strong" class="benefits__point">
				<svg class="benefits__check" viewBox="0 0 80 80" aria-hidden="true">
					<circle cx="40" cy="40" r="36.5" fill="none" stroke="#fff" stroke-width="4" />
					<path
						d="M23 41.5 35 53l22-26"
						fill="none"
						stroke="#fff"
						stroke-width="7"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
				<p>
					<b>{{ point.strong }}</b> {{ point.text }}<sup>{{ point.sup }}</sup>
				</p>
			</li>
		</ul>
	</section>
</template>

<style scoped lang="scss">
.benefits {
	background: linear-gradient(180deg, #fff 0%, #cfe3e7 100%);

	&__mist {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	&__lotus {
		position: absolute;
		top: 65px;
		left: 486px;
		width: 1562px;
	}

	&__subtitle {
		position: absolute;
		top: 202px;
		left: 129px;
		width: 833px;
		color: $teal;
		font-size: 48px;
		line-height: 56.3px;

		b {
			display: block;
			font-weight: 600;
		}
	}

	&__shadow {
		position: absolute;
		top: 791px;
		left: 145px;
		width: 1654px;
		height: 385px;
		background: rgba(9, 37, 63, 0.4);
		filter: blur(50px);
	}

	&__tab {
		position: absolute;
		top: 517px;
		left: 130px;
		width: 306px;
		height: 114px;
		padding: 28px 0 0 34px;
		background: $blue-gradient;
		box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
		color: #fff;
		font-size: 54px;
	}

	&__card {
		position: absolute;
		top: 631px;
		left: 130px;
		width: 1688px;
		height: 508px;
		background: #fff;
	}

	&__divider {
		top: 45px;
		left: 841px;
	}

	&__circle {
		position: absolute;
		top: 67px;
		left: 289px;
		width: 258px;
		height: 258px;
		border-radius: 50%;
		background: $blue-gradient;
	}

	&__brain-shadow {
		position: absolute;
		top: 140px;
		left: 265px;
		width: 215px;
		height: 196px;
		border-radius: 50%;
		background: linear-gradient(180deg, rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0));
		filter: blur(20px);
	}

	&__brain {
		position: absolute;
		top: 88.8px;
		left: 269.5px;
		width: 238.5px;
	}

	&__pills {
		position: absolute;
		top: 52.8px;
		left: 1127.2px;
		width: 297.7px;
	}

	&__effect {
		position: absolute;
		top: 358px;
		left: 72px;
		width: 708px;
		color: $text-dark;
		font-size: 37px;
		line-height: 49px;
		text-align: center;

		b {
			display: block;
			color: $teal;
			font-size: 40px;
			font-weight: 600;
		}

		& + & {
			left: 941px;
			width: 688px;

			b {
				display: block;
			}
		}
	}

	&__strip {
		display: grid;
		position: absolute;
		top: 1211px;
		left: 130px;
		grid-template-columns: 551px 537px 554px;
		width: 1688px;
		height: 230px;
		padding: 29px 0 0 46px;
		background: $blue-gradient;
		box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
	}

	&__point {
		display: flex;
		align-items: flex-start;
		gap: 12px;
		color: #fff;
		font-size: 36px;
		line-height: 43px;

		p {
			max-width: 440px;
			padding-top: 12px;
		}

		b {
			display: block;
			font-size: 48px;
			font-weight: 700;
			line-height: 50px;
		}
	}

	&__check {
		flex: none;
		width: 80px;
		height: 80px;
	}
}
</style>
