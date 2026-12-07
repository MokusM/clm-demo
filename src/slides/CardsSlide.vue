<script setup>
import { ref, useTemplateRef } from 'vue';
import gsap from 'gsap';
import { cards } from '@/constants/content';
import { reducedMotion, useIntro } from '@/composables/useIntro';
import DeepWater from '@/components/DeepWater.vue';
import SlideTitle from '@/components/SlideTitle.vue';
import OrganCard from '@/components/OrganCard.vue';

const root = useTemplateRef('root');
const active = ref(null);

const toggle = (index) => {
	active.value = active.value === index ? null : index;
	if (active.value === null || reducedMotion()) return;
	gsap.fromTo(
		root.value.querySelectorAll('.organ-card')[index].querySelectorAll('.organ-card__item'),
		{ x: -30, opacity: 0 },
		{ x: 0, opacity: 1, stagger: 0.06, duration: 0.5, delay: 0.35, ease: 'power3.out' },
	);
};

useIntro(root, (timeline, reduced) => {
	timeline
		.from('.deep-water__image', { opacity: 0, scale: 1.08, duration: 1.6 }, 0)
		.from('.slide-title', { x: -60, opacity: 0 }, 0.1)
		.from('.cards__headline', { y: 60, opacity: 0, duration: 1.1 }, 0.3)
		.from('.cards__subtitle', { y: 40, opacity: 0 }, 0.5)
		.from('.organ-card__head', { y: 520, stagger: 0.12, duration: 1.1 }, 0.6);

	if (reduced) return;
	gsap.to('.deep-water__blob', { x: '+=40', y: '-=20', duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: 1.5 });
});
</script>

<template>
	<section ref="root" class="slide cards">
		<DeepWater />
		<SlideTitle>{{ cards.title }}<sup>1</sup></SlideTitle>
		<h2 class="cards__headline">{{ cards.headline }}</h2>
		<p class="cards__subtitle">{{ cards.subtitle }}<sup>1,2</sup>:</p>
		<OrganCard
			v-for="(organ, index) in cards.organs"
			:key="organ.label"
			:organ="organ"
			:open="active === index"
			:style="{ left: `${cards.lefts[index]}px` }"
			@toggle="toggle(index)"
		/>
	</section>
</template>

<style scoped lang="scss">
.cards {
	background: #fff;

	&__headline {
		position: absolute;
		top: 549px;
		left: 0;
		width: $content-width;
		color: $coral;
		font-size: 117px;
		font-weight: 700;
		line-height: 137px;
		text-align: center;
	}

	&__subtitle {
		position: absolute;
		top: 683px;
		left: 714px;
		width: 518px;
		color: #fff;
		font-size: 45px;
		font-weight: 700;
		line-height: 52.7px;
		text-align: center;
	}
}
</style>
