<script setup>
	import gsap from 'gsap'
	import { ScrollTrigger } from 'gsap/ScrollTrigger'
	import { onMounted, ref, getCurrentInstance } from 'vue'
	import { useRouter } from 'vue-router'
	import Lenis from 'lenis'

	const isLoad = ref(false)
	const content = ref(null)
	const router = useRouter()

	function loaded() {
		const lenis = new Lenis({
			wrapper: window,
			content: content.value,
			duration: 1.2,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			gestureOrientation: 'vertical',
			smoothWheel: true,
		})

		lenis.on('scroll', ScrollTrigger.update)

		gsap.ticker.add((time) => {
			lenis.raf(time * 1000)
		})
		gsap.ticker.lagSmoothing(0)

		window.lenis = lenis
		isLoad.value = true

		ScrollTrigger.refresh()

		router.afterEach(() => {
			lenis.scrollTo(0, {
				duration: 0,
				immediate: true,
			})
		})
	}

	onMounted(async () => {
		setTimeout(() => {
			loaded()
		}, 8000)

		try {
			await new Promise((res) => window.addEventListener('load', res))
			await document.fonts.ready
		} catch (error) {
			console.error(error)
		} finally {
			if (!isLoad.value) loaded()
		}
	})
</script>

<template>
	<div
		class="router-wrapper"
		ref="content">
		<template v-if="isLoad">
			<router-view></router-view>
		</template>
	</div>
</template>

<style scoped lang="scss">
	.router-wrapper {
		max-width: var(--max-width);
		margin: 0 auto;
	}
</style>
