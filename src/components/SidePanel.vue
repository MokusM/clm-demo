<script setup>
import { computed } from 'vue';
import { instruction, slides } from '@/constants/slides';

const props = defineProps({
	type: { type: String, required: true },
	slide: { type: Object, required: true },
	index: { type: Number, default: 0 },
});

const emit = defineEmits(['close', 'go']);

const arrows = { contents: 150, references: 350, design: 450, instruction: 550 };
const titles = { contents: 'Contents', references: 'References', design: 'Study design', instruction: 'Instruction' };

const top = computed(() => Math.min(200, arrows[props.type] - 50));
const content = computed(() => (props.type === 'design' ? props.slide.design : props.type === 'instruction' ? instruction : null));
</script>

<template>
	<div class="side-panel">
		<div class="side-panel__overlay" @click="emit('close')" />
		<aside class="side-panel__box" :style="{ top: `${top}px`, '--arrow': `${arrows[type] - top}px` }">
			<button class="side-panel__close" type="button" aria-label="Close" @click="emit('close')">
				<svg viewBox="0 0 38 38" width="38" height="38"><path d="m1 1 36 36M37 1 1 37" /></svg>
			</button>
			<h2 class="side-panel__title">{{ titles[type] }}</h2>
			<ol v-if="type === 'references'" class="side-panel__text">
				<li v-for="(item, number) in slide.references" :key="number">
					<b>{{ number + 1 }}.</b> {{ item }}
				</li>
			</ol>
			<ol v-else-if="type === 'contents'" class="side-panel__contents">
				<li v-for="(item, number) in slides" :key="item.id">
					<button class="side-panel__link" :class="{ 'is-current': number === index }" type="button" @click="emit('go', number)">
						<span class="side-panel__number">{{ String(number).padStart(2, '0') }}</span>
						{{ item.name }}
					</button>
				</li>
			</ol>
			<div v-else class="side-panel__text">
				<p v-if="content.title" class="side-panel__lead">{{ content.title }}</p>
				<p v-for="(item, number) in content.items" :key="number">
					<b v-if="item.label">{{ item.label }}</b> {{ item.text }}
				</p>
			</div>
		</aside>
	</div>
</template>

<style scoped lang="scss">
.side-panel {
	position: absolute;
	inset: 0;
	z-index: 19;

	&__overlay {
		position: absolute;
		inset: 0;
		background: rgba(0, 0, 0, 0.5);
	}

	&__box {
		position: absolute;
		left: 1248px;
		bottom: 0;
		width: 700px;
		padding: 30px 80px 60px 100px;
		background: #fff;

		&::after {
			content: '';
			position: absolute;
			top: calc(var(--arrow) - 14px);
			right: -14px;
			width: 28px;
			height: 28px;
			background: #fff;
			transform: rotate(45deg);
		}
	}

	&__close {
		position: absolute;
		top: 26px;
		left: 31px;
		width: 38px;
		height: 38px;

		svg {
			display: block;
			fill: none;
			stroke: #ff0009;
			stroke-width: 3;
		}
	}

	&__title {
		margin-bottom: 50px;
		font-size: 33px;
		font-weight: 600;
		line-height: 40px;
		color: $text;
	}

	&__text {
		display: flex;
		flex-direction: column;
		gap: 25px;
		font-size: 25px;
		line-height: 1.04;
		color: $text;

		b {
			font-weight: 600;
		}
	}

	&__lead {
		font-weight: 600;
	}

	&__contents {
		display: flex;
		flex-direction: column;
		margin-top: -14px;
	}

	&__link {
		display: flex;
		gap: 24px;
		width: 100%;
		padding: 18px 0;
		border-bottom: 2px solid $ice;
		font-size: 30px;
		font-weight: 500;
		line-height: 1.15;
		text-align: left;
		color: $text;
		transition: color 0.3s;

		&.is-current {
			color: $red;
		}
	}

	&__number {
		flex: none;
		width: 40px;
		font-weight: 300;
		color: $teal;
	}
}
</style>
