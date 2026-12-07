<script setup>
import { computed } from 'vue';

const props = defineProps({
	tone: { type: String, default: 'grey' },
	length: { type: Number, required: true },
	thickness: { type: Number, default: 67 },
	horizontal: { type: Boolean, default: false },
});

const style = computed(() => ({
	width: `${props.horizontal ? props.length : props.thickness}px`,
	height: `${props.horizontal ? props.thickness : props.length}px`,
}));
</script>

<template>
	<span class="glass-bar" :class="[`glass-bar--${tone}`, { 'glass-bar--horizontal': horizontal }]" :style="style" />
</template>

<style scoped lang="scss">
.glass-bar {
	--top: rgba(219, 219, 219, 0.45);
	--bottom: rgba(244, 244, 244, 0.45);
	--inner: rgba(0, 0, 0, 0.38);
	--inner-blur: 22px;
	--light: rgba(255, 255, 255, 0.8);
	--edge: rgba(0, 0, 0, 0.25);
	--edge-x: 3px;
	--edge-y: 4px;
	--shadow: rgba(51, 51, 51, 0.38);

	display: block;
	position: relative;
	border-radius: 58px;
	background: linear-gradient(180deg, var(--top), var(--bottom));
	box-shadow:
		inset 14px 13px var(--inner-blur) var(--inner),
		inset -7px -4px 9px var(--light),
		inset var(--edge-x) var(--edge-y) 12px var(--edge),
		28px 30px 24px -7px var(--shadow);

	&::before,
	&::after {
		position: absolute;
		border-radius: 50%;
		background: #fff;
		content: '';
	}

	&::before {
		top: 12px;
		left: 12px;
		width: 10px;
		height: 10px;
	}

	&::after {
		top: 6px;
		left: 26px;
		width: 5.6px;
		height: 5.6px;
	}

	&--horizontal {
		background: linear-gradient(90deg, var(--top), var(--bottom));

		&::before {
			top: 8px;
			left: 23px;
			width: 9.6px;
			height: 8.6px;
		}

		&::after {
			top: 14px;
			left: 15px;
			width: 5.4px;
			height: 4.8px;
		}
	}

	&--mint {
		--top: rgba(132, 201, 215, 0.45);
		--bottom: rgba(222, 237, 240, 0.45);
		--inner: #83b5bf;
		--inner-blur: 33px;
		--light: rgba(216, 255, 250, 0.8);
		--edge-x: 8px;
		--edge-y: 13px;
		--shadow: rgba(32, 109, 126, 0.38);
	}

	&--blue {
		--top: rgba(42, 140, 211, 0.45);
		--bottom: rgba(195, 234, 255, 0.45);
		--inner: #4391c9;
		--inner-blur: 33px;
		--light: rgba(232, 244, 255, 0.8);
		--edge-x: 8px;
		--edge-y: 13px;
		--shadow: rgba(0, 85, 163, 0.38);
	}

	&--violet {
		--top: rgba(216, 225, 248, 0.45);
		--bottom: rgba(99, 134, 204, 0.45);
		--inner: #6971ba;
		--inner-blur: 33px;
		--light: rgba(232, 244, 255, 0.8);
		--edge: rgba(126, 126, 126, 0.25);
		--edge-x: 8px;
		--edge-y: 13px;
		--shadow: rgba(61, 79, 158, 0.38);
	}
}
</style>
