<template>
	<div>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="myProjectApi.getSignListByPrjId"
			:queryParms="form"
		></JkNewTable>
		<FeesDrawDialog ref="FeesDrawDialogRef" @success="query" />
	</div>
</template>

<script setup lang="jsx">
	import myProjectApi from '@/api/projectLedger/myProjectApi'
	import FeesDrawDialog from '../component/FeesDrawDialog.vue'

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
			label: '合同编号',
			prop: 'contractNo'
		},
		{
			label: '合同名称',
			prop: 'contractName'
		},
		{
			label: '项目类型',
			prop: 'bizPrjType'
		},
		{
			label: '项目地点',
			prop: 'bizPrjLocation'
		},
		{
			label: '合同类型',
			prop: 'contractType'
		},
		{
			label: '项目总合同额（元）',
			prop: 'contractSumAmount'
		},
		{
			label: '建科所占金额（元）',
			prop: 'contractAmount'
		},
		{
			label: '签字费比例',
			prop: 'signRate'
		},
		{
			label: '签字费总金额（元）',
			prop: 'signTotalAmount'
		},
		{
			label: '累计收取签字费金额（元）',
			prop: 'signPayAmount'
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
	const FeesDrawDialogRef = ref()
	async function toDetail(row, type) {
		FeesDrawDialogRef.value.open(row, type)
	}
</script>

<style scoped lang="scss"></style>
