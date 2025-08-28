<template>
	<div>
		<div :id="props.refName" :style="{ height: props.height, width: props.width }" />
	</div>
</template>

<script setup>
	import * as echarts from 'echarts'
	import NoData from './NoData.vue'
	import { string } from 'clipboard'
	const props = defineProps({
		height: {
			type: String,
			default: '350px'
		},
		width: {
			type: String,
			default: '100%'
		},
		refName: {
			type: String,
			default: ''
		},
		dataInfo: {
			type: Object,
			default: () => {}
		}
	})
	const isShowNoData = ref(false)
	const chart = shallowRef(null)
	function init() {
		// if (props.dataInfo.data.length == 0) {
		// 	isShowNoData.value = true
		// 	return
		// }
		if (chart.value) {
			chart.value.dispose()
		}
		chart.value = echarts.init(document.getElementById(props.refName))
		chart.value.setOption({
			tooltip: {
				trigger: 'item',
				formatter: '{b} : {c}%'
			},
			// toolbox: {
			// 	feature: {
			// 		dataView: { readOnly: false },
			// 		restore: {},
			// 		saveAsImage: {}
			// 	}
			// },
			// legend: {
			// 	data: ['Show', 'Click', 'Visit', 'Inquiry', 'Order']
			// },
			series: [
				{
					type: 'funnel',
					left: '10%',
					top: 60,
					bottom: 60,
					width: '80%',
					min: 0,
					max: 100,
					minSize: '0%',
					maxSize: '50%',
					sort: 'descending',
					gap: 2,
					label: {
						show: true,
						position: 'inside'
					},
					labelLine: {
						length: 10,
						lineStyle: {
							width: 1,
							type: 'solid'
						}
					},
					itemStyle: {
						borderColor: '#fff',
						borderWidth: 1
					},
					emphasis: {
						label: {
							fontSize: 20
						}
					},
					data: props.dataInfo
				}
			]
		})
	}

	defineExpose({
		init
	})
	onMounted(() => {})
</script>

<style lang="scss" scoped></style>
