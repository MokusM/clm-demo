<script setup>
defineProps({
	corner: { type: Boolean, default: false },
});
</script>

<template>
	<span class="product-logo" :class="{ 'product-logo--corner': corner }">Loremex<sup>®</sup></span>
</template>

<style scoped lang="scss">
.product-logo {
	display: inline-block;
	font-weight: 700;
	letter-spacing: 0.01em;
	line-height: 1;
	white-space: nowrap;

	sup {
		margin-left: 0.04em;
		font-size: 0.45em;
		font-weight: 400;
		vertical-align: 0.95em;
	}

	&--corner {
		position: absolute;
		top: 52px;
		left: 1650px;
		color: $teal;
		font-size: 58px;
	}
}
</style>
