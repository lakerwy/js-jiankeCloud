<template>
	<div :id="props.refName" :style="{ height: props.height, width: props.width }" />
</template>

<script setup>
	import * as echarts from 'echarts'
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
		levelsRef: {
			name1: '本科',
			name2: '硕士',
			name3: '博士',
			barWidth: '10%'
		},
		filterRef: {
			name1: '有效简历',
			name2: '初筛合格',
			barWidth: '15%'
		},
		passPersonRef: {
			name1: '通过面试',
			name2: '已接受Offer',
			barWidth: '30%'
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
				data: props.dataInfo.xAxis,
				axisLabel: {
					rotate: 40,
					fontSize: '14'
				}
			},
			grid: {
				//直角坐标系内绘图网格
				show: true, //是否显示直角坐标系网格。[ default: false ]
				// left: '20%', //grid 组件离容器左侧的距离。
				// right: '30px',
				bottom: '35%' //值越大X轴下方的高度越大
			},
			yAxis: {
				type: 'value'
			},
			legend: {
				show: true,
				data: [
					nameObj.value[props.refName]?.name1,
					nameObj.value[props.refName]?.name2,
					nameObj.value[props.refName]?.name3
				].filter((v) => v != undefined)
			},
			backgroundColor: '',
			dataZoom: [
				{
					type: 'slider',
					show: true,
					xAxisIndex: [0],
					start: 0,
					end: 49,
					textStyle: {
						color: '#ccd7d7'
					}
				}
			],

			series: [
				{
					name: nameObj.value[props.refName]?.name1 ?? '',
					data: props.dataInfo.firstData,
					label: {
						show: true,
						position: 'top'
					},
					barWidth: nameObj.value[props.refName]?.barWidth ?? '25%',
					type: 'bar'
				},
				props.dataInfo.secondData && props.dataInfo.secondData.length > 0
					? {
							data: props.dataInfo.secondData,
							name: nameObj.value[props.refName]?.name2 ?? '',
							label: {
								show: true,
								position: props.refName == 'filterRef' ? 'bottom' : 'top'
							},
							barWidth: nameObj.value[props.refName]?.barWidth ?? '25%',
							type: props.refName == 'filterRef' ? 'line' : 'bar'
						}
					: '',
				props.dataInfo.thirdData && props.dataInfo.thirdData.length > 0
					? {
							data: props.dataInfo.thirdData,
							name: nameObj.value[props.refName]?.name3 ?? '',
							label: {
								show: true,
								position: 'top'
							},
							barWidth: nameObj.value[props.refName]?.barWidth ?? '25%',
							type: 'bar'
						}
					: ''
			].filter((v) => v != undefined)
		})
	}

	defineExpose({
		init
	})
	onMounted(() => {
		// init()
	})
</script>

<style lang="scss" scoped></style>
