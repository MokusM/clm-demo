<script setup>
import { computed } from 'vue';
import GlassBar from '@/components/GlassBar.vue';

const props = defineProps({
	ticks: { type: Array, required: true },
	step: { type: Number, required: true },
	width: { type: Number, required: true },
	base: { type: Number, default: 0 },
	columns: { type: Array, required: true },
	thickness: { type: Number, default: 67 },
	caption: { type: String, default: '' },
	suffix: { type: String, default: '' },
	decimals: { type: Number, default: 0 },
	labels: { type: Array, default: () => [] },
	values: { type: Boolean, default: true },
});

const zero = computed(() => (props.ticks.length - 1) * props.step);
const unit = computed(() => zero.value / props.ticks[0]);
const height = computed(() => zero.value + props.base);
const length = (value) => value * unit.value + props.base - 3;
</script>

<template>
	<div class="column-chart" :style="{ width: `${width}px`, height: `${height}px` }">
		<span v-for="(tick, index) in ticks" :key="tick" class="column-chart__grid" :style="{ top: `${index * step}px` }">
			<span class="column-chart__tick">{{ tick }}</span>
		</span>
		<span v-if="caption" class="column-chart__caption" :style="{ top: `${zero / 2}px` }">{{ caption }}</span>
		<span class="column-chart__axis" />
		<div
			v-for="column in columns"
			:key="`${column.x}-${column.tone}`"
			class="column-chart__column"
			:style="{ left: `${column.x}px`, width: `${thickness}px` }"
		>
			<span v-if="values" class="column-chart__value" :data-value="column.value" :data-decimals="decimals" :data-suffix="suffix">
				{{ column.value.toFixed(decimals) }}{{ suffix }}
			</span>
			<GlassBar class="column-chart__bar" :tone="column.tone" :length="length(column.value)" :thickness="thickness" />
		</div>
		<span
			v-for="label in labels"
			:key="label.text"
			class="column-chart__label"
			:style="{ left: `${label.x}px`, top: `${height + 18}px` }"
		>
			{{ label.text }}
		</span>
	</div>
</template>

<style scoped lang="scss">
.column-chart {
	position: absolute;
	color: $teal;

	&__grid {
		position: absolute;
		left: 0;
		width: 100%;
		height: 2px;
		margin-top: -1px;
		background: repeating-linear-gradient(90deg, rgba(151, 184, 193, 0.4) 0 10px, transparent 10px 20px);
	}

	&__tick {
		position: absolute;
		right: calc(100% + 25px);
		top: -20px;
		font-size: 30px;
		line-height: 40px;
		text-align: right;
	}

	&__caption {
		position: absolute;
		left: -96px;
		font-size: 30px;
		font-weight: 300;
		line-height: 35px;
		white-space: nowrap;
		transform: translate(-50%, -50%) rotate(-90deg);
	}

	&__axis {
		position: absolute;
		top: 0;
		left: -2.5px;
		width: calc(100% + 2.5px);
		height: calc(100% + 2.5px);
		border-bottom: 5px solid currentColor;
		border-left: 5px solid currentColor;
		border-bottom-left-radius: 46px;
	}

	&__column {
		display: flex;
		position: absolute;
		bottom: 3px;
		flex-direction: column;
		align-items: center;
	}

	&__value {
		margin-bottom: 6px;
		color: #515151;
		font-size: 42px;
		font-weight: 300;
		line-height: 48px;
		white-space: nowrap;
	}

	&__label {
		position: absolute;
		font-size: 30px;
		font-weight: 600;
		line-height: 32px;
		text-align: center;
		white-space: pre-line;
		transform: translateX(-50%);
	}
}
</style>
