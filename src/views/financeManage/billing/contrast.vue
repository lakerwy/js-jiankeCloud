<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData" size="small">
			<el-table-column type="expand" label="展开" width="60" fixed="left">
				<template #default="props">
					<div style="margin: -10px 0 -10px 0">
						<el-table
							:headerCellStyle="{ backgroundColor: 'rgb(250,250,250)' }"
							:data="props.row.prvCostList"
							style="max-width: 1000px"
							size="small"
							row-key="id"
							border
							auto
						>
							<el-table-column label="序号" type="index" align="center" width="60"> </el-table-column>
							<el-table-column label="已收成本票供应商名称" prop="prvName" />
							<el-table-column label="已收成本票税率 " prop="taxRate" width="200" />
							<el-table-column label="已收成本发票金额 " prop="amountTotal" width="200" />
						</el-table>
					</div>
				</template>
			</el-table-column>
			<el-table-column label="审批状态" width="90" fixed="right">
				<template #default="scope">
					<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
						scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
					}}</el-tag>
				</template>
			</el-table-column>
		</JKTable>
	</div>
</template>

<script setup>
	import invoiceApi from '@/api/prjPayment/invoiceApi'
	import { processStatus } from '@/utils/constants'

	const form = reactive({
		searchKey: ''
	})

	const tableRef = ref()
	const actionType = ref()
	const formData = ref({})
	const Columuns = ref([
		{
			label: '开票申请编号',
			prop: 'sn',
			width: 140
		},
		{
			label: '销售合同编号',
			prop: 'htContractNo'
		},
		{
			label: '合同名称',
			prop: 'htProjectName'
		},
		{
			label: '价款合计小计金额',
			prop: 'saleBillTotal',
			width: 150
		},
		{
			label: '税额小计金额',
			prop: 'saleBillTaxTotal'
		},
		{
			label: '税差税率',
			prop: 'taxDiffRate'
		},
		{
			label: '本次应收税差',
			prop: 'ysTaxDiff'
		},
		{
			label: '本次预收税差',
			prop: 'perTaxDiff',
			width: 140
		},
		{
			label: '收取方式',
			prop: 'gatherType'
		},
		{
			label: '应收成本票金额合计',
			prop: 'saleCostTotal',
			width: 160
		},
		{
			label: '已收成本发票金额合计',
			prop: 'costBillTotal',
			width: 180
		},
		{
			label: '成本票差额',
			prop: 'differenceTotal'
		},
		{
			label: '责任部门',
			prop: 'htCompanyOrDepartment'
		}
	])
	// -----------------------检索部分结束--------------------------

	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.refresh(true)
	}
	function loadData(parameter) {
		return invoiceApi
			.getTotal(
				Object.assign(parameter, {
					...form
				})
			)
			.then((ret) => {
				let res = ret.data
				res.records.forEach((item) => {
					item.differenceTotal = (item.saleCostTotal - item.costBillTotal).toFixed(2)
				})
				return res
			})
	}

	async function toEdit(row, type) {
		await getDetail(row.id)
		actionType.value = type
		drawer.value = true
	}
	async function getDetail(id) {
		const ret = await invoiceApi.detail({
			id
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
			})
		}
	}

	onMounted(async () => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
