import * as echarts from 'echarts'

export const useChart = () => {
	let resizeHandler = [] // 存储所有 resize 事件监听器
	function initEcharts(id, options) {
		let dom = document.getElementById(id)
		if (!dom) {
			return
		}
		let echart = echarts.init(dom)
		echart.setOption(options, true)

		// 保存实例
		if (!resizeHandler.find((v) => v.id == id)) {
			resizeHandler.push({
				id,
				echart,
				handler: () => {
					echart.resize()
				}
			})
			window.addEventListener('resize', resizeHandler[resizeHandler.length - 1].handler)
		}
		return echart
	}
	onBeforeUnmount(() => {
		// 移除监听器
		if (resizeHandler.length) {
			resizeHandler.forEach((instance) => {
				if (instance.echart && instance.echart.dispose) {
					instance.echart.dispose() // 显式销毁实例
				}
				window.removeEventListener('resize', instance.handler)
			})
			resizeHandler = []
		}
	})
	return {
		initEcharts
	}
}
