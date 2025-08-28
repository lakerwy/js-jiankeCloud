<template>
	<div :id="props.refName" :style="{ height: props.height, width: props.width }" />
</template>

<script setup>
	import { onMounted } from 'vue'
	import * as echarts from 'echarts'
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
	const nameObj = ref({
		passingRef: {
			name1: '到面率',
			name2: '通过率'
		}
	})
	const chart = shallowRef(null)
	const init = () => {
		if (chart.value) {
			chart.value.dispose()
		}
		chart.value = echarts.init(document.getElementById(props.refName))

		chart.value.setOption({
			xAxis: {
				type: 'category',
				data: props.dataInfo.xaxis,
				axisLabel: {
					rotate: 40,
					fontSize: '14'
				}
			},
			yAxis: {
				type: 'value',
				axisLabel: {
					formatter: function (val) {
						return val
					}
				}
			},
			backgroundColor: '',
			grid: {
				//直角坐标系内绘图网格
				show: true, //是否显示直角坐标系网格。[ default: false ]
				// left: '20%', //grid 组件离容器左侧的距离。
				// right: '30px',
				bottom: '35%' //值越大X轴下方的高度越大
			},
			legend: {
				show: true,
				data: [nameObj.value[props.refName]?.name1, nameObj.value[props.refName]?.name2].filter(
					(item) => item != undefined
				)
			},
			series: [
				{
					name: props.refName == 'refuseRef' ? '' : '到面率',
					label: {
						show: true,
						position: 'top',
						formatter: function (val) {
							return Number(val.value)
						}
					},
					data: props.dataInfo.yaxis,
					type: 'line'
				},
				{
					name: props.refName == 'refuseRef' ? '' : '通过率',
					label: {
						show: true,
						position: 'top',
						formatter: function (val) {
							return Number(val.value)
						}
					},
					data: props.dataInfo.zaxis,
					type: 'line'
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
