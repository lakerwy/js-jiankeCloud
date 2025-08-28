<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" plain @click="() => tableRef.toExcel()">导出Excel</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="remittanceApi.page"
			:queryParms="form"
			hasPage
		></JkNewTable>
		<RemittanceDialog ref="RemittanceDialogRef" @success="query" />
	</div>
</template>

<script setup lang="jsx">
	import remittanceApi from '@/api/projectLedger/remittanceApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import hetongApi from '@/api/crm/hetongApi'
	import RemittanceDialog from './component/RemittanceDialog.vue'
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
			label: '合同总额（元）',
			prop: 'contractSumAmount'
		},
		{
			label: '建科所占金额（元）',
			prop: 'contractAmount'
		},
		{
			label: '责任上缴管比例(%)',
			prop: 'rpmRate'
		},
		{
			label: '责任上缴总金额（元）',
			prop: 'rpmTotalAmount'
		},
		{
			label: '累计收取责任上缴费用金额（元）',
			prop: 'rpmTotalAmount'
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
	const { del } = useDelete(remittanceApi.delete, query)
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const RemittanceDialogRef = ref()
	function add() {
		RemittanceDialogRef.value.open({}, 'add')
	}
	async function toEdit(row, type) {
		RemittanceDialogRef.value.open(row, type)
	}
	// -----------------------抽屉部分结束--------------------------
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
