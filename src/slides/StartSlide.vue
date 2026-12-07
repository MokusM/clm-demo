<script setup>
import { ref, useTemplateRef } from 'vue';
import { useTimeoutFn } from '@vueuse/core';
import { start } from '@/constants/content';
import { images } from '@/constants/images';
import { useIntro } from '@/composables/useIntro';

const emit = defineEmits(['next']);

const root = useTemplateRef('root');
const picked = ref(null);
const { start: leave } = useTimeoutFn(() => emit('next'), 450, { immediate: false });

const pick = (index) => {
	picked.value = index;
	leave();
};

useIntro(root, (timeline, reduced) => {
	timeline
		.from('.start__mist', { opacity: 0, duration: 1.6 }, 0)
		.from('.start__lilies', { y: 140, opacity: 0, duration: 1.8 }, 0)
		.from('.start__prompt', { y: 40, opacity: 0 }, 0.4)
		.from('.start__choice', { y: 40, opacity: 0, stagger: 0.12 }, 0.6);

	if (reduced) return;
	timeline.to('.start__fog', { xPercent: -3, duration: 9, ease: 'sine.inOut', repeat: -1, yoyo: true }, 0);
	timeline.to('.start__lilies', { y: -8, duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true }, 1.8);
});
</script>

<template>
	<section ref="root" class="slide start">
		<img class="start__mist" :src="images['mist-top']" alt="" />
		<p class="start__prompt">{{ start.prompt }}</p>
		<img class="start__lilies" :src="images['lilies-pair']" alt="" />
		<img class="start__fog" :src="images['mist-bottom']" alt="" />
		<div class="start__choices">
			<button
				v-for="(choice, index) in start.choices"
				:key="choice"
				type="button"
				class="start__choice"
				:class="{ 'is-active': picked === index }"
				@click="pick(index)"
			>
				{{ choice }}
			</button>
		</div>
		<p class="start__code">{{ start.code }}</p>
	</section>
</template>

<style scoped lang="scss">
.start {
	background: linear-gradient(180deg, #fff, #cfe3e7);

	&__mist {
		position: absolute;
		top: -430.6px;
		left: 0;
		width: 2048px;
		height: 1966.6px;
		object-fit: cover;
	}

	&__prompt {
		position: absolute;
		top: 405.6px;
		left: 0;
		width: $content-width;
		color: $text;
		font-size: 60px;
		font-weight: 500;
		line-height: 70.3px;
		text-align: center;
	}

	&__lilies {
		position: absolute;
		top: 764.5px;
		left: -33px;
		width: 2010px;
		height: 803px;
		mask-image: linear-gradient(180deg, transparent, #000 240px);
	}

	&__fog {
		position: absolute;
		top: 1093px;
		left: -121px;
		width: 2160px;
		height: 1942px;
		mix-blend-mode: multiply;
		mask-image: linear-gradient(180deg, transparent, #000 360px);
	}

	&__choices {
		display: flex;
		position: absolute;
		top: 571px;
		left: 0;
		justify-content: center;
		gap: 60px;
		width: $content-width;
	}

	&__choice {
		width: 460px;
		height: 120px;
		border: 5px solid $coral;
		border-radius: 100px;
		background: #fff;
		box-shadow: 0 16px 48px rgba(0, 0, 0, 0.36);
		color: $coral;
		font-size: 48px;
		font-weight: 500;
		transition:
			background-color 0.3s,
			color 0.3s;

		&.is-active {
			background: $coral;
			color: #fff;
		}
	}

	&__code {
		position: absolute;
		top: 1478.4px;
		left: 37px;
		color: $text;
		font-size: 20px;
		font-weight: 500;
		line-height: 23.4px;
	}
}
</style>
