<script setup>
import { images } from '@/constants/images';
</script>

<template>
	<div class="deep-water" aria-hidden="true">
		<img class="deep-water__image" :src="images.water" alt="" />
		<span class="deep-water__blob deep-water__blob--top" />
		<span class="deep-water__blob deep-water__blob--bottom" />
	</div>
</template>

<style scoped lang="scss">
.deep-water {
	position: absolute;
	top: 316px;
	left: 0;
	width: $content-width;
	height: 1220px;
	overflow: hidden;

	&__image {
		width: 100%;
		height: 1300px;
		object-fit: cover;
		object-position: 50% 0;
	}

	&__blob {
		position: absolute;
		width: 480px;
		height: 273px;
		border-radius: 50%;
		filter: blur(30px);
		transform: rotate(-19.5deg);

		&--top {
			top: 113px;
			left: 625px;
			background: #1c476c;
		}

		&--bottom {
			top: 344px;
			left: 915px;
			background: #173459;
		}
	}
}
</style>
