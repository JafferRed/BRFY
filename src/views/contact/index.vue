<template>
	<div class="contact-container">
		<Header />

		<section class="contact-section">
			<div class="contact-header">
				<h1
					class="title"
					ref="titleRef">
					加入BR.兄弟会
				</h1>
				<p
					class="subtitle"
					ref="subtitleRef">
					志同道合的人终将相遇
				</p>
			</div>

			<div class="contact-grid">
				<div
					class="contact-info"
					ref="infoRef">
					<div class="info-item">
						<span class="info-label">01</span>
						<h3>了解我们</h3>
						<p>
							BR兄弟会是一个专注于游戏与社交的组织，我们寻找热爱游戏、重视团队精神的伙伴。
						</p>
					</div>

					<div class="info-item">
						<span class="info-label">02</span>
						<h3>填写表单</h3>
						<p>完成简单的自我介绍，让我们更好地了解你的游戏风格与兴趣爱好。</p>
					</div>

					<div class="info-item">
						<span class="info-label">03</span>
						<h3>等待回复</h3>
						<p>我们会在收到申请后的一周内与你取得联系，安排进一步的交流。</p>
					</div>
				</div>

				<div
					class="contact-form"
					ref="formRef">
					<n-form
						ref="formRef"
						:model="formData"
						:rules="rules"
						size="large">
						<n-form-item
							path="name"
							label="游戏昵称">
							<n-input
								v-model:value="formData.name"
								placeholder="你希望我们怎么称呼你"
								@keydown.enter.prevent />
						</n-form-item>

						<n-form-item
							path="game"
							label="常玩游戏">
							<n-input
								v-model:value="formData.game"
								placeholder="例如：英雄联盟、永劫无间"
								@keydown.enter.prevent />
						</n-form-item>

						<n-form-item
							path="discord"
							label="联系方式">
							<n-input
								v-model:value="formData.discord"
								placeholder="Discord或其他联系方式"
								@keydown.enter.prevent />
						</n-form-item>

						<n-form-item
							path="intro"
							label="自我介绍">
							<n-input
								v-model:value="formData.intro"
								type="textarea"
								placeholder="简单介绍一下你自己，包括游戏风格、上线时间等"
								:rows="4" />
						</n-form-item>

						<n-form-item>
							<n-button
								type="primary"
								attr-type="submit"
								:block="true"
								:loading="isSubmitting"
								@click="handleSubmit">
								{{ isSubmitted ? '已提交 ✓' : '提交申请' }}
							</n-button>
						</n-form-item>
					</n-form>
				</div>
			</div>
		</section>

		<Footer />

		<div class="contact-decoration">
			<div class="geo-shape shape-1"></div>
			<div class="geo-shape shape-2"></div>
		</div>
	</div>
</template>

<script setup>
	import { ref, reactive } from 'vue'
	import Header from '@/components/Header/Header.vue'
	import Footer from '@/components/Footer/Footer.vue'
	import { NForm, NFormItem, NInput, NButton, useMessage } from 'naive-ui'

	const message = useMessage()

	const formData = reactive({
		name: '',
		game: '',
		discord: '',
		intro: '',
	})

	const rules = {
		name: {
			required: true,
			message: '请输入游戏昵称',
			trigger: ['blur', 'input'],
		},
		game: {
			required: true,
			message: '请输入常玩游戏',
			trigger: ['blur', 'input'],
		},
		discord: {
			required: true,
			message: '请输入联系方式',
			trigger: ['blur', 'input'],
		},
		intro: {
			required: true,
			message: '请输入自我介绍',
			trigger: ['blur', 'input'],
		},
	}

	const isSubmitted = ref(false)
	const isSubmitting = ref(false)
	const formRef = ref(null)

	const titleRef = ref(null)
	const subtitleRef = ref(null)
	const infoRef = ref(null)
	const formContainerRef = ref(null)

	const handleSubmit = () => {
		formRef.value?.validate((errors) => {
			if (!errors) {
				isSubmitting.value = true
				setTimeout(() => {
					isSubmitting.value = false
					isSubmitted.value = true
					message.success('申请已提交！我们会尽快与你联系。')
				}, 1000)
			}
		})
	}

	import { onMounted } from 'vue'
	import gsap from 'gsap'
	import { ScrollTrigger } from 'gsap/ScrollTrigger'

	onMounted(() => {
		const elements = [
			titleRef.value,
			subtitleRef.value,
			infoRef.value,
			formContainerRef.value,
		]

		gsap.from(elements, {
			opacity: 0,
			y: 40,
			duration: 0.8,
			stagger: 0.15,
			ease: 'power2.out',
		})

		gsap.from('.info-item', {
			opacity: 0,
			x: -30,
			duration: 0.6,
			stagger: 0.2,
			ease: 'power2.out',
			scrollTrigger: {
				trigger: '.contact-info',
				start: 'top 80%',
			},
		})
	})
</script>

<style scoped lang="scss">
	@use 'style';
</style>
