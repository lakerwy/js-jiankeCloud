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
			:queryApi="subcontSettlementApi.page"
			:queryParms="form"
			hasPage
		></JkNewTable>
		<SubcontSetDialog ref="subcontSetdialogRef" @success="query"></SubcontSetDialog>
	</div>
</template>

<script setup lang="jsx">
	import subcontSettlementApi from '@/api/projectLedger/subcontSettlementApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import SubcontSetDialog from './component/SubcontSetDialog.vue'
	import { expenseNatureObj } from '@/utils/constants'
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
			label: '分包结算单编号',
			prop: 'sn',
			width: 130
		},
		{
			label: '分包合同名称',
			prop: 'subContractName',
			width: 110
		},
		{
			label: '分包合同编号',
			prop: 'subContractNo',
			width: 110
		},
		{
			label: '乙方',
			prop: 'subContractCounterparty'
		},
		{
			label: '分包类型',
			prop: 'subContractSecondLevel',
			width: 90
		},
		{
			label: '费用性质',
			prop: 'subContractExpenseNature',
			width: 90,
			render: (h, scope) => {
				if (scope.row.subContractExpenseNature) return expenseNatureObj[scope.row.subContractExpenseNature]
			}
		},
		{
			label: '结算类型',
			prop: 'settleType',
			width: 90
		},
		{
			label: '结算日期',
			prop: 'settleDate',
			width: 90
		},
		{
			label: '申报结算金额（元）',
			prop: 'applyAmount',
			width: 155
		},
		{
			label: '审核结算金额（元）',
			prop: 'reviewAmount',
			width: 155
		},
		{
			label: '结算内容描述',
			prop: 'settleContent',
			width: 160,
			showOverflowTooltip: true
		},
		{
			label: '总包审核人',
			prop: 'subSure',
			width: 100
		},
		{
			label: '审核日期',
			prop: 'subSureDate',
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
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'edit')}>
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
			form[key] = ''
		})
		tableRef.value.getList(true)
	}
	const { del } = useDelete(subcontSettlementApi.delete, query)
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const subcontSetdialogRef = ref()
	function add() {
		subcontSetdialogRef.value.open({}, 'add')
	}
	async function toEdit(row, type) {
		subcontSetdialogRef.value.open(row, type)
	}
	// -----------------------抽屉部分结束--------------------------
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
