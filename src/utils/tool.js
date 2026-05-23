/**
 * 节流函数
 * @param func - 函数
 * @param limit - 节流时间（毫秒）
 */
export const throttle = (func, limit = 200) => {
	let lastCall = 0
	return function (...args) {
		const now = Date.now()
		if (now - lastCall >= limit) {
			lastCall = now
			func.apply(this, args)
		}
	}
}
