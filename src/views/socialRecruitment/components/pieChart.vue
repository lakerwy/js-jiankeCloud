<template>
	<div>
		<div v-if="!isShowNoData" :id="props.refName" :style="{ height: props.height, width: props.width }" />
		<no-data v-else></no-data>
	</div>
</template>

<script setup>
	// import echarts from 'echarts'
	import { ref, shallowRef, onMounted } from 'vue'
	import * as echarts from 'echarts'
	import NoData from './NoData.vue'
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
		if (props.dataInfo.length == 0) {
			isShowNoData.value = true
			return
		}
		if (chart.value) {
			chart.value.dispose()
		}
		chart.value = echarts.init(document.getElementById(props.refName))
		chart.value.setOption({
			// title: {
			//   text: 'Referer of a Website',
			//   subtext: 'Fake Data',
			//   left: 'center'
			// },
			tooltip: {
				trigger: 'item',
				// formatter: '{a}份',
				formatter: function (a) {
					let str = a.name + ':' + Number(a.value).toFixed(2) * 100 + '%'
					return str
				}
			},
			legend: {
				orient: 'vertical',
				left: '80%',
				top: '0%'
			},
			backgroundColor: '',
			series: [
				{
					// name: 'Access From',
					type: 'pie',
					radius: '78%',
					data: props.dataInfo,

					itemStyle: {
						label: {
							show: true
							// position: 'inner', //将百分比显示在饼图内部

							// fontWeight: 'bold'
						}
						// color: function (colors) {
						//   var colorList = [
						//     '#fc8251',
						//     '#5470c6',
						//     '#91cd77',
						//     '#ef6567',
						//     '#f9c956',
						//     '#75bedc'
						//   ]
						//   return colorList[colors.dataIndex]
						// }
					},
					emphasis: {
						itemStyle: {
							shadowBlur: 10,
							shadowOffsetX: 0,
							shadowColor: 'rgba(0, 0, 0, 0.5)'
						}
					}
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
