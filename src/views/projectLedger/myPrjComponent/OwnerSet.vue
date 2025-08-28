<template>
	<div>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="myProjectApi.getOwnerListByPrjId"
			:queryParms="form"
		></JkNewTable>
		<OwnerRecordDialog ref="ownerDailogRef" @success="query"></OwnerRecordDialog>
		<CollectDialog ref="collectDialogRef" @success="query"></CollectDialog>
	</div>
</template>

<script setup lang="jsx">
	import myProjectApi from '@/api/projectLedger/myProjectApi'
	import OwnerRecordDialog from '../component/OwnerRecordDialog.vue'
	import CollectDialog from '../component/CollectDialog.vue'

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
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '结算单编号',
			prop: 'sn'
		},
		{
			label: '项目合同名称',
			prop: 'contractName'
		},
		{
			label: '合同编号',
			prop: 'contractNo'
		},
		{
			label: '业主单位',
			prop: 'contractCounterparty'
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
			label: '送审金额（元）',
			prop: 'reviewAmount'
		},
		{
			label: '结算金额（元）',
			prop: 'settleAmount'
		},
		{
			label: '质量保证金',
			prop: 'qualityAmount'
		},
		{
			label: '结算内容描述',
			prop: 'settleContent'
		},
		{
			label: '税率',
			prop: 'taxRate'
		},
		{
			label: '税额',
			prop: 'taxAmount'
		},
		{
			label: '业主确认人',
			prop: 'ownerSure'
		},
		{
			label: '业主确认日期',
			prop: 'ownerSureDate'
		},
		{
			label: '我方经办人',
			prop: 'optName'
		},
		{
			label: '备注',
			prop: 'settleMemo'
		},
		{
			label: '操作',
			prop: 'controls',
			width: 180,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toDetail(scope.row, 'see')}>
							详情
						</ElButton>
						<ElButton size="small" type="primary" onClick={() => toCollect(scope.row, 'edit')}>
							收款提醒
						</ElButton>
					</div>
				)
			}
		}
	])
	// -----------------------抽屉部分--------------------------
	const ownerDailogRef = ref()
	async function toDetail(row, type) {
		ownerDailogRef.value.open(row, type)
	}
	const collectDialogRef = ref()
	async function toCollect(row, type) {
		collectDialogRef.value.open(row, type)
	}
	// -----------------------抽屉部分结束--------------------------
</script>

<style scoped lang="scss"></style>
