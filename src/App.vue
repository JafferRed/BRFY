<script setup>
	import Layout from './views/Layout.vue'
	import { NMessageProvider, NDialogProvider, NConfigProvider } from 'naive-ui'

	const themeOverrides = {
		common: {
			primaryColor: '#c6b7a6',
			primaryColorHover: '#d4c8b8',
			primaryColorPressed: '#b5a797',
			primaryColorSuppl: '#c6b7a6',
			infoColor: '#c6b7a6',
			successColor: '#757d70',
			warningColor: '#c0c0c0',
			errorColor: '#c6b7a6',
			textColorBase: '#1c1c1c',
			textColor1: '#1c1c1c',
			textColor2: '#1c1c1c',
			textColor3: '#1c1c1c80',
			placeholderColor: '#1c1c1c40',
			placeholderColorDisabled: '#1c1c1c20',
			borderColor: '#1c1c1c30',
			border: '1px solid #1c1c1c30',
			dividerColor: '#1c1c1c20',
			inputColor: 'transparent',
			actionColor: '#eeeae3',
			cardColor: '#eeeae3',
			modalColor: '#eeeae3',
			bodyColor: '#eeeae3',
			popoverColor: '#eeeae3',
			tableColor: '#eeeae3',
			customColor: '#c6b7a6',
			baseColor: '#1c1c1c',
			fontFamily: "'Source Sans 3', 'Source Han Sans', sans-serif",
			borderRadius: '0px',
			borderRadiusSmall: '0px',
		},
		Button: {
			borderRadiusMedium: '0px',
			borderRadiusSmall: '0px',
			borderRadiusLarge: '0px',
		},
		Input: {
			borderRadius: '0px',
		},
		Form: {
			labelHeight: '40px',
			labelFontSize: '14px',
		},
		Message: {
			borderRadius: '0px',
		},
	}
</script>

<template>
	<NConfigProvider :theme-overrides="themeOverrides">
		<NMessageProvider>
			<NDialogProvider>
				<Layout></Layout>
			</NDialogProvider>
		</NMessageProvider>
	</NConfigProvider>
</template>
