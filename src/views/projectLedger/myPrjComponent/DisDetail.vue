<template>
	<div>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="myProjectApi.getPisListByPrjId"
			:queryParms="form"
		></JkNewTable>
	</div>
</template>

<script setup lang="jsx">
	import myProjectApi from '@/api/projectLedger/myProjectApi'

	const detailId = inject('detailId')
	const form = reactive({
		porProjectId: detailId.value
	})
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '关联审批单',
			prop: 'sn',
			render: (h, scope) => {
				return <el-text type="primary">{scope.row.sn}</el-text>
			}
		},
		{
			label: '总包合同编号',
			prop: 'htContractNo'
		},
		{
			label: '总包合同名称',
			prop: 'htProjectName'
		},
		{
			label: '分包合同编号',
			prop: 'subContractNo'
		},
		{
			label: '分包合同金额',
			prop: 'subContractAmount'
		},
		{
			label: '款项性质',
			prop: 'moneyNature'
		},
		{
			label: '本次应付金额(元)',
			prop: 'payable'
		},
		{
			label: '出纳拨付金额(元)',
			prop: 'payCashier'
		},
		{
			label: '扣管理费（元）',
			prop: 'deductFee'
		},
		{
			label: '扣税差（元）',
			prop: 'deductTax'
		},
		{
			label: '扣签字费（元）',
			prop: 'deductSignature'
		},
		{
			label: '其他扣款（元）',
			prop: 'otherDeduct'
		},
		{
			label: '付款日期',
			prop: 'paymentDate'
		},
		{
			label: '备注',
			prop: 'memo'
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
						<ElButton size="small" type="primary" onClick={() => toDetail(scope.row)}>
							收款提醒
						</ElButton>
					</div>
				)
			}
		}
	])
</script>

<style scoped lang="scss"></style>
