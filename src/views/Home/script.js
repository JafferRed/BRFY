import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default () => {
	let destroy = null

	const ctx = gsap.context(() => {
		const ease = 'hop'
		CustomEase.create('hop', '.8, 0, .3, 1')

		const splitTextElements = (elements, type = 'words.chars') => {
			elements.forEach((el) => {
				const splitText = new SplitText(el, {
					type,
					wordsClass: 'word',
					charsClass: 'char',
				})

				if (type.includes('chars')) {
					splitText.chars.forEach((char, index) => {
						const originalText = char.textContent
						char.innerHTML = `<span>${originalText}</span>`
					})
				}
			})
		}

		const linkContainers = _nav.querySelectorAll('.link')
		const lineContianers = _lines.querySelectorAll('.line')
		const h1Containers = _lines.querySelectorAll('h1')
		const h2LineContainers = _lines.querySelectorAll('.line h2')

		splitTextElements(
			[_menu_intro_title, h2LineContainers, _line_load, _app_name],
			'chars'
		)

		const appNameChars = _app_name.querySelectorAll('.char span')
		const menuIntroTitleChars = _menu_intro_title.querySelectorAll('.char span')
		const h2LineChars = _lines.querySelectorAll('h2 .char span')
		const h3LineLoadChars = _lines.querySelectorAll('h3 .char span')

		let isMove = false

		_app_name.addEventListener('mousemove', () => {
			if (isMove) return
			isMove = true
			gsap.to(appNameChars, {
				x: (i) => i * 8,
				duration: 0.8,
				ease,
				onComplete: () => {
					gsap.to(appNameChars, {
						x: 0,
						stagger: 0.05,
						duration: 0.8,
						ease,
						onComplete: () => {
							isMove = false
						},
					})
				},
			})
		})

		const tlOnly = gsap.timeline()
		tlOnly
			.to(
				lineContianers,
				{
					clipPath: 'polygon(0% 0%, 0% 100%, 100% 100%, 100% 0%)',
					ease,
					duration: 1,
					stagger: 0.1,
				},
				''
			)
			.to(
				_app_name,
				{
					opacity: 1,
					ease,
				},
				'<'
			)
			.to(
				h2LineChars,
				{
					y: 0,
					duration: 1,
					stagger: 0.01,
					ease,
				},
				'<'
			)
			.to(
				h1Containers,
				{
					y: 0,
					duration: 1,
					stagger: 0.1,
					ease,
				},
				'<+0.4'
			)
			.to(
				h3LineLoadChars,
				{
					y: 0,
					duration: 0.8,
					stagger: 0.04,
					ease,
				},
				'<'
			)

		const y = window.innerHeight * -0.43

		tlOnly
			.to(
				menuIntroTitleChars,
				{
					y: 0,
					duration: 0.4,
					stagger: 0.04,
					ease,
				},
				'>+0.2'
			)
			.to(
				h3LineLoadChars,
				{
					yPercent: -100,
					duration: 0.8,
					stagger: 0.02,
					ease,
				},
				'<'
			)
			.to(
				lineContianers,
				{
					yPercent: (i) => -(i * 100) + i * 26,
					duration: 0.8,
					stagger: 0.05,
					ease: 'hop',
				},
				'<'
			)
			.to(
				h1Containers,
				{
					yPercent: -100,
					duration: 0.8,
					stagger: 0.02,
					ease,
				},
				'<'
			)
			.to(
				_line_inner,
				{
					scaleY: 1,
					duration: 0.6,
					ease,
				},
				'<+.6'
			)
			.to(
				linkContainers,
				{
					opacity: 1,
					duration: 1,
					ease,
				},
				'<'
			)
			.to(
				_hero,
				{
					y,
					duration: 0.8,
					ease,
				},
				'<+.1'
			)

		const config = {
			intro: 0.35,
			midtro: 0.45,
			outro: 0.6,
			end: 0.95,
		}

		// skin要的材料
		const skinCards = _skin.querySelectorAll('.skin-cards .card')
		const skinCardMap = new Map()

		skinCards.forEach((el, i) => {
			const w = (3 - i) / 3

			skinCardMap.set(i, {
				i,
				el,
				w,
				maxProgress: 1 - w + 1 / 3,
			})
		})

		let skinWidth = _skin.getBoundingClientRect().width
		let skinGap = window.innerWidth * 0.025

		const signaturePath = _signature.querySelector('path')
		const pathLength = signaturePath.getTotalLength()

		gsap.set(signaturePath, {
			strokeDasharray: pathLength,
			strokeDashoffset: pathLength,
		})
		// books要的材料
		const decNumberContainers = _books.querySelectorAll('.dec-number span')
		const imgContainers = _books.querySelectorAll('.img-containers img')
		const booksMap = new Map()
		const booksNumber = 4

		decNumberContainers.forEach((el, i) => {
			const y = i * 100
			const count = (i + 1) / booksNumber

			booksMap.set(i, {
				i,
				el,
				el1: imgContainers[i],
				y,
				count,
				isActive: false,
			})

			gsap.set(el, {
				yPercent: y,
			})

			gsap.set(imgContainers[i], {
				zIndex: 3 - i,
			})
		})

		const setSkinY = gsap.quickSetter([_skin, _books], 'y', 'px')
		let isTextShow = false

		ScrollTrigger.create({
			trigger: _skin_and_books,
			start: 'top top',
			end: `=+${window.innerHeight * 8}`,
			pin: true,
			onUpdate: (self) => {
				const progress = self.progress

				// 变形卡片动画
				const newProgress = gsap.utils.mapRange(
					0,
					config.midtro,
					0,
					1,
					progress
				)

				const gapProgress = gsap.utils.clamp(
					0,
					1,
					gsap.utils.mapRange(0, 0.1, 0, 1, progress)
				)

				const gap = gsap.utils.interpolate(0, skinGap, gapProgress)

				skinCardMap.forEach((item) => {
					const itemProgress = gsap.utils.clamp(
						0,
						1,
						gsap.utils.mapRange(
							item.maxProgress - 1 / 3,
							item.maxProgress,
							0,
							1,
							newProgress
						)
					)

					const widthRate = gsap.utils.interpolate(
						item.w,
						0.333333333,
						itemProgress
					)

					const width = widthRate * (skinWidth - gap * 2)

					gsap.set(item.el, {
						width,
					})
				})

				// 线条动画
				const strokeProgress = gsap.utils.clamp(
					0,
					1,
					gsap.utils.mapRange(config.intro, config.midtro, 0, 1, progress)
				)

				const strokeOffset = gsap.utils.interpolate(
					pathLength,
					0,
					strokeProgress
				)

				gsap.set(signaturePath, {
					strokeDashoffset: strokeOffset,
				})

				// 移动动画
				const yProgress = gsap.utils.clamp(
					0,
					1,
					gsap.utils.mapRange(config.midtro, config.outro, 0, 1, progress)
				)

				const y = -gsap.utils.interpolate(
					0,
					window.innerHeight * 0.85,
					yProgress
				)

				setSkinY(y)

				// 翻页动画
				const booksProgress = gsap.utils.clamp(
					0,
					1,
					gsap.utils.mapRange(config.outro, config.end, 0, 1, progress)
				)

				booksMap.forEach((item) => {
					const was = booksProgress > item.count

					if (was && !item.isActive) {
						item.isActive = true

						booksMap.forEach((it) => {
							const yPercent = it.y - 100

							gsap.to(it.el, {
								yPercent,
								ease,
							})

							it.y = yPercent
						})

						gsap.to(item.el1, {
							yPercent: 100,
							ease,
						})
					}

					if (!was && item.isActive) {
						item.isActive = false

						booksMap.forEach((it) => {
							const yPercent = it.y + 100

							gsap.to(it.el, {
								yPercent,
								ease,
							})

							it.y = yPercent
						})

						gsap.to(item.el1, {
							yPercent: 0,
							ease,
						})
					}
				})

				if (progress > config.outro && !isTextShow) {
					isTextShow = true
					gsap.to(_book_title, {
						opacity: 1,
						y: 0,
						scale: 1.4,
					})
				}

				if (progress <= config.outro && isTextShow) {
					isTextShow = false
					gsap.to(_book_title, {
						opacity: 0,
						y: 40,
						scale: 1.4,
					})
				}
			},
		})

		tlOnly.call(() => {
			ScrollTrigger.refresh()
		})

		destroy = () => {
			ctx.revert()
		}
	})

	return {
		destroy,
	}
}
