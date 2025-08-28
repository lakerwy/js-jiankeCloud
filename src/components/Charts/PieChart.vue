<template>
	<div>
		<div class="selectStyle">
			<el-select size="small" v-model="infoType" value-key="" placeholder="" style="width: 180px" @change="init()">
				<el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value"> </el-option>
			</el-select>
		</div>
		<div id="main" :style="{ height: height, width: width }" />
	</div>
</template>

<script>
	import * as echarts from 'echarts'
	import { string } from 'clipboard'
	import tool from '@/utils/tool'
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
			MileagesDatas: {
				type: Array,
				default: []
			},
			TimesDatas: {
				type: Array,
				default: []
			}
		},
		data() {
			return {
				deptDictionary: tool.data.get('deptDictionary'),
				chart: null,
				infoType: 1,
				modeType: '',
				options: [
					{
						label: '按用车总里程',
						value: 1
					},
					{
						label: '按用车次数',
						value: 2
					}
				]
			}
		},
		mounted() {
			this.init()
		},
		methods: {
			init() {
				if (this.chart) {
					this.chart.dispose()
				}
				this.chart = echarts.init(document.getElementById('main'))

				this.chart.setOption({
					// title: {
					//   text: '饼图',
					//   subtext: 'Fake Data',
					//   left: 'center'
					// },
					tooltip: {
						trigger: 'item',
						formatter:
							this.infoType == 1
								? function (a) {
										let str = a.name + '—' + a.value + 'km'

										return str
									}
								: function (a) {
										let str = a.name + '—' + a.value + '次'
										return str
									}
					},
					legend: {
						orient: 'vertical',
						left: '56%'
					},
					backgroundColor: '',
					series: [
						{
							// name: 'Access From',
							type: 'pie',
							radius: '76%',
							center: ['30%', '48%'], //设置饼图左右位置
							data: this.infoType == 1 ? this.MileagesDatas : this.TimesDatas,
							emphasis: {
								itemStyle: {
									shadowBlur: 10,
									shadowOffsetX: 0,
									shadowColor: 'rgba(0, 0, 0, 0.5)'
								}
							},
							// itemStyle: {
							//   normal: {
							//     color: function (colors) {
							//       var colorList = [
							//         '#fc8251',
							//         '#5470c6',
							//         '#91cd77',
							//         '#ef6567',
							//         '#f9c956',
							//         '#75bedc'
							//       ]
							//       return colorList[colors.dataIndex]
							//     }
							//   }
							// },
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

<style lang="scss" scoped>
	.selectStyle {
		display: flex;
		// justify-content: flex-end;
		margin-left: 725px;
		margin-bottom: 10px;
	}
</style>
