<script setup>
defineProps({
	arm: { type: Number, default: 117 },
	light: { type: Boolean, default: false },
});

const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
</script>

<template>
	<div class="corner-frame" :class="{ 'corner-frame--light': light }">
		<span class="corner-frame__back" />
		<span
			v-for="corner in corners"
			:key="corner"
			class="corner-frame__corner"
			:class="`corner-frame__corner--${corner}`"
			:style="{ width: `${arm}px` }"
		/>
		<slot />
	</div>
</template>

<style scoped lang="scss">
.corner-frame {
	position: absolute;
	height: 368px;

	&__back {
		position: absolute;
		inset: 5.8px 3.9px 4.2px 3.1px;
		background: rgba(20, 44, 81, 0.8);
	}

	&--light &__back {
		background: #fff;
	}

	&__corner {
		position: absolute;
		height: 117px;
		border: 0 solid $red;

		&--top-left {
			top: 0;
			left: 0;
			border-width: 8px 0 0 8px;
			transform-origin: 0 0;
		}

		&--top-right {
			top: 0;
			right: 0;
			border-width: 8px 8px 0 0;
			transform-origin: 100% 0;
		}

		&--bottom-left {
			bottom: 0;
			left: 0;
			height: 116px;
			border-width: 0 0 8px 8px;
			transform-origin: 0 100%;
		}

		&--bottom-right {
			right: 0;
			bottom: 0;
			height: 116px;
			border-width: 0 8px 8px 0;
			transform-origin: 100% 100%;
		}
	}
}
</style>
