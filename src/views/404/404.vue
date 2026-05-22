<template>
	<div class="not-found">
		<div class="content">
			<div class="error-code">404</div>
			<h1 class="title">页面未找到</h1>
			<p class="description">抱歉，您访问的页面不存在或已被移除</p>
			<router-link
				to="/"
				class="back-home">
				<span>返回首页</span>
				<svg
					class="arrow"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2">
					<path d="M5 12h14M12 5l7 7-7 7" />
				</svg>
			</router-link>
		</div>
		<div class="decoration">
			<div class="circle circle-1"></div>
			<div class="circle circle-2"></div>
			<div class="circle circle-3"></div>
		</div>
	</div>
</template>

<script setup>
	import { onMounted } from 'vue'
	import gsap from 'gsap'

	onMounted(() => {
		gsap.from('.error-code', {
			opacity: 0,
			scale: 0.5,
			duration: 1,
			ease: 'back.out(1.7)',
		})
		gsap.from('.title', {
			opacity: 0,
			y: 30,
			duration: 0.8,
			delay: 0.3,
			ease: 'power2.out',
		})
		gsap.from('.description', {
			opacity: 0,
			y: 30,
			duration: 0.8,
			delay: 0.5,
			ease: 'power2.out',
		})
		gsap.from('.back-home', {
			opacity: 1,
			y: 30,
			duration: 0.8,
			delay: 0.7,
			ease: 'power2.out',
		})
		gsap.from('.circle', {
			opacity: 0,
			scale: 0,
			duration: 1,
			stagger: 0.2,
			delay: 0.5,
			ease: 'back.out(1.7)',
		})
	})
</script>

<style scoped>
	.not-found {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
		padding: 2rem;
	}

	.content {
		text-align: center;
		z-index: 10;
		max-width: 600px;
	}

	.error-code {
		font-size: clamp(8rem, 20vw, 16rem);
		font-weight: 700;
		color: var(--theme);
		line-height: 1;
		margin-bottom: 1rem;
		letter-spacing: -0.05em;
	}

	.title {
		font-size: clamp(1.5rem, 4vw, 2.5rem);
		font-weight: 700;
		color: var(--text);
		margin-bottom: 1rem;
		line-height: 1.2;
	}

	.description {
		font-size: clamp(1rem, 2vw, 1.25rem);
		color: var(--text-light);
		margin-bottom: 2.5rem;
		line-height: 1.6;
	}

	.back-home {
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
		padding: 1rem 2rem;
		background: var(--text);
		color: var(--text-reverse);
		font-size: 1rem;
		font-weight: 600;
		border-radius: 50px;
		transition: all 0.3s ease;
	}

	.back-home:hover {
		transform: translateX(5px);
		background: var(--theme);
	}

	.back-home .arrow {
		width: 20px;
		height: 20px;
		transition: transform 0.3s ease;
	}

	.back-home:hover .arrow {
		transform: translateX(5px);
	}

	.decoration {
		position: absolute;
		inset: 0;
		pointer-events: none;
		overflow: hidden;
	}

	.circle {
		position: absolute;
		border-radius: 50%;
		background: var(--accent);
		opacity: 0.3;
	}

	.circle-1 {
		width: clamp(200px, 40vw, 500px);
		height: clamp(200px, 40vw, 500px);
		top: -10%;
		right: -10%;
		background: var(--theme);
		opacity: 0.2;
	}

	.circle-2 {
		width: clamp(150px, 30vw, 400px);
		height: clamp(150px, 30vw, 400px);
		bottom: -5%;
		left: -5%;
		background: var(--sub);
		opacity: 0.2;
	}

	.circle-3 {
		width: clamp(100px, 20vw, 250px);
		height: clamp(100px, 20vw, 250px);
		top: 50%;
		left: 10%;
		transform: translateY(-50%);
		background: var(--accent);
		opacity: 0.15;
	}

	@media (max-width: 768px) {
		.not-found {
			padding: 1rem;
		}

		.back-home {
			padding: 0.875rem 1.5rem;
			font-size: 0.9rem;
		}
	}
</style>
