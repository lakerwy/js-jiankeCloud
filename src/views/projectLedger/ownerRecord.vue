<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="ownerRecordApi.page"
			:queryParms="form"
			hasPage
		></JkNewTable>
		<OwnerRecordDialog ref="ownerDailogRef" @success="query"></OwnerRecordDialog>
		<CollectDialog ref="collectDialogRef" @success="query"></CollectDialog>
	</div>
</template>

<script setup lang="jsx">
	import ownerRecordApi from '@/api/projectLedger/ownerRecordApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { Swall } from '@/utils/common'
	import OwnerRecordDialog from './component/OwnerRecordDialog.vue'
	import CollectDialog from './component/CollectDialog.vue'
	// -----------------------检索部分--------------------------
	const form = reactive({
		searchKey: ''
	})
	const tableRef = ref()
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
			prop: 'sn',
			width: 140
		},
		{
			label: '项目合同名称',
			prop: 'contractName',
			width: 300
		},
		{
			label: '合同编号',
			prop: 'contractNo',
			width: 120
		},
		{
			label: '业主单位',
			prop: 'contractCounterparty',
			width: 160
		},
		{
			label: '结算类型',
			prop: 'settleType',
			width: 100
		},
		{
			label: '结算日期',
			prop: 'settleDate',
			width: 100
		},
		{
			label: '送审金额（元）',
			prop: 'reviewAmount',
			width: 130
		},
		{
			label: '结算金额（元）',
			prop: 'settleAmount',
			width: 130
		},
		{
			label: '质量保证金',
			prop: 'qualityAmount',
			width: 100
		},
		{
			label: '结算内容描述',
			prop: 'settleContent',
			width: 160,
			showOverflowTooltip: true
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
			prop: 'ownerSure',
			width: 100
		},
		{
			label: '业主确认日期',
			prop: 'ownerSureDate',
			width: 120
		},
		{
			label: '我方经办人',
			prop: 'optName',
			width: 100
		},
		{
			label: '备注',
			prop: 'settleMemo',
			width: 160,
			showOverflowTooltip: true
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
						<ElButton size="small" type="primary" onClick={() => toDetail(scope.row, 'see')}>
							详情
						</ElButton>
						<ElButton size="small" type="primary" onClick={() => toCollect(scope.row, 'edit')}>
							收款提醒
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
			form[key] = ''
		})
		tableRef.value.getList(true)
	}
	const { del } = useDelete(ownerRecordApi.delete, query)
	const selection = ref([])
	function handleDel() {
		if (selection.value.length == 0) {
			return Swall('warning', '请选择要删除的数据')
		}
		let ids = selection.value.map((v) => ({ id: v.id }))
		del(ids)
	}
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const ownerDailogRef = ref()
	function add() {
		ownerDailogRef.value.open({}, 'add')
	}
	async function toDetail(row, type) {
		ownerDailogRef.value.open(row, type)
	}
	const collectDialogRef = ref()
	const detailId = ref('')
	provide('detailId', detailId)
	async function toCollect(row, type) {
		detailId.value = row.porProjectId
		collectDialogRef.value.open(row, type)
	}
	// -----------------------抽屉部分结束--------------------------
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
