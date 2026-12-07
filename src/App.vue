<script setup>
import { ref, useTemplateRef, watch } from 'vue';
import { onKeyStroke, useFullscreen, useSwipe } from '@vueuse/core';
import { useSlides, veeva } from '@/composables/useSlides';
import { useStage } from '@/composables/useStage';
import SideMenu from '@/components/SideMenu.vue';
import SidePanel from '@/components/SidePanel.vue';
import WarningScreen from '@/components/WarningScreen.vue';
import RotateDevice from '@/components/RotateDevice.vue';
import StartSlide from '@/slides/StartSlide.vue';
import StatsSlide from '@/slides/StatsSlide.vue';
import CardsSlide from '@/slides/CardsSlide.vue';
import SchemeSlide from '@/slides/SchemeSlide.vue';
import CriteriaSlide from '@/slides/CriteriaSlide.vue';
import BenefitsSlide from '@/slides/BenefitsSlide.vue';
import StudySlide from '@/slides/StudySlide.vue';
import ResultsSlide from '@/slides/ResultsSlide.vue';
import DosageSlide from '@/slides/DosageSlide.vue';

const components = [StartSlide, StatsSlide, CardsSlide, SchemeSlide, CriteriaSlide, BenefitsSlide, StudySlide, ResultsSlide, DosageSlide];

const { index, current, count, linked, go, next, prev } = useSlides();
const { style } = useStage();
const { toggle: toggleFullscreen } = useFullscreen();

const warning = ref(!linked);
const panel = ref(null);
const stage = useTemplateRef('stage');

const togglePanel = (type) => {
	panel.value = panel.value === type ? null : type;
};

const goFromPanel = (value) => {
	panel.value = null;
	go(value);
};

watch(index, () => {
	panel.value = null;
});

if (!veeva) {
	useSwipe(stage, {
		threshold: 80,
		onSwipeEnd: (event, direction) => {
			if (panel.value || warning.value) return;
			if (direction === 'left') next();
			if (direction === 'right') prev();
		},
	});
}

onKeyStroke(['ArrowRight', 'PageDown'], () => !warning.value && next());
onKeyStroke(['ArrowLeft', 'PageUp'], () => !warning.value && prev());
onKeyStroke('Escape', () => {
	panel.value = null;
});
</script>

<template>
	<div class="viewport">
		<div ref="stage" class="stage" :style="style">
			<Transition name="fade" mode="out-in">
				<component :is="components[index]" v-if="!warning" :key="index" @next="next" />
			</Transition>
			<Transition name="fade">
				<SidePanel v-if="panel" :type="panel" :slide="current" :index="index" @close="panel = null" @go="goFromPanel" />
			</Transition>
			<SideMenu
				:panel="panel"
				:has-references="!!current.references"
				:has-design="!!current.design"
				:can-prev="index > 0"
				:can-next="index < count - 1"
				@more="toggleFullscreen"
				@home="go(0)"
				@panel="togglePanel"
				@prev="prev"
				@next="next"
			/>
		</div>
		<Transition name="fade">
			<WarningScreen v-if="warning" @accept="warning = false" />
		</Transition>
		<RotateDevice />
	</div>
</template>

<style lang="scss">
.viewport {
	position: fixed;
	inset: 0;
	overflow: hidden;
}

.stage {
	position: absolute;
	top: 50%;
	left: 50%;
	width: $stage-width;
	height: $stage-height;
	overflow: hidden;
	background: #fff;
	transform-origin: 50% 50%;
	touch-action: pan-y;
}

.slide {
	position: absolute;
	inset: 0;
	overflow: hidden;
}
</style>
