<template>
	<div class="app-container style-fmt">
		<el-row>
			<el-form :model="form" label-width="80px" inline>
				<el-form-item size="">
					<el-date-picker
						v-model="timeRange"
						type="daterange"
						value-format="YYYY-MM-DD"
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
					<div v-for="(item, index) in components" :key="index">
						<el-card :ref="setItemRef" style="margin-bottom: 25px">
							<h2>{{ item.name }}</h2>
							<component
								:is="item.component"
								:height="item.height"
								:width="item.width"
								:dataInfo="item.dataInfo"
								:refName="item.chartRef"
								:ref="setItemChartRef"
							></component>
						</el-card>
					</div>
				</div>
			</el-col>
			<!--  右侧导航区域 -->
			<el-col :span="4">
				<div class="catalogue">
					<div v-for="(moduleItem, moduleIndex) in navigationList" :key="moduleIndex" class="tree-item">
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
	import { navigationList, refuseFmt } from '@/utils/hrConstants'
	import barChart from '@/views/hr/components/barChart.vue'
	import pieChart from '@/views/hr/components/pieChart.vue'
	import lineChart from '@/views/hr/components/lineChart.vue'
	import { jianliHttp, GetDictByType } from '@/api/jianli'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import _ from 'lodash'
	import { globalStore } from '@/store'
	// 部门字典
	const deptDictionary = ref({})
	const store = globalStore()
	deptDictionary.value = store.deptDictionary
	// echarts mode
	const form = reactive({})
	const timeRange = ref([])
	const offerRefuseObj = ref({})
	const activeIndex = ref(0)
	const components = ref([
		{
			name: '简历收集-柱状图',
			ref: 'collect',
			dataInfo: {},
			chartRef: 'collectRef',
			component: shallowRef(barChart)
		},
		{
			name: '专业类别分析-饼状图',
			ref: 'classification',
			dataInfo: {},
			chartRef: 'classificationRef',
			component: shallowRef(pieChart)
		},
		{
			name: '有效简历学历层次分析-柱状图',
			ref: 'levels',
			dataInfo: {},
			chartRef: 'levelsRef',
			component: shallowRef(barChart)
		},
		{
			name: '有效简历&初筛合格-柱状图',
			ref: 'filter',
			dataInfo: {},
			chartRef: 'filterRef',
			component: shallowRef(barChart)
		},
		{
			name: '到面率&通过率-折线图',
			ref: 'passing',
			dataInfo: {},
			chartRef: 'passingRef',
			component: shallowRef(lineChart)
		},
		{
			name: 'offer拒绝率-折线图',
			ref: 'refuse',
			dataInfo: {},
			chartRef: 'refuseRef',
			component: shallowRef(lineChart)
		},
		{
			name: '录取到岗分析-柱状图',
			ref: 'passPerson',
			dataInfo: {},
			chartRef: 'passPersonRef',
			component: shallowRef(barChart)
		},
		{
			name: 'offer拒绝原因-饼状图',
			ref: 'refuseReson',
			dataInfo: {},
			chartRef: 'refuseResonRef',
			component: shallowRef(pieChart)
		}
	])
	const timeFmt = (time, type) => {
		if (time) {
			switch (type) {
				case 'start':
					time += ' 00:00:00'
					break
				case 'end':
					time += ' 23:59:59'
					break
			}

			return moment(time).format('YYYY-MM-DD HH:mm:ss')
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
	const getChartData = async () => {
		const ret = await jianliHttp.getReportView({
			StartTime: timeFmt(timeRange.value[0], 'start'),
			EndTime: timeFmt(timeRange.value[1], 'end')
		})
		if (ret.code !== 200) {
			Swall('error', '请求失败')
			return
		}
		let chartInfo = ret.data
		Object.keys(chartInfo).forEach((key) => {
			if (key == 'levels' || key == 'filter' || key == 'passing' || key == 'refuse' || key == 'passPerson') {
				chartInfo[key].xAxis = chartInfo[key].xaxis.map((v) => {
					v = deptDictionary.value[v].name
					return v
				})
			} else {
				chartInfo[key].xAxis = chartInfo[key].xaxis
			}
		})

		chartInfo.passing.firstData = chartInfo.passing.firstData.map((v) => {
			v = Number(v).toFixed(2)
			return v
		})
		chartInfo.passing.secondData = chartInfo.passing.secondData.map((v) => {
			v = Number(v).toFixed(2)
			return v
		})
		chartInfo.refuseReson.data = chartInfo.refuseReson.data.map((v) => {
			v.name = offerRefuseObj?.value[v?.name]?.value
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
		console.log('setItemRef', el)
		el && itemRefs.value.push(el)
	}
	const setItemChartRef = (el) => {
		el && itemChartRefs.value.push(el)
	}
	function reset() {
		timeRange.value = []
		query()
	}
	const listenScroll = () => {
		for (let index = 0; index < components.value.length; index++) {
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
