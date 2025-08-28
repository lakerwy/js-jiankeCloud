<template>
	<div>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="myProjectApi.getSubSettleListByPrjId"
			:queryParms="form"
		></JkNewTable>
		<SubcontSetDialog ref="subcontSetdialogRef" @success="query"></SubcontSetDialog>
	</div>
</template>

<script setup lang="jsx">
	import { processStatusColor, processStatusFmt } from '@/utils/constants'
	import myProjectApi from '@/api/projectLedger/myProjectApi'
	import SubcontSetDialog from '../component/SubcontSetDialog.vue'

	const detailId = inject('detailId')
	const form = reactive({
		porProjectId: detailId.value
	})
	const tableRef = ref()
	function query() {
		tableRef.value.getList()
	}
	const Columuns = ref([
		{
			label: '分包结算单编号',
			prop: 'sn'
		},
		{
			label: '分包合同名称',
			prop: 'subContractName'
		},
		{
			label: '分包合同编号',
			prop: 'subContractNo'
		},
		{
			label: '乙方',
			prop: 'subContractCounterparty'
		},
		{
			label: '分包类型',
			prop: 'subContractSecondLevel'
		},
		{
			label: '费用性质',
			prop: 'subContractExpenseNature'
		},
		{
			label: '结算类型',
			prop: 'settleType'
		},
		{
			label: '结算日期',
			prop: 'settleDate'
		},
		{
			label: '申报结算金额（元）',
			prop: 'applyAmount'
		},
		{
			label: '审核结算金额（元）',
			prop: 'reviewAmount'
		},
		{
			label: '结算内容描述',
			prop: 'settleContent'
		},
		{
			label: '总包审核人',
			prop: 'subSure'
		},
		{
			label: '审核日期',
			prop: 'subSureDate'
		},
		{
			label: '备注',
			prop: 'subContractExpenseNatureMemo'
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
							查看
						</ElButton>
					</div>
				)
			}
		}
	])
	// -----------------------抽屉部分--------------------------
	const subcontSetdialogRef = ref()
	async function toDetail(row, type) {
		subcontSetdialogRef.value.open(row, type)
	}
	// -----------------------抽屉部分结束--------------------------
</script>

<style scoped lang="scss"></style>
