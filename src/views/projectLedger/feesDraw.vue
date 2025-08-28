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
			:queryApi="feesDrawApi.page"
			:queryParms="form"
			hasPage
			:headerWidthObj="{ 9: 30 }"
			@row-click="(row) => getViewTable(row)"
		></JkNewTable>
		<el-tabs model-value="first">
			<el-tab-pane label="签字审图费用收取明细" name="first">
				<JkNewTable
					ref="tableDetailRef"
					:columns="ColumnA"
					:queryApi="feesDrawApi.getPisListByHtId"
					:queryParms="formDetail"
					noQuery
				></JkNewTable>
			</el-tab-pane>
		</el-tabs>
		<FeesDrawDialog ref="FeesDrawDialogRef" @success="query" />
	</div>
</template>

<script setup lang="jsx">
	import feesDrawApi from '@/api/projectLedger/feesDrawApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import hetongApi from '@/api/crm/hetongApi'
	import FeesDrawDialog from './component/FeesDrawDialog.vue'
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
			prop: 'contractName',
			width: 300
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
	const { del } = useDelete(feesDrawApi.delete, query)
	const ColumnA = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '关联审批单',
			prop: 'sn'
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
		}
	])
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const FeesDrawDialogRef = ref()
	function add() {
		FeesDrawDialogRef.value.open({}, 'add')
	}
	async function toEdit(row, type) {
		FeesDrawDialogRef.value.open(row, type)
	}
	// -----------------------签字审图费用收取明细--------------------------
	const formDetail = ref({})
	const tableDetailRef = ref()
	function getViewTable(row) {
		formDetail.value.hetongId = row.hetongId
		nextTick(() => {
			tableDetailRef.value.getList()
		})
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
