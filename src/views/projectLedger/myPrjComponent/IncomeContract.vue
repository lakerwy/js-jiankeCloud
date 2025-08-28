<template>
	<div>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="myProjectApi.getHtListByPrjId"
			:queryParms="form"
			hasPage
		></JkNewTable>
		<ArgListDialog ref="argListDialogRef" @success="query" />
	</div>
</template>

<script setup lang="jsx">
	import ArgListDialog from '../component/ArgListDialog.vue'
	import myProjectApi from '@/api/projectLedger/myProjectApi'
	import { processStatusColor, processStatusFmt } from '@/utils/constants'

	const detailId = inject('detailId')
	const form = reactive({
		porProjectId: detailId.value
	})
	const tableRef = ref()
	function query() {
		nextTick(() => {
			tableRef.value.getList()
		})
	}
	const Columuns = ref([
		{
			label: '合同编号',
			prop: 'contractNo'
		},
		{
			label: '合同名称',
			prop: 'projectName'
		},
		{
			label: '行业分类',
			prop: 'industryClassification'
		},
		{
			label: '合同类型',
			prop: 'contractType'
		},
		{
			label: '建科所占金额（元）',
			prop: 'contractAmount'
		},
		{
			label: '合同相对方',
			prop: 'counterparty'
		},
		{
			label: '责任部门',
			prop: 'companyOrDepartment'
		},
		{
			label: '责任人',
			prop: 'owner'
		},
		{
			label: '审批状态',
			prop: 'status',
			width: 90,
			render: (h, scope) => {
				return (
					<ElTag type={processStatusColor[scope.row.status] || 'warning'}>
						{processStatusFmt[scope.row.status] || '审核中'}
					</ElTag>
				)
			},
			excelFmt: (val) => {
				return processStatusFmt[val] || '审核中'
			}
		},
		{
			label: '操作',
			prop: 'controls',
			width: 100,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toDetail(scope.row, 'see')}>
							详情
						</ElButton>
					</div>
				)
			}
		}
	])
	// -----------------------抽屉部分--------------------------
	const argListDialogRef = ref()
	async function toDetail(row, type) {
		argListDialogRef.value.open(row, type)
	}
	// -----------------------抽屉部分结束--------------------------
</script>

<style scoped lang="scss"></style>
