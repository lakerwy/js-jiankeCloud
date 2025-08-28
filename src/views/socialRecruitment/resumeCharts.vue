<template>
	<div class="app-container style-fmt">
		<el-row :gutter="20">
			<el-form :model="form" label-width="80px" inline style="margin-left: 35px">
				<el-form-item size="">
					<el-date-picker
						:clearable="false"
						v-model="timeRange"
						type="daterange"
						range-separator="-"
						start-placeholder="开始日期"
						end-placeholder="结束日期"
					>
					</el-date-picker>
				</el-form-item>
				<el-form-item size="">
					<el-button type="primary" @click="query">查询</el-button>
					<el-button @click="reset">重置</el-button>
				</el-form-item>
			</el-form>

			<!--  左侧图表区域 -->
			<el-col :span="20">
				<div class="area-L">
					<el-card style="margin-bottom: 25px" :ref="setItemRef">
						<h2>数据统计</h2>
						<div class="totalItems" flex="">
							<el-table :data="totalList" border rowKey="id">
								<template v-for="(value, key) in totalColumn">
									<el-table-column :label="value" :prop="key"></el-table-column>
								</template>
							</el-table>
						</div>
					</el-card>
					<div v-for="(item, index) in components" :key="index">
						<el-card :ref="setItemRef" style="margin-bottom: 25px">
							<h2>{{ item.name }}</h2>
							<component
								:is="item.component"
								:height="item.height"
								:width="item.width"
								:dataInfo="item.dataInfo"
								:refName="item.ref"
								:ref="setItemChartRef"
							></component>
						</el-card>
					</div>
				</div>
			</el-col>
			<!--  右侧导航区域 -->
			<el-col :span="4">
				<div class="catalogue">
					<div v-for="(moduleItem, moduleIndex) in rusumeTitleList" :key="moduleIndex" class="tree-item">
						<div
							class="tree-title"
							:class="activeIndex === moduleIndex ? 'active-title' : ''"
							@click="toModule(moduleIndex)"
						>
							<div :class="activeIndex === moduleIndex ? 'active-icon' : ''" />
							{{ moduleItem.name }}
						</div>
					</div>
				</div>
			</el-col>
		</el-row>
	</div>
</template>

<script setup>
	import { rusumeTitleList } from '../../utils/hrConstants'
	import barChart from './components/barChart.vue'
	import pieChart from './components/pieChart.vue'
	import lineChart from './components/lineChart.vue'
	import funnelChart from './components/funnelChart.vue'
	import { GetDictByType } from '@/api/jianli'
	import resumeApi from '@/api/info/resumeApi'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import _ from 'lodash'
	import { globalStore } from '@/store'
	//	数据统计部分
	const totalColumn = ref({
		resumeResource: '简历来源',
		touDiNum: '简历投递量',
		youXiaoNum: '有效简历量',
		faceNum: '视频/面试人数',
		firstPassNum: '初试通过数',
		facePassNum: '面试通过人数',
		tryNum: '试用人数'
	})
	// 部门字典
	const deptDictionary = ref({})
	const store = globalStore()
	deptDictionary.value = store.deptDictionary
	// echarts mode
	const form = reactive({})
	const timeRange = ref([moment().format('YYYY'), moment().add(1, 'days').format('YYYY-MM-DD')])
	const offerRefuseObj = ref({})
	const activeIndex = ref(0)
	const components = ref([
		{
			name: '招聘转化率-漏斗图',
			ref: 'ld_ZHL',
			dataInfo: {},
			chartRef: 'ld_ZHL',
			component: shallowRef(funnelChart)
		},
		{
			name: '渠道投递占比分析-饼状图',
			ref: 'bt_Channel',
			dataInfo: {},
			chartRef: 'classificationRef',
			component: shallowRef(pieChart)
		},
		{
			name: '各渠道有效简历占比分析-柱状图',
			ref: 'zzt_YX',
			dataInfo: {},
			chartRef: 'levelsRef',
			component: shallowRef(barChart)
		},
		{
			name: '各渠道面试人数占比分析-饼状图',
			ref: 'bt_face',
			dataInfo: {},
			chartRef: 'filterRef',
			component: shallowRef(pieChart)
		},
		{
			name: '各渠道试用人数占比分析-柱状图',
			ref: 'zzt_try',
			dataInfo: {},
			chartRef: 'passingRef',
			component: shallowRef(barChart)
		},
		{
			name: '招聘未达成原因分析-柱状图',
			ref: 'zzt_refuse',
			dataInfo: {},
			chartRef: 'refuseRef',
			component: shallowRef(barChart)
		},
		{
			name: '社会招聘完成情况-折柱混合图',
			ref: 'zzt_dept',
			dataInfo: {},
			chartRef: 'passPersonRef',
			component: shallowRef(barChart)
		},
		{
			name: '入职人渠道来源-折线图',
			ref: 'zzt_resource',
			dataInfo: {},
			chartRef: 'refuseResonRef',
			component: shallowRef(lineChart)
		}
	])
	const timeFmt = (time) => {
		if (time) {
			return moment(time).format('YYYY-MM-DD')
		} else {
			return undefined
		}
	}
	async function getAllDicts() {
		const ret = await GetDictByType({ type: 3 })
		if (ret.code !== 200) {
			Swall('error', '请求失败')
			return
		}
		offerRefuseObj.value = _.keyBy(ret.data, 'id')
	}
	const totalList = ref([])
	const getChartData = async () => {
		const ret = await resumeApi.channelTotal({
			startDate: timeFmt(timeRange.value[0]),
			endDate: timeFmt(timeRange.value[1])
		})
		if (ret.code !== 200) {
			Swall('error', '请求失败')
			return
		}
		let chartInfo = ret.data
		totalList.value = ret.data.channelNumVoList
		Object.keys(chartInfo).forEach((key) => {
			if (key == 'zzt_YX' || key == 'zzt_try') {
				chartInfo[key].yaxis = chartInfo[key].yaxis?.map((v) => {
					v = Number(v).toFixed(2) * 100
					return v
				})
				chartInfo[key].zaxis = chartInfo[key].zaxis?.map((v) => {
					v = Number(v).toFixed(2) * 100
					return v
				})
				chartInfo[key].taxis = chartInfo[key].taxis?.map((v) => {
					v = Number(v).toFixed(2) * 100
					return v
				})
			}
		})

		chartInfo.ld_ZHL = chartInfo.ld_ZHL.map((v) => {
			v.value = Number(v.value).toFixed(2) * 100
			return v
		})
		chartInfo.zzt_dept.yaxis = chartInfo.zzt_dept.yaxis?.map((v) => {
			v = Number(v).toFixed(2) * 100
			return v
		})
		chartInfo.zzt_refuse.yaxis = chartInfo.zzt_refuse.yaxis?.map((v) => {
			v = Number(v).toFixed(2)
			return v
		})
		components.value.map((v) => {
			v.dataInfo = chartInfo[v.ref]
		})
	}

	// 锚点功能------------------------------------------------------开始
	function toModule(tag) {
		activeIndex.value = Number(tag)
		itemRefs.value[tag].$el.scrollIntoView()
	}
	// 锚点功能------------------------------------------------------结束
	const query = async () => {
		nextTick(async () => {
			await getChartData()
			itemChartRefs.value.forEach((item) => {
				item.init()
			})
		})
	}
	// 动态插入ref
	const itemRefs = ref([])
	const itemChartRefs = ref([])
	const setItemRef = (el) => {
		el && itemRefs.value.push(el)
	}
	const setItemChartRef = (el) => {
		el && itemChartRefs.value.push(el)
	}
	function reset() {
		timeRange.value = [moment().format('YYYY'), moment().add(1, 'days').format('YYYY-MM-DD')]
		query()
	}
	const listenScroll = () => {
		for (let index = 0; index < rusumeTitleList.length; index++) {
			const el = itemRefs.value[index].$el
			if (el) {
				const rect = el.getBoundingClientRect()
				if (rect.top > -5 && rect.top < (window.innerHeight || document.documentElement.clientHeight)) {
					activeIndex.value = index
					break
				}
			}
		}
	}

	onMounted(async () => {
		await getAllDicts()
		await query()
		window.addEventListener('scroll', listenScroll, true)
	})
	onUnmounted(() => {
		window.removeEventListener('scroll', listenScroll)
	})
</script>

<style lang="scss" scoped>
	.area-L {
	}
	.module {
		cursor: pointer;
	}
	.catalogue {
		position: fixed;
		margin-top: 30px;
		border-left: 1px solid #e7e8ec;
		padding-left: 21px;
		.tree-item {
			color: rgba(17, 17, 17, 1);
			font-size: 14px;
			font-weight: 500;
			font-family: 'PingFang SC';
			text-align: left;
			line-height: 14px;
			margin-bottom: 20px;
		}
		.tree-item:last-child {
			margin-bottom: 0px;
		}
		.tree-title {
			display: flex;
			cursor: pointer;
		}

		.active-title {
			color: rgba(57, 112, 240, 1);
		}
		.active-icon {
			width: 4px;
			height: 14px;
			border-radius: 2px;
			opacity: 1;
			border: 0 solid rgba(151, 151, 151, 1);
			background: rgba(56, 112, 240, 1);
			position: relative;
			left: -12px;
		}
		.sub_box {
			padding-top: 10px;
			.sub_title {
				padding-left: 16px;
				padding-top: 10px;
				padding-bottom: 10px;
				color: rgba(78, 89, 105, 1);
				font-size: 14px;
				font-weight: 400;
				font-family: 'PingFang SC';
				text-align: left;
				line-height: 14px;
				display: flex;
			}
			.active-title {
				color: rgba(57, 112, 240, 1);
			}
		}
	}
</style>
