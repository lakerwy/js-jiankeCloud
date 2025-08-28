<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item>
				<el-date-picker v-model="form.assYear" type="year" value-format="YYYY" placeholder="年份" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增目标</el-button>
				<el-button type="primary" @click="toExport">导出Excel</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			v-model="tableData"
			:columns="Columuns"
			:queryApi="teamSummaryApi.list"
			:queryParms="form"
		>
		</JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea
				title="公司绩效考核-目标登记"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="考核类型" required>
							<el-input placeholder="" v-model="formData.assType" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="考核周期" required>
							<el-date-picker v-model="formData.assYear" type="year" value-format="YYYY" placeholder="年份" />
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>
					KPI指标（权重100%）
					<div class="float-right" flex="">
						<el-text
							size="default"
							type="primary"
							class="mr-1 cursor-pointer"
							@click="tool.exportTabelExcel(ColumnA, kpiList)"
							>下载模版</el-text
						>
						<upload-excel multipleHeader :on-success="handleSuccess" />
					</div>
				</h4>
				<JkNewTable class="tableArea mb-4" size="small" v-model="formData.kpiList" :columns="ColumnA"></JkNewTable>
				<h4>相关材料</h4>
				<jk-form>
					<tr>
						<jk-form-item label="附件">
							<XnNewUpload v-model="formData.attach"></XnNewUpload>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注">
							<el-input type="textarea" rows="2" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
		<startProcess ref="startProcessRef" @startSuccess="query()" />
	</div>
</template>

<script setup lang="jsx">
	import companyApi from '@/api/team/companyApi'
	import teamSummaryApi from '@/api/team/teamSummaryApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import TableWarning from './component/TableWarning.vue'
	import AssessProgress from './component/AssessProgress.vue'
	import { kpiList, useCompany } from './useCompany.jsx'
	import { cloneDeep } from 'lodash-es'
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import { useProcessToTask } from '@/utils/hooks/useProcessToTask'
	import outSituationApi from '@/api/team/orgOperation/outSituationApi'
	import { processStatusColor, processStatusFmt } from '@/utils/constants'
	// -----------------------检索部分--------------------------
	const { startProcessRef, toTask } = useProcessToTask()
	const form = reactive({})
	const tableRef = ref()
	const Columuns = ref([
		{
			type: 'expand',
			width: 60,
			render: (h, scope) => {
				return <TableWarning assYear={scope.row.assYear} id={scope.row.id}></TableWarning>
			}
		},
		{
			label: '考核年度',
			prop: 'assYear'
		},
		{
			label: '新签合同总额（万元）完成值/目标值',
			prop: 'newContractTotalCompProgress',
			render: (h, scope) => {
				return (
					<AssessProgress
						totalComp={scope.row.newContractTotalComp}
						totalGoal={scope.row.newContractTotalGoal}
						CompProgress={scope.row.newContractTotalCompProgress}></AssessProgress>
				)
			}
		},
		{
			label: '收入总额（万元）完成值/目标值',
			prop: 'incomeTotalCompProgress',
			render: (h, scope) => {
				return (
					<AssessProgress
						totalComp={scope.row.incomeTotalComp}
						totalGoal={scope.row.incomeTotalGoal}
						CompProgress={scope.row.incomeTotalCompProgress}></AssessProgress>
				)
			}
		},
		{
			label: '产值（万元）完成值/目标值',
			prop: 'proValueTotalCompProgress',
			render: (h, scope) => {
				return (
					<AssessProgress
						totalComp={scope.row.proValueTotalComp}
						totalGoal={scope.row.proValueTotalGoal}
						CompProgress={scope.row.proValueTotalCompProgress}></AssessProgress>
				)
			}
		},
		{
			label: '利润总额（万元）完成值/目标值',
			prop: 'profitTotalCompProgress',
			render: (h, scope) => {
				return (
					<AssessProgress
						totalComp={scope.row.profitTotalComp}
						totalGoal={scope.row.profitTotalGoal}
						CompProgress={scope.row.profitTotalCompProgress}></AssessProgress>
				)
			}
		},
		{
			label: '总分',
			prop: 'totalScore'
		},
		{
			label: '目标调整审核状态',
			prop: 'goalModifyStatus',
			render: (h, scope) => {
				return (
					<ElTag type={processStatusColor[scope.row.goalModifyStatus] || 'info'}>
						{processStatusFmt[scope.row.goalModifyStatus] || '未发起'}
					</ElTag>
				)
			}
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
							查看目标
						</ElButton>
						<ElButton size="small" type="primary" onClick={() => toTaskEdit(scope.row)}>
							目标调整
						</ElButton>
					</div>
				)
			}
		}
	])
	function query() {
		nextTick(() => {
			tableRef.value.getList()
		})
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		nextTick(() => {
			tableRef.value.getList(true)
		})
	}
	const { del } = useDelete(companyApi.delete, query)
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = 'add'
		formData.value.assType = '年度考核'
		formData.value.kpiList = cloneDeep(kpiList)
		drawer.value = true
	}
	async function toEdit(row, type) {
		let res = await companyApi.detail({
			id: row.id
		})
		if (res.code == 200) {
			formData.value = {
				...res.data,
				assYear: String(row.assYear)
			}
			actionType.value = type
			drawer.value = true
		}
	}
	async function toTaskEdit(row) {
		let res = await companyApi.detail({
			id: row.id
		})
		if (res.code == 200) {
			let temp = {
				...res.data,
				assYear: String(row.assYear),
				goalId: res.data.id,
				perfGoalType: '公司'
			}
			delete temp.id
			toTask(temp, '公司绩效考核-基本项目标调整')
		}
	}
	const rules = []
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret = actionType.value == 'edit' ? await companyApi.edit(formDataFmt) : await companyApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	const { ColumnA, handleSuccess } = useCompany({ formData })
	// -----------------------抽屉部分结束--------------------------
	const tableData = ref([])
	const ColumnExport = [
		{ label: '考核年度', prop: 'assYear' },
		{
			label: '新签合同总额（万元）',
			child: [
				{ label: '完成值', prop: 'newContractTotalComp' },
				{ label: '目标值', prop: 'newContractTotalGoal' },
				{ label: '完成进度(%)', prop: 'newContractTotalCompProgress' }
			]
		},
		{
			label: '收入总额（万元）',
			child: [
				{ label: '完成值', prop: 'incomeTotalComp' },
				{ label: '目标值', prop: 'incomeTotalGoal' },
				{ label: '完成进度(%)', prop: 'incomeTotalCompProgress' }
			]
		},
		{
			label: '产值（万元）',
			child: [
				{ label: '完成值', prop: 'proValueTotalComp' },
				{ label: '目标值', prop: 'proValueTotalGoal' },
				{ label: '完成进度(%)', prop: 'proValueTotalCompProgress' }
			]
		},
		{
			label: '利润总额（万元）',
			child: [
				{ label: '完成值', prop: 'profitTotalComp' },
				{ label: '目标值', prop: 'profitTotalGoal' },
				{ label: '完成进度(%)', prop: 'profitTotalCompProgress' }
			]
		},
		{ label: '总分', prop: 'assYear' },
		{ label: '目标调整审核状态', prop: 'goalModifyStatus' }
	]
	function toExport() {
		tool.exportTabelExcel(ColumnExport, tableData.value)
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
