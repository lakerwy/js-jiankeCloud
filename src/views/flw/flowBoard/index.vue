<template>
	<div class="board">
		<div class="timeTag mb-4">
			<el-tabs v-model="activeTab" type="card" class="tabs2" @tab-change="tabChange">
				<el-tab-pane v-for="(item, index) in tabList2" :key="index" :label="item.label" :name="item.name"></el-tab-pane>
			</el-tabs>
		</div>
		<a-card class="mb-4" title="耗时明细" :bordered="false" v-loading="loading">
			<a-row :gutter="50">
				<a-col :span="12">
					<div class="chart-title">趋势分析</div>
					<div class="chart-box" id="chart-Trend"></div>
				</a-col>
				<a-col :span="12">
					<div class="chart-title">部门明细</div>
					<div class="chart-box">
						<JkNewTable style="height: 100%" size="small" v-model="boardObj.deptList" :columns="ColumnA"></JkNewTable>
					</div>
				</a-col>
			</a-row>
		</a-card>
		<a-card class="mb-4" title="人员诊断" :bordered="false" v-loading="loading">
			<a-row :gutter="50">
				<a-col :span="12">
					<div class="chart-title">人员待办排行</div>
					<div class="chart-box">
						<JkNewTable
							style="height: 100%"
							size="small"
							v-model="boardObj.todoNumList"
							:columns="ColumnB"
						></JkNewTable>
					</div>
				</a-col>
				<a-col :span="12">
					<div class="chart-title">人员耗时排行</div>
					<div class="chart-box">
						<JkNewTable
							style="height: 100%"
							size="small"
							v-model="boardObj.todoHourList"
							:columns="ColumnC"
						></JkNewTable>
					</div>
				</a-col>
			</a-row>
		</a-card>
		<a-card title="超48h流程明细" :bordered="false">
			<div style="height: 265px">
				<JkNewTable
					ref="tableRef"
					hasPage
					style="height: 233px"
					size="small"
					:queryApi="flowBoardApi.boardPage"
					:queryParms="{ type: activeTab }"
					:columns="ColumnD"
					isLoading
				></JkNewTable>
			</div>
		</a-card>
	</div>
</template>

<script setup lang="jsx">
	import flowBoardApi from '@/api/flw/flowBoardApi'
	import echartsOptions from './echartsOptions'
	import { useChart } from '@/utils/hooks/useChart'
	const { initEcharts } = useChart()
	import { Top, Bottom } from '@element-plus/icons'

	const activeTab = ref('1')
	const tabList2 = ref([
		{
			label: '近七天',
			name: '1'
		},
		{
			label: '近一个月',
			name: '2'
		},
		{
			label: '三个月',
			name: '3'
		}
	])
	const ColumnA = ref([
		{
			label: '部门名称',
			prop: 'deptName'
		},
		{
			label: '流程平均耗时(h)',
			prop: 'avgHours',
			formatter: (row) => saveTwoDecimalPlaces(row.avgHours)
		},
		{
			label: '审批单量',
			prop: 'flwNums'
		}
	])

	const TopOrBottom = ({ val }) => {
		console.log(val)
		if (val == '1') {
			return (
				<el-icon>
					<Top />
				</el-icon>
			)
		} else if (val == '-1') {
			return (
				<el-icon>
					<Bottom />
				</el-icon>
			)
		} else {
			return '-'
		}
	}
	const ColumnB = ref([
		{
			label: '姓名',
			prop: 'userName'
		},
		{
			label: '待办单量',
			prop: 'toDoNums'
		},
		{
			label: '趋势',
			prop: 'toDoNumSate',
			align: 'center',
			render: (h, scope) => <TopOrBottom val={scope.row.toDoNumSate} />
		}
	])
	const ColumnC = ref([
		{
			label: '姓名',
			prop: 'userName'
		},
		{
			label: '耗时(h)',
			prop: 'dealHours',
			formatter: (row) => saveTwoDecimalPlaces(row.dealHours)
		},
		{
			label: '趋势',
			prop: 'dealHoursSate',
			align: 'center',
			render: (h, scope) => <TopOrBottom val={scope.row.dealHoursSate} />
		}
	])
	const ColumnD = ref([
		{
			label: '流程名称',
			prop: 'processDefinitionName'
		},
		{
			label: '流水号',
			prop: 'sn'
		},
		{
			label: '审批状态',
			prop: 'stateText'
		},
		{
			label: '耗时(h)',
			prop: 'boardTime',
			formatter: (row) => saveTwoDecimalPlaces(row.boardTime)
		},
		// {
		// 	label: '等待超48小时节点数和审批人',
		// 	prop: 'durationInfo'
		// },
		{
			label: '提交人',
			prop: 'initiatorName'
		},
		{
			label: '提交时间',
			prop: 'startTime'
		},
		{
			label: '完成时间',
			prop: 'endTime'
		}
	])

	const boardObj = reactive({
		lineChart: {},
		deptList: [],
		todoNumList: [],
		todoHourList: []
	})
	const tableData = ref([])
	function saveTwoDecimalPlaces(num) {
		return parseFloat(num.toFixed(2))
	}
	const loading = ref(false)
	async function getData() {
		loading.value = true
		let res = await flowBoardApi.board({
			type: activeTab.value
		})
		if (res.code == 200) {
			const { data } = res
			loading.value = false
			boardObj.deptList = data.deptList
			boardObj.todoNumList = data.todoNumList
			boardObj.todoHourList = data.todoHourList
			if (data.lineChart) {
				echartsOptions.recordOption.xAxis.data = data.lineChart.xaxis
				echartsOptions.recordOption.series[0].data = data.lineChart.firstData
				echartsOptions.recordOption.series[1].data = data.lineChart.secondData.map((v) => saveTwoDecimalPlaces(v))
			}
			initEcharts('chart-Trend', echartsOptions.recordOption)
		}
	}
	const tableRef = ref()
	function tabChange(name) {
		nextTick(() => {
			getData()
			tableRef.value.getList()
		})
	}

	onMounted(() => {
		getData()
	})
</script>

<style scoped lang="scss">
	.board {
		background-color: rgb(240, 242, 245);
		margin: -10px -10px 0px -10px;
		padding: 10px 15px;
		.timeTag {
			border: 1px solid;
			width: 355px;
			padding: 5px;
			background: white;
			padding-left: 20px;
		}
		:deep(.tabs2) {
			width: 100%;
			.el-tabs__nav {
				border: none;
			}
			.el-tabs__header {
				height: auto;
				border-bottom: none;
				margin-bottom: 0;
				.el-tabs__item {
					margin-right: 20px;
					background: #f5f6f7 !important;
					color: #646a73;
					border: 1px solid #f5f6f7;
					height: 30px;
					line-height: 30px;
					border-radius: 2px;
				}
				.is-active {
					border: 1px solid #224ae3;
					color: #224ae3;
					background: #fff;
				}
			}
		}
	}
	.chart-title {
		color: #999999;
		font-size: 16px;
	}
	.chart-box {
		height: 233px;
		width: 100%;
		border: 1px solid #dfdfdf;
	}
</style>
