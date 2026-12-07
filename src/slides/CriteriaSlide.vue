<script setup>
import { ref, useTemplateRef } from 'vue';
import gsap from 'gsap';
import { criteria } from '@/constants/content';
import { images } from '@/constants/images';
import { reducedMotion, useIntro } from '@/composables/useIntro';
import DeepWater from '@/components/DeepWater.vue';
import SlideTitle from '@/components/SlideTitle.vue';
import WaveTab from '@/components/WaveTab.vue';
import PopupWindow from '@/components/PopupWindow.vue';
import AlertIcon from '@/components/AlertIcon.vue';

const root = useTemplateRef('root');
const open = ref(false);

const places = [
	{ card: { x: 130, y: 396 }, image: { x: 34, y: 102.3, width: 212.1 } },
	{ card: { x: 1011, y: 396 }, image: { x: 33.4, y: 101.4, width: 171.4 } },
	{ card: { x: 130, y: 846 }, image: { x: 32.3, y: 48.1, width: 236.4 } },
	{ card: { x: 1011, y: 846 }, image: { x: 65.6, y: 63.9, width: 147.4 } },
];

useIntro(root, (timeline, reduced) => {
	timeline
		.from('.deep-water__image', { opacity: 0, scale: 1.08, duration: 1.6 }, 0)
		.from('.slide-title', { x: -60, opacity: 0 }, 0.1)
		.from('.criteria__card', { y: 80, opacity: 0, stagger: 0.12 }, 0.3)
		.from('.criteria__circle', { scale: 0, stagger: 0.12, duration: 0.8, ease: 'back.out(1.6)' }, 0.6)
		.from('.criteria__image', { scale: 0.6, rotate: -12, opacity: 0, stagger: 0.12, duration: 1, ease: 'back.out(1.4)' }, 0.75)
		.from('.criteria__text', { x: 40, opacity: 0, stagger: 0.12 }, 0.8)
		.from('.wave-tab', { y: 300, duration: 1.1 }, 1.1);

	if (reduced) return;
	gsap.to('.deep-water__blob', { x: '+=40', y: '-=20', duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: 1.5 });
	gsap.to('.criteria__image', { y: '-=10', duration: 2.4, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: 0.5, delay: 2.2 });
});

const showCodes = (element) => {
	if (reducedMotion()) return;
	gsap.from(element.querySelectorAll('.criteria__code'), {
		y: 40,
		opacity: 0,
		stagger: 0.1,
		duration: 0.7,
		delay: 0.25,
		ease: 'power3.out',
	});
	gsap.from(element.querySelectorAll('.alert-icon'), {
		scale: 0,
		rotate: -90,
		stagger: 0.1,
		duration: 0.7,
		delay: 0.3,
		ease: 'back.out(1.8)',
	});
	gsap.from(element.querySelectorAll('.criteria__frog'), {
		y: 160,
		opacity: 0,
		stagger: 0.2,
		duration: 1.2,
		delay: 0.5,
		ease: 'power3.out',
	});
};
</script>

<template>
	<section ref="root" class="slide criteria">
		<DeepWater />
		<SlideTitle>{{ criteria.title }}<sup>1</sup></SlideTitle>

		<article
			v-for="(card, index) in criteria.cards"
			:key="card.image"
			class="criteria__card"
			:style="{ left: `${places[index].card.x}px`, top: `${places[index].card.y}px` }"
		>
			<span class="criteria__circle" />
			<img
				class="criteria__image"
				:src="images[card.image]"
				alt=""
				:style="{ left: `${places[index].image.x}px`, top: `${places[index].image.y}px`, width: `${places[index].image.width}px` }"
			/>
			<p class="criteria__text">
				<component :is="part.bold ? 'b' : 'span'" v-for="part in card.parts" :key="part.text">{{ `${part.text} ` }}</component>
			</p>
		</article>

		<WaveTab :x="1227" @open="open = true">{{ criteria.tab }}<sup>2</sup></WaveTab>

		<Transition name="popup" @enter="showCodes">
			<PopupWindow v-if="open" :title="criteria.popup.title" :top="316" :strip="456" :body="864" @close="open = false">
				<template #heading>{{ criteria.popup.heading }}<sup>1</sup></template>
				<ul class="criteria__codes">
					<li v-for="item in criteria.popup.codes" :key="item.code" class="criteria__code">
						<AlertIcon />
						<p>
							<b>{{ item.code }}</b>
							{{ item.text }}
						</p>
					</li>
				</ul>
				<img class="criteria__frog criteria__frog--back" :src="images['frog-back']" alt="" />
				<img class="criteria__frog criteria__frog--front" :src="images['frog-front']" alt="" />
			</PopupWindow>
		</Transition>
	</section>
</template>

<style scoped lang="scss">
.criteria {
	background: #fff;

	&__card {
		display: flex;
		position: absolute;
		align-items: center;
		width: 817px;
		height: 386px;
		padding-left: 274px;
		background: #dbeaef;
		box-shadow: 0 31px 55px rgba(0, 0, 0, 0.43);
	}

	&__circle {
		position: absolute;
		top: 90px;
		left: 32px;
		width: 210px;
		height: 210px;
		border-radius: 50%;
		background: $blue-gradient;
	}

	&__image {
		position: absolute;
	}

	&__text {
		width: 503px;
		color: $text;
		font-size: 36px;
		line-height: 42px;

		b {
			font-size: 44px;
			font-weight: 700;
			line-height: 46px;
		}
	}

	&__codes {
		display: grid;
		position: absolute;
		top: 391px;
		left: 160px;
		grid-template-columns: 733px 680px;
		row-gap: 64px;
	}

	&__code {
		display: flex;
		align-items: flex-start;
		gap: 32px;
		color: $text-dark;
		font-size: 40px;
		line-height: 48px;

		p {
			max-width: 560px;
			padding-top: 17px;
		}

		b {
			display: block;
			color: $red;
			font-size: 55px;
			font-weight: 600;
			line-height: 50px;
		}
	}

	&__frog {
		position: absolute;
		filter: drop-shadow(0 30px 30px rgba(0, 40, 80, 0.3));

		&--back {
			top: 814px;
			left: 1323.2px;
			width: 247.7px;
		}

		&--front {
			top: 976px;
			left: 1078.5px;
			width: 213.8px;
		}
	}
}
</style>
