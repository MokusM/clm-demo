<script setup>
defineProps({
	length: { type: Number, required: true },
	gap: { type: Number, default: 12 },
	horizontal: { type: Boolean, default: false },
});
</script>

<template>
	<span
		class="dotted-divider"
		:class="{ 'dotted-divider--horizontal': horizontal }"
		:style="{ [horizontal ? 'width' : 'height']: `${length}px`, '--line': `${length - 2 * (10 + gap)}px` }"
	/>
</template>

<style scoped lang="scss">
.dotted-divider {
	--color: #d6eaf0;

	display: block;
	position: absolute;
	width: 6px;
	border-radius: 3px;
	background:
		linear-gradient(var(--color), var(--color)) top / 100% 10px no-repeat,
		linear-gradient(var(--color), var(--color)) center / 100% var(--line) no-repeat,
		linear-gradient(var(--color), var(--color)) bottom / 100% 10px no-repeat;

	&--horizontal {
		width: auto;
		height: 6px;
		background:
			linear-gradient(var(--color), var(--color)) left / 10px 100% no-repeat,
			linear-gradient(var(--color), var(--color)) center / var(--line) 100% no-repeat,
			linear-gradient(var(--color), var(--color)) right / 10px 100% no-repeat;
	}
}
</style>
