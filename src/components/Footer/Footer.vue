<template>
	<footer>
		<div class="col col-1">
			<div class="logo">
				<img
					src="/favicon.png"
					alt="logo" />
			</div>
		</div>
		<div class="col col-2"></div>
		<div class="col col-3">
			<div class="links">
				<router-link to="/">
					<span>首页</span>
				</router-link>
				<router-link to="/about">
					<span>关于</span>
				</router-link>
				<router-link to="/gallery">
					<span>艺术画廊</span>
				</router-link>
			</div>

			<div class="news">
				<strong class="news-title">最近活动</strong>
				<p
					class="new"
					v-for="(item, index) in news">
					{{ item }}
				</p>
			</div>

			<div class="watermark">
				<span>
					&copy;2026
					<br />
					{{ appName }}
				</span>
				<span>
					WEBSITE BY
					<br />
					BR BROTHERHOOD
				</span>
			</div>
		</div>

		<router-link
			class="add-btn"
			to="/contact">
			<div
				class="ico"
				v-html="emailSvg"></div>
			<h1>加入我们</h1>
		</router-link>
	</footer>
</template>

<script setup>
	import emailSvg from '@/assets/Home/email.svg?raw'

	const appName = import.meta.env.VITE_NAME

	const news = ['下北泽2.0', '篝火晚会', '···']
</script>

<style scoped lang="scss">
	@use 'style';
</style>
