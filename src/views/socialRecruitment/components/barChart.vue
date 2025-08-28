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
		zzt_dept: {
			name1: '招聘达成率 ',
			name2: '年度需求 ',
			name3: '年度招聘到岗',
			barWidth: '10%'
		},
		zzt_refuse: {
			name1: '原因',
			name2: '人数',
			barWidth: '25%'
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
			grid: {
				//直角坐标系内绘图网格
				show: true, //是否显示直角坐标系网格。[ default: false ]
				// left: '20%', //grid 组件离容器左侧的距离。
				// right: '30px',
				bottom: '35%' //值越大X轴下方的高度越大
			},
			yAxis: [
				{
					type: 'value',
					axisLabel: {
						formatter: function (a) {
							let str
							if (props.refName == 'zzt_refuse' || props.refName == 'zzt_dept') {
								str = a
							} else {
								str = Number(a) + '%'
							}
							return str
						}
					}
				}
			],
			legend: {
				show: true,
				data: [
					nameObj.value[props.refName]?.name1,
					nameObj.value[props.refName]?.name2,
					nameObj.value[props.refName]?.name3
				].filter((v) => v != undefined)
			},
			backgroundColor: '',
			series: [
				{
					name: nameObj.value[props.refName]?.name1 ?? '',
					data: props.dataInfo.yaxis,
					label: {
						show: true,
						position: 'top',
						formatter: function (a) {
							let str
							if (props.refName == 'zzt_refuse') {
								str = Number(a.value) * 100 + '%'
							} else {
								str = Number(a.value) + '%'
							}
							return str
						}
					},
					barWidth: nameObj.value[props.refName]?.barWidth ?? '25%',
					type: props.refName == 'zzt_dept' ? 'line' : 'bar'
				},
				props.dataInfo.zaxis && props.dataInfo.zaxis.length > 0
					? {
							data: props.dataInfo.zaxis,
							name: nameObj.value[props.refName]?.name2 ?? '',
							label: {
								show: true,
								position: props.refName == 'zzt_refuse' ? 'bottom' : 'top',
								formatter: function (a) {
									let str
									if (props.refName == 'zzt_refuse' || props.refName == 'zzt_dept') {
										str = a.value
									} else {
										str = Number(a.value) + '%'
									}
									return str
								}
							},
							barWidth: nameObj.value[props.refName]?.barWidth ?? '25%',
							type: props.refName == 'zzt_refuse' ? 'line' : 'bar'
						}
					: '',
				props.dataInfo.taxis && props.dataInfo.taxis.length > 0
					? {
							data: props.dataInfo.taxis,
							name: nameObj.value[props.refName]?.name3 ?? '',
							label: {
								show: true,
								position: 'top',
								formatter: function (a) {
									let str
									if (props.refName == 'zzt_refuse' || props.refName == 'zzt_dept') {
										str = a.value
									} else {
										str = Number(a.value) + '%'
									}
									return str
								}
							},
							barWidth: nameObj.value[props.refName]?.barWidth ?? '25%',
							type: props.refName == 'zzt_dept' ? 'bar' : 'line'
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
