import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { SplitText } from 'gsap/SplitText'

export default () => {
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

		const linkContainers = _menu_nav.querySelectorAll('.link')
		const lineContianers = _lines.querySelectorAll('.line')
		const h1Containers = _lines.querySelectorAll('h1')
		const h2LineContainers = _lines.querySelectorAll('.line h2')

		splitTextElements(
			[_menu_intro_title, h2LineContainers, _line_load],
			'chars'
		)

		const menuIntroTitleChars = _menu_intro_title.querySelectorAll('.char span')
		const h2LineChars = _lines.querySelectorAll('h2 .char span')
		const h3LineLoadChars = _lines.querySelectorAll('h3 .char span')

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
				'<+0.5'
			)

		const y = window.innerHeight * -0.34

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
		// .to(
		// 	_solt,
		// 	{
		// 		y,
		// 		duration: 0.8,
		// 		ease,
		// 	},
		// 	'<+.1'
		// )

		tlOnly.call(() => {
			window.lenis.start()
		})
	})

	const destroy = () => {
		ctx.revert()
	}

	return {
		destroy,
	}
}
