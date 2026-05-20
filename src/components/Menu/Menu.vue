<template>
	<div class="menu-contianer">
		<nav
			class="menu-nav"
			id="_menu_nav">
			<div class="menu-col-1">
				<router-link to="/">
					<h2
						class="app-name"
						id="_app_name">
						{{ appName }}
					</h2>
				</router-link>
			</div>

			<div class="menu-col-2">
				<router-link class="link">About</router-link>
				<router-link class="link">Referral Partners</router-link>
			</div>

			<div class="menu-col-3">
				<router-link class="link">Get in touch</router-link>
			</div>
		</nav>

		<div class="menu-intro">
			<h2 id="_menu_intro_title">{{ appName }}</h2>
		</div>

		<div class="menu-outro">
			<div
				class="lines"
				id="_lines">
				<div class="line line-1">
					<div class="line-col-1">
						<h2>Drink the stream, remember its spring.</h2>
					</div>
					<div class="line-col-2">
						<h2>Drift through time, keep original dream.</h2>
					</div>
					<div class="line-col-3">
						<h2>&copy;2026</h2>
					</div>
				</div>

				<div
					class="line"
					v-for="(item, index) in 5"
					:class="`line-${index + 2}`">
					<div class="line-col-1"></div>
					<div class="line-col-2">
						<h1>{{ 1 + (index + 1) * 0.1 }}</h1>
					</div>
					<div class="line-col-3"></div>
				</div>

				<div class="line line-7">
					<div
						class="line-inner"
						id="_line_inner">
						<strong>欢迎来到BR兄弟会</strong>
						<div
							class="arrow-down-icon"
							v-html="arrowSvg"></div>
					</div>
					<div class="line-col-1">
						<h3
							class="line-load"
							id="_line_load">
							Loading...
						</h3>
					</div>
					<div class="line-col-2">
						<h1>1.6</h1>
					</div>
					<div class="line-col-3"></div>
				</div>
			</div>
		</div>
		<div
			class="menu-slot"
			id="_solt">
			<slot></slot>
		</div>
	</div>
</template>

<script>
	import arrowSvg from '@/assets/Home/arrow-down.svg?raw'
	import init from './Menu.js'

	export default {
		data() {
			return {
				initObj: null,
				appName: import.meta.env.VITE_NAME,
				arrowSvg,
			}
		},
		props: {},
		mounted() {
			this.initObj = init()
		},
		unmounted() {
			this.initObj?.destroy()
		},
	}
</script>

<style scoped lang="scss">
	@use 'Menu';
</style>
