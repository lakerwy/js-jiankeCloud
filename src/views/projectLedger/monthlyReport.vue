<template>
	<div class="p-4" flex="box:first" style="overflow: revert">
		<LeftProjectList @changeItem="changeItem" />
		<div class="ml-6">
			<el-form :model="form" inline>
				<el-form-item label="关键词">
					<el-input placeholder="" v-model="form.searchKey"></el-input>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="query">查询</el-button>
					<el-button @click="reset">重置</el-button>
					<el-button type="primary" @click="add">新增</el-button>
				</el-form-item>
				<JkNewTable
					ref="tableRef"
					v-model="tableList"
					:columns="Columuns"
					:queryApi="weeklyReportApi.page"
					:queryParms="form"
					hasPage
					noQuery
				></JkNewTable>
			</el-form>
			<MonthDialog
				type="月报"
				ref="monthDialogRef"
				:formProject="formProject"
				:porProjectId="form.porProjectId"
				@success="query"
			/>
		</div>
	</div>
</template>

<script setup lang="jsx">
	import weeklyReportApi from '@/api/projectLedger/weeklyReportApi.js'
	import LeftProjectList from './component/LeftProjectList.vue'
	import moment from 'moment'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import MonthDialog from './component/MonthDialog.vue'

	const userInfo = ref(tool.data.get('USER_INFO'))
	const formProject = ref({})
	function changeItem(item) {
		form.porProjectId = item.id
		formProject.value = item
		query()
	}
	const form = reactive({
		searchKey: '',
		porProjectId: '',
		reportType: '月报'
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '填报时间',
			prop: 'reportFillTime',
			width: 100
		},
		{
			label: '填写人',
			prop: 'reportOptName'
		},
		{
			label: '项目整体进度',
			prop: 'reportRate'
		},
		{
			label: '预计完工日期',
			prop: 'reportPreEndDate'
		},
		{
			label: '项目经理',
			prop: 'reportLeaderName'
		},
		{
			label: '备注',
			prop: 'reportMemo'
		},
		{
			label: '本月进度情况',
			prop: 'reportWork'
		},
		{
			label: '未按计划完成的工作、原因阐述及计划',
			prop: 'reportNotPlan',
			width: 200
		},
		{
			label: '下月计划',
			prop: 'reportPlan'
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')}>
							详情
						</ElButton>
						<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
							删除
						</ElButton>
					</div>
				)
			}
		}
	])
	function query() {
		tableRef.value.getList()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			if (!['porProjectId', 'reportType'].includes(key)) form[key] = ''
		})
		tableRef.value.getList(true)
	}
	const { del } = useDelete(weeklyReportApi.delete, query)
	const tableList = ref([])
	// -----------------------抽屉部分--------------------------
	const monthDialogRef = ref()
	function add() {
		monthDialogRef.value.open({ reportOptName: userInfo.value.name }, 'add')
	}
	async function toEdit(row, type) {
		monthDialogRef.value.open(row, type)
	}
	// -----------------------抽屉部分结束--------------------------
</script>

<style scoped lang="scss"></style>
