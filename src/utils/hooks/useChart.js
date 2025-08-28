import * as echarts from 'echarts'

export const useChart = () => {
	let resizeHandler = []
	function initEcharts(id, options) {
		let dom = document.getElementById(id)
		if (!dom) {
			return
		}
		let echart = echarts.init(dom)
		echart.setOption(options, true)
		// 确保只绑定一次监听器
		resizeHandler.push(() => {
			echart.resize()
		})
		window.addEventListener('resize', resizeHandler[resizeHandler.length - 1])
		return echart
	}
	onBeforeUnmount(() => {
		// 移除监听器
		if (resizeHandler.length) {
			resizeHandler.forEach((handler) => {
				window.removeEventListener('resize', handler)
			})
			resizeHandler = []
		}
	})
	return {
		initEcharts
	}
}
