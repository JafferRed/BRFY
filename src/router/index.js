import { createRouter, createWebHistory } from 'vue-router'
// 自动生成路由
const lv1Vues = import.meta.glob('@/views/*/index.vue')
const routes = [
	{
		path: '/',
		name: 'Home',
		component: () => import('@/views/Home/Home.vue'),
	},
	{
		path: '/:pathMatch(.*)*',
		name: '404',
		component: () => import('@/views/404/404.vue'),
	},
]

for (const vue in lv1Vues) {
	const path = vue.replace('/index.vue', '').replace('/src/views', '')
	const name = path.split('/').join('_')

	const item = {
		path,
		name,
		component: lv1Vues[vue],
	}

	routes.push(item)
}

const router = createRouter({
	history: createWebHistory(),
	routes,
})

export default router
