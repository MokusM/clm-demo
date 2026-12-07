<script setup>
import RoundButton from '@/components/RoundButton.vue';

defineProps({
	title: { type: String, required: true },
	top: { type: Number, default: 316 },
	strip: { type: Number, default: 536 },
	body: { type: Number, default: 797 },
	width: { type: Number, default: 1702 },
});

defineEmits(['close']);
</script>

<template>
	<section class="popup" :style="{ top: `${top}px`, width: `${width}px` }" role="dialog" :aria-label="title">
		<div class="popup__body" :style="{ height: `${body}px` }" />
		<h2 class="popup__title" :style="{ width: `${strip}px` }">
			<slot name="title">{{ title }}</slot>
		</h2>
		<RoundButton class="popup__close" icon="close" label="Close" @click="$emit('close')" />
		<h3 v-if="$slots.heading" class="popup__heading"><slot name="heading" /></h3>
		<slot />
	</section>
</template>

<style scoped lang="scss">
.popup {
	position: absolute;
	bottom: 0;
	left: 129px;
	z-index: 5;
	overflow: hidden;
	background: linear-gradient(180deg, rgba(255, 255, 255, 0.6), rgba(236, 243, 245, 0.6));
	backdrop-filter: blur(25px);

	&__body {
		position: absolute;
		top: 85px;
		left: 0;
		width: 100%;
		background: #fff;
	}

	&__title {
		position: relative;
		height: 85px;
		padding: 21px 0 0 43px;
		border-right: 5px solid $coral;
		background: linear-gradient(270deg, #0088a4, #1382bd);
		color: #fff;
		font-size: 35px;
		font-weight: 600;
		line-height: 41px;
		white-space: nowrap;
	}

	&__close {
		position: absolute;
		top: 12px;
		right: 12px;
	}

	&__heading {
		position: absolute;
		top: 159px;
		left: 0;
		width: 100%;
		padding: 0 330px;
		color: $red;
		font-size: 55px;
		font-weight: 500;
		line-height: 64.5px;
		text-align: center;
	}
}
</style>
