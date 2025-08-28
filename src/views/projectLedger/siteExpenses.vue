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
			:queryApi="siteExpensesApi.page"
			:queryParms="form"
			hasPage
		></JkNewTable>
		<SiteExpensesDialog ref="SiteExpensesDialogRef" @success="query" />
	</div>
</template>

<script setup lang="jsx">
	import siteExpensesApi from '@/api/projectLedger/siteExpensesApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import SiteExpensesDialog from './component/SiteExpensesDialog.vue'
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
			label: '费用归属月份',
			prop: 'feeMonth'
		},
		{
			label: '归属项目合同',
			prop: 'contractName',
			width: 300
		},
		{
			label: '合同编号',
			prop: 'contractNo'
		},
		{
			label: '本月费用合计（元）',
			prop: 'feeMonthTotal',
			width: 160
		},
		{
			label: '预算金额（元）',
			prop: 'feePreAmount'
		},
		{
			label: '超支比例(%)',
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
			width: 200,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'edit')}>
							编辑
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
	const { del } = useDelete(siteExpensesApi.delete, query)
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const SiteExpensesDialogRef = ref()
	function add() {
		SiteExpensesDialogRef.value.open({}, 'add')
	}
	async function toEdit(row, type) {
		SiteExpensesDialogRef.value.open(row, type)
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
