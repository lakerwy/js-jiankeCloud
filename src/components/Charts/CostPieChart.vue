<template>
	<div :id="idName" :style="{ height: height, width: width }" />
</template>

<script>
	import * as echarts from 'echarts'
	import { string } from 'clipboard'
	export default {
		props: {
			width: {
				type: string,
				default: '100%'
			},
			height: {
				type: string,
				default: '270px'
			},
			idName: {
				type: string,
				default: 'id'
			},
			dataInfo: {
				type: Array,
				default: []
			}
		},
		data() {
			return {
				chart: null
			}
		},
		mounted() {
			this.init()
		},
		methods: {
			init() {
				if (
					//判断是否存在echarts实例化对象,如果存在则销毁
					this.chart != null &&
					this.chart != '' &&
					this.chart != undefined
				) {
					this.chart.dispose()
				}
				this.chart = echarts.init(document.getElementById(`${this.idName}`))
				this.chart.setOption({
					title: {
						text: this.idName == 'Car' ? '按车牌号码' : '按费用类别',
						x: 'center',
						y: 'bottom'
						// top: '120%'
					},
					tooltip: {
						trigger: 'item',
						formatter: function (a) {
							let str = a.name + '—' + a.value + '元'
							return str
						}
					},
					legend: {
						orient: 'vertical',
						left: '80%',
						top: '0%'
					},

					series: [
						{
							// name: 'Access From',
							type: 'pie',
							radius: '75%',
							// center: ['30%', '60%'], //设置饼图左右位置
							data: this.dataInfo,
							emphasis: {
								itemStyle: {
									shadowBlur: 10,
									shadowOffsetX: 0,
									shadowColor: 'rgba(0, 0, 0, 0.5)'
								}
							},
							itemStyle: {
								color: function (colors) {
									var colorList = ['#fc8251', '#5470c6', '#91cd77', '#ef6567', '#f9c956', '#75bedc']
									return colorList[colors.dataIndex]
								}
							},
							labelLine: {
								// position: 'inner',
								show: true
							},
							label: {
								// position: 'inner',
								show: true
							}
						}
					]
				})
			}
		}
	}
</script>

<style lang="scss" scoped></style>
