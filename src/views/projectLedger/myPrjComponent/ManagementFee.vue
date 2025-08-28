<template>
	<div>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="myProjectApi.getSiteListByPrjId"
			:queryParms="form"
		></JkNewTable>
		<SiteExpensesDialog ref="SiteExpensesDialogRef" @success="query" />
	</div>
</template>

<script setup lang="jsx">
	import myProjectApi from '@/api/projectLedger/myProjectApi'
	import SiteExpensesDialog from '../component/SiteExpensesDialog.vue'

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
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '费用归属月份',
			prop: 'feeMonth'
		},
		{
			label: '归属项目合同',
			prop: 'contractName'
		},
		{
			label: '合同编号',
			prop: 'contractNo'
		},
		{
			label: '本月费用合计（元）',
			prop: 'feeMonthTotal'
		},
		{
			label: '预算金额（元）',
			prop: 'feePreAmount'
		},
		{
			label: '超支比例',
			prop: 'feeOutRate'
		},
		{
			label: '记录人',
			prop: 'feeOptName'
		},
		{
			label: '记录时间',
			prop: 'feeOptTime'
		},
		{
			label: '备注',
			prop: 'feeMemo'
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
	const SiteExpensesDialogRef = ref()
	async function toDetail(row, type) {
		SiteExpensesDialogRef.value.open(row, type)
	}
</script>

<style scoped lang="scss"></style>
