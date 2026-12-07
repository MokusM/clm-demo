<script setup>
import GlassBar from '@/components/GlassBar.vue';

defineProps({
	items: { type: Array, required: true },
	row: { type: Boolean, default: false },
});
</script>

<template>
	<ul class="chart-legend" :class="{ 'chart-legend--row': row }">
		<li v-for="item in items" :key="item.text" class="chart-legend__item">
			<GlassBar class="chart-legend__dot" :tone="item.tone" :length="34" :thickness="33" />
			{{ item.text }}
		</li>
	</ul>
</template>

<style scoped lang="scss">
.chart-legend {
	display: flex;
	position: absolute;
	flex-direction: column;
	gap: 17px;
	color: $text-dark;
	font-size: 30px;
	line-height: 35px;

	&--row {
		flex-direction: row;
		gap: 64px;
	}

	&__item {
		display: flex;
		align-items: center;
		gap: 14px;
		white-space: nowrap;
	}

	&__dot.glass-bar {
		flex: none;

		&::before {
			top: 7px;
			left: 7px;
			width: 6px;
			height: 6px;
		}

		&::after {
			top: 4px;
			left: 15px;
			width: 3.5px;
			height: 3.5px;
		}
	}
}
</style>
