<script setup>
import homeIcon from '@/assets/icons/home-icon.svg';
import referencesIcon from '@/assets/icons/references-icon.svg';
import designIcon from '@/assets/icons/design-icon.svg';
import instructionIcon from '@/assets/icons/instruction-icon.svg';
import CompanyLogo from './CompanyLogo.vue';

defineProps({
	panel: { type: String, default: null },
	hasReferences: { type: Boolean, default: false },
	hasDesign: { type: Boolean, default: false },
	canPrev: { type: Boolean, default: false },
	canNext: { type: Boolean, default: false },
});

const emit = defineEmits(['more', 'home', 'panel', 'prev', 'next']);
</script>

<template>
	<nav class="side-menu">
		<button class="side-menu__more" type="button" aria-label="Full screen" @click="emit('more')">
			<span v-for="dot in 3" :key="dot" class="side-menu__dot" />
		</button>
		<button
			class="side-menu__burger"
			:class="{ 'is-open': panel === 'contents' }"
			type="button"
			aria-label="Contents"
			@click="emit('panel', 'contents')"
		>
			<span v-for="line in 4" :key="line" class="side-menu__line" />
		</button>
		<ul class="side-menu__list">
			<li class="side-menu__item">
				<button class="side-menu__button" type="button" aria-label="Home" @click="emit('home')">
					<img :src="homeIcon" alt="" width="43" height="45" />
				</button>
			</li>
			<li class="side-menu__item">
				<button
					class="side-menu__button"
					type="button"
					aria-label="References"
					:disabled="!hasReferences"
					@click="emit('panel', 'references')"
				>
					<img :src="referencesIcon" alt="" width="44" height="42" />
				</button>
			</li>
			<li class="side-menu__item">
				<button
					class="side-menu__button"
					type="button"
					aria-label="Study design"
					:disabled="!hasDesign"
					@click="emit('panel', 'design')"
				>
					<img :src="designIcon" alt="" width="42" height="43" />
				</button>
			</li>
			<li class="side-menu__item">
				<button class="side-menu__button" type="button" aria-label="Instruction" @click="emit('panel', 'instruction')">
					<img :src="instructionIcon" alt="" width="39" height="43" />
				</button>
			</li>
			<li class="side-menu__item">
				<button class="side-menu__button" type="button" aria-label="Previous slide" :disabled="!canPrev" @click="emit('prev')">
					<svg class="side-menu__arrow" viewBox="0 0 24 42" width="24" height="42">
						<path d="M22 2 3 21l19 19" />
					</svg>
				</button>
			</li>
			<li class="side-menu__item">
				<button class="side-menu__button" type="button" aria-label="Next slide" :disabled="!canNext" @click="emit('next')">
					<svg class="side-menu__arrow" viewBox="0 0 24 42" width="24" height="42">
						<path d="m2 2 19 19L2 40" />
					</svg>
				</button>
			</li>
		</ul>
		<CompanyLogo class="side-menu__logo" vertical />
	</nav>
</template>

<style scoped lang="scss">
.side-menu {
	position: absolute;
	top: 0;
	left: $content-width;
	z-index: 20;
	width: 100px;
	height: $stage-height;
	background: $blue-gradient;
	box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);

	&__more,
	&__burger {
		display: flex;
		width: 100px;
		height: 100px;
		background: $red;
	}

	&__more {
		position: relative;
		z-index: 1;
		align-items: center;
		justify-content: center;
		gap: 15px;
		box-shadow:
			inset 0 0 60px rgba(0, 0, 0, 0.16),
			0 4px 4px rgba(0, 0, 0, 0.25);
	}

	&__dot {
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: #fff;
	}

	&__burger {
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 8px;
	}

	&__line {
		width: 42px;
		height: 2px;
		background: #fff;
		transition: transform 0.3s $ease;
	}

	&__burger.is-open &__line:nth-child(odd) {
		transform: translateX(-4px);
	}

	&__burger.is-open &__line:nth-child(even) {
		transform: translateX(4px);
	}

	&__item {
		position: relative;
		height: 100px;

		& + &::before {
			content: '';
			position: absolute;
			top: -1px;
			left: 29px;
			width: 42px;
			height: 2px;
			background: $navy;
		}
	}

	&__button {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
		transition: opacity 0.3s;

		&:disabled {
			opacity: 0.35;
			cursor: default;
		}
	}

	&__arrow {
		fill: none;
		stroke: #fff;
		stroke-width: 2.2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	&__logo {
		position: absolute;
		top: 1235px;
		left: 24px;
	}
}

@media (hover: hover) {
	.side-menu__button:not(:disabled):hover,
	.side-menu__more:hover,
	.side-menu__burger:hover {
		opacity: 0.7;
	}
}
</style>
