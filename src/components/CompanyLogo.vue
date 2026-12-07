<script setup>
defineProps({
	vertical: { type: Boolean, default: false },
});
</script>

<template>
	<svg v-if="vertical" class="company-logo" viewBox="0 0 53 240" width="53" height="240" role="img" aria-label="Ipsum Pharma">
		<mask id="company-logo-vertical">
			<circle cx="26.5" cy="24" r="22" fill="#fff" />
			<circle cx="34" cy="17" r="14" fill="#000" />
		</mask>
		<circle cx="26.5" cy="24" r="22" mask="url(#company-logo-vertical)" />
		<circle cx="34" cy="17" r="5" />
		<text x="-238" y="40" transform="rotate(-90)">IPSUM</text>
	</svg>
	<svg v-else class="company-logo" viewBox="0 0 210 48" width="210" height="48" role="img" aria-label="Ipsum Pharma">
		<mask id="company-logo-line">
			<circle cx="24" cy="24" r="22" fill="#fff" />
			<circle cx="31.5" cy="17" r="14" fill="#000" />
		</mask>
		<circle cx="24" cy="24" r="22" mask="url(#company-logo-line)" />
		<circle cx="31.5" cy="17" r="5" />
		<text x="58" y="39">IPSUM</text>
	</svg>
</template>

<style scoped lang="scss">
.company-logo {
	display: block;
	overflow: visible;
	fill: currentColor;
	color: #fff;

	text {
		font-family: 'Figtree Variable', sans-serif;
		font-weight: 700;
		font-size: 41px;
		letter-spacing: 3px;
	}
}
</style>
