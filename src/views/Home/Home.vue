<template>
	<nav id="_nav">
		<div class="nav-col-1">
			<router-link to="/">
				<h2
					class="app-name"
					id="_app_name">
					{{ appName }}
				</h2>
			</router-link>
		</div>

		<div class="nav-col-2">
			<router-link
				to="/about"
				class="link">
				关于
			</router-link>
			<router-link
				to="/gallery"
				class="link">
				艺术画廊
			</router-link>
		</div>

		<div class="nav-col-3">
			<router-link
				to="/contact"
				class="link">
				<div
					class="ico"
					v-html="emailSvg"></div>
				<span>加入我们</span>
			</router-link>
		</div>
	</nav>

	<section class="menu">
		<div class="menu-intro">
			<h2 id="_menu_intro_title">
				{{ appName }}
			</h2>
		</div>

		<div class="menu-outro">
			<div
				class="lines"
				id="_lines">
				<div class="line line-1">
					<div class="line-col-1">
						<h2>Gather for games, bond as brothers.</h2>
					</div>
					<div class="line-col-2">
						<h2>Stay true to passion, stand side by side.</h2>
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
						<h1>
							{{ 1 + (index + 1) * 0.1 }}
						</h1>
					</div>
					<div class="line-col-3"></div>
				</div>

				<div class="line line-7">
					<div
						class="line-inner"
						id="_line_inner">
						<strong>欢迎来到BR.兄弟会</strong>
						<div
							class="ico"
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
	</section>

	<div class="hero">
		<div
			class="hero-inner"
			id="_hero">
			<span class="dec-number">1</span>
			<h2 class="hero-title">
				我们志同道合
				<br />
				皆因我们热爱游戏
			</h2>
			<div class="hero-bg">
				<img
					src="@/assets/Home/hero-bg.jpg"
					alt="hero" />
			</div>
			<div class="footer">
				<div class="col-1">BROTHERHOOD REUNION</div>
				<div class="col-2">GATHER TO PLAY AND ENJOY GAMES TOGETHER</div>
				<div class="col-3">INTRO</div>
			</div>
		</div>
	</div>

	<div
		class="midtro"
		id="_midtro">
		<h1 class="midtro-title">
			<span>我们做什么</span>
			<span>1.1</span>
		</h1>
		<div class="midtro-article">
			<div class="article-air"></div>
			<article>
				<p>
					我们汇聚各路游戏玩家与同好伙伴，助力大家发掘自身兴趣所长，尽情享受游戏带来的乐趣与快乐。
				</p>
				<p>
					我们相处方式轻松自在，相处直白爽快，秉持真诚相待、和睦共处的相处理念相聚同行。
				</p>
				<div class="news">
					<strong>最近活动</strong>
					<div
						class="new"
						v-for="(item, index) in news">
						{{ item }}
					</div>
				</div>
			</article>
		</div>

		<h1 class="midtro-title">
			<span>可能的经历</span>
			<span>1.2</span>
		</h1>
		<div class="midtro-card">
			<div class="midtro-article">
				<div class="article-air">
					<div class="img">
						<img
							src="@/assets/Home/draw.jpg"
							alt="⛰️" />
					</div>
				</div>
				<article>
					<p>
						你可能耗费大量时间磨合组队、反复拉扯配合，到头来不仅没能顺利开局，还白白耽误了不少游玩的乐趣。
					</p>
					<p>
						就算好不容易凑齐阵容开启对局，心里也总会犯嘀咕，担心队友实力不稳，没法安心并肩作战。
					</p>
					<p>
						我们见过太多队伍半路散伙，很多矛盾其实从一开始压根就没必要发生。
					</p>
					<router-link
						class="see"
						to="/about">
						<div
							class="ico"
							v-html="seeSvg"></div>
						<p>我们有何不同</p>
						<div class="arrow-right">→</div>
					</router-link>
				</article>
			</div>
			<div class="footer">
				<div class="col-1">BROTHERHOOD REUNION</div>
				<div class="col-2">GATHER TO PLAY AND ENJOY GAMES TOGETHER</div>
				<div class="col-3">1.2</div>
			</div>
		</div>

		<div class="midtro-grid">
			<h1 class="midtro-title">
				<span>为什么要跟我们玩</span>
				<span>1.3</span>
			</h1>
			<div class="grid-cards">
				<div
					class="grid-card"
					v-for="(item, index) in gridCards"
					:class="{
						active: item.isActive,
					}">
					<div class="img">
						<img
							:src="item.imgSrc"
							alt="" />
						<div class="grid-card-dec">
							<div
								class="ico"
								v-html="emptySvg"></div>
							<span>
								{{ index + 1 }}
							</span>
						</div>
					</div>
					<strong>
						{{ item.title }}
					</strong>
					<hgroup>
						<div
							class="grid-dec"
							v-for="(it, i) in item.descList">
							<div
								v-if="item.isActive"
								class="ico"
								v-html="smileSvg"></div>
							<div
								v-else
								class="ico"
								v-html="notSmileSvg"></div>
							<p>
								{{ it }}
							</p>
						</div>
					</hgroup>
				</div>
			</div>
		</div>

		<div
			class="skin-and-books"
			id="_skin_and_books">
			<section
				class="skin"
				id="_skin">
				<h1 class="midtro-title">
					<span>
						为每位成员打造
						<br />
						“定制皮肤”
					</span>
					<span>1.4</span>
				</h1>
				<div class="skin-cards">
					<div class="card card-1">
						<div class="card-inner">
							<img
								src="@/assets/Home/skins/skin-1.png"
								alt="" />
						</div>
					</div>
					<div class="card card-2">
						<div class="card-inner">
							<img
								src="@/assets/Home/skins/skin-2.png"
								alt="" />
						</div>
					</div>
					<div class="card card-3">
						<div class="card-inner">
							<img
								src="@/assets/Home/skins/skin-3.png"
								alt="" />
							<strong>Boos</strong>
							<div class="signature">
								<svg
									id="_signature"
									width="300"
									height="300"
									xmlns="http://www.w3.org/2000/svg">
									<g>
										<path
											d="m169.63926,35.9091c-1.39804,0 -4.05633,0.18585 -6.52422,1.8553c-3.10737,2.10203 -7.7472,4.65006 -13.04846,8.34884c-5.96068,4.15887 -12.60249,9.71582 -20.0387,15.77003c-7.94379,6.46745 -15.96574,13.33222 -23.30081,20.87209c-7.10955,7.30805 -13.33447,15.59654 -18.64065,24.58269c-5.91719,10.02092 -11.13814,21.62854 -16.31057,34.78682c-5.58514,14.2082 -10.34759,28.63239 -13.51447,44.06331c-2.83653,13.82128 -3.51611,26.44084 -3.26212,37.56976c0.23307,10.21204 4.13028,19.69885 12.58244,25.97417c10.19555,7.56971 24.12285,11.13997 40.0774,12.52325c16.71974,1.44961 34.98274,0.94857 53.12586,-0.46382c17.75223,-1.38197 36.29229,-3.91946 54.05788,-10.66796c17.72821,-6.73431 33.13876,-16.53423 45.2036,-28.29328c12.27886,-11.96765 20.8572,-26.39795 24.23283,-41.28035c2.99192,-13.19074 1.56007,-25.87198 -2.79609,-37.10595c-4.50233,-11.61098 -11.64623,-21.71157 -20.97075,-31.07622c-10.24817,-10.29225 -23.82379,-17.69607 -41.47545,-21.79974c-18.80402,-4.37157 -42.08135,-4.97255 -66.64033,-2.31911c-25.98583,2.8076 -50.79691,12.52916 -70.83448,26.9018c-20.13719,14.44409 -37.89656,33.74052 -51.72781,55.65891c-13.19477,20.90977 -18.64065,44.06331 -20.97073,65.86304l0,20.40827l0.46602,3.7106" />
									</g>
								</svg>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section
				class="books"
				id="_books">
				<div class="book">
					<div class="dec-number">
						<div class="dec-copy">1</div>
						<span>1</span>
						<span>2</span>
						<span>3</span>
						<span>4</span>
					</div>
					<div class="midtro-article">
						<div class="article-air">
							<div class="img-containers">
								<img
									src="@/assets/Home/books/book-1.jpg"
									alt="1" />
								<img
									src="@/assets/Home/books/book-2.jpg"
									alt="2" />
								<img
									src="@/assets/Home/books/book-3.jpg"
									alt="3" />
								<img
									src="@/assets/Home/books/book-4.jpg"
									alt="4" />
							</div>
						</div>

						<article>
							<h1
								class="books-title"
								id="_book_title">
								日常玩乐
								<br />
								皆是回忆
							</h1>
						</article>
					</div>

					<div class="footer">
						<div class="col-1">BROTHERHOOD REUNION</div>
						<div class="col-2">GATHER TO PLAY AND ENJOY GAMES TOGETHER</div>
						<div class="col-3">1.4</div>
					</div>
				</div>
			</section>
		</div>

		<section class="midtro-point">
			<h1 class="midtro-title">
				<span>
					我们喜欢有以下
					<br />
					特点的成员：
				</span>
				<span>1.5</span>
			</h1>
			<div class="point">
				<div class="point-air">
					<div class="point-img">
						<img
							src="/favicon.png"
							alt="point" />
					</div>
				</div>
				<div class="point-content">
					<p>
						<span>(A)</span>
						<span>成长潜力</span>
						<span>愿意提升，未来可期</span>
					</p>
					<p></p>
					<p></p>
					<p>
						<span>(B)</span>
						<span>独特优势</span>
						<span>口碑出众，技术独特，</span>
					</p>
					<p>
						<span></span>
						<span></span>
						<span>风格鲜明有辨识度</span>
					</p>
					<p></p>
					<p></p>
					<p>
						<span>(C)</span>
						<span>易融入、好配合</span>
						<span>无需高门槛，轻松上手</span>
					</p>
					<p></p>
					<p></p>
					<p>
						<span>(D)</span>
						<span>实力靠谱</span>
						<span>操作稳定，贡献突出</span>
					</p>
					<p></p>
					<p></p>
					<p>
						<span>(E)</span>
						<span>长期稳定</span>
						<span>活跃时长≥5年优先</span>
					</p>
					<p></p>
					<p></p>
					<p>
						<span>(F)</span>
						<span>人品优秀</span>
						<span>团队意识强，重情义守价值观</span>
					</p>
					<p></p>
					<p></p>
					<p>
						<span>(G)</span>
						<span>愿意学习技术</span>
						<span>愿意接受指导，提升游戏技术</span>
					</p>
					<p>
						<span></span>
						<span></span>
						<span>与团队共同进步</span>
					</p>
					<p></p>
					<p></p>
				</div>
			</div>
		</section>

		<section class="midtro-join">
			<h1 class="midtro-title">
				<span>怎么加入</span>
				<span>1.6</span>
			</h1>
			<div class="join">
				<div class="dec-number">END</div>
				<strong>
					若你犹豫是否加入 BR 兄弟会
					<br />
					不妨大胆提交申请
				</strong>
				<div class="join-btns">
					<div class="see">
						<div
							class="ico"
							v-html="emailSvg"></div>
						<p>发送邮件</p>
						<div class="arrow-right">→</div>
					</div>
					<div class="see">
						<div
							class="ico"
							v-html="phoneSvg"></div>
						<p>联系我们</p>
						<div class="arrow-right">→</div>
					</div>
				</div>
			</div>
			<div class="lines">
				<div class="line line-1"></div>
				<div class="line line-2"></div>
				<div class="line line-3"></div>
				<div class="line line-4"></div>
				<div class="line line-5">
					<span>Gather for games, bond as brothers.</span>
					<span>Stay true to passion, stand side by side.</span>
					<span>&copy;2026</span>
				</div>
				<div class="line line-6"></div>
			</div>
		</section>
	</div>

	<div class="outro">
		<n-marquee>
			<h1>{{ appName }} - Team&nbsp;&nbsp;&nbsp;&nbsp;</h1>
		</n-marquee>

		<Footer />
	</div>
</template>

<script setup>
	import { NMarquee } from 'naive-ui'
	import phoneSvg from '@/assets/Home/phone.svg?raw'
	import emptySvg from '@/assets/Home/empty.svg?raw'
	import smileSvg from '@/assets/Home/smile.svg?raw'
	import notSmileSvg from '@/assets/Home/not-smile.svg?raw'
	import seeSvg from '@/assets/Home/see.svg?raw'
	import emailSvg from '@/assets/Home/email.svg?raw'
	import arrowSvg from '@/assets/Home/arrow-down.svg?raw'
	import Footer from '@/components/Footer/Footer.vue'
	import init from './script.js'
	import { onMounted, onUnmounted, ref } from 'vue'

	const appName = import.meta.env.VITE_NAME
	const initObj = ref(null)

	const news = ['下北泽2.0', '篝火晚会', '···']

	const cardImages = Object.values(
		import.meta.glob('/src/assets/Home/cards/*.{png,jpg}', {
			eager: true,
			import: 'default',
		})
	).map((item) => item)

	const gridCards = [
		{
			imgSrc: cardImages[0],
			title: '普通路人组队',
			descList: [
				'兴趣不合难以长久',
				'打法风格互相冲突',
				'频繁更换队友磨合',
				'队内矛盾问题频发',
				'游玩体验大打折扣',
			],
			isActive: false,
		},
		{
			imgSrc: cardImages[2],
			title: '临时娱乐车队',
			descList: [
				'组队松散耗时漫长',
				'上线时间难以统一',
				'没有固定相处规则',
				'随意打乱游玩节奏',
				'热度褪去就地散伙',
			],
			isActive: false,
		},
		{
			imgSrc: cardImages[1],
			title: 'BR.兄弟会',
			descList: [
				'快速集结志同道合好友',
				'相处轻松自在无束缚',
				'来去自由随心游玩',
				'保留各自玩法与习惯',
				'长久相伴共享游戏乐趣',
			],
			isActive: true,
		},
	]

	onMounted(() => {
		initObj.value = init()
	})

	onUnmounted(() => {
		initObj.value.destroy()
	})
</script>

<style scoped lang="scss">
	@use 'style';
</style>
