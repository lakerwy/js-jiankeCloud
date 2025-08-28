<template>
	<el-form inline>
		<el-form-item v-if="isFinance">
			<el-text class="cursor-pointer" type="primary" @click="toggleFinance">返回</el-text>
		</el-form-item>
		<el-form-item label="投标截止日（默认今日）" v-if="!isFinance">
			<el-date-picker
				type="date"
				v-model="form.bidEndDate"
				placeholder="选择日期"
				class="time-picker"
				value-format="YYYY-MM-DD"
				style="width: 140px"
			></el-date-picker>
		</el-form-item>
		<el-form-item style="float: right; margin-right: 0">
			<el-button type="primary" @click="add">+新增</el-button>
		</el-form-item>
		<el-button v-show="!isFinance" style="float: right; margin-right: 20px" @click="toggleFinance">
			编辑财务状况表
		</el-button>
	</el-form>
	<JkNewTable v-show="!isFinance" :border="true" :columns="Columuns" v-model="tableData"></JkNewTable>
	<JkNewTable
		v-show="isFinance"
		pagePosition="right"
		:border="true"
		ref="tableRef"
		:columns="ColumnsFinance"
		:queryApi="financialSheetApi.page"
		:queryParms="form"
		hasPage
	></JkNewTable>
	<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
		<JkFormArea :title="`财务状况表`" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
			<h4>年份</h4>
			<jk-form>
				<tr>
					<jk-form-item label="年份" required>
						<el-date-picker
							type="year"
							v-model="formData.year"
							placeholder="选择年份"
							class="time-picker"
							style="width: 100%"
							value-format="YYYY"
						></el-date-picker>
					</jk-form-item>
				</tr>
			</jk-form>
			<jk-form>
				<tr>
					<jk-form-item label="注册资金" required>
						<el-input placeholder="" v-model="formData.registeredCapital">
							<template #suffix>万元</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="净资产" required>
						<el-input placeholder="" v-model="formData.netAssets">
							<template #suffix>万元</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="总资产" required>
						<el-input placeholder="" v-model="formData.totalAssets">
							<template #suffix>万元</template>
						</el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="固定资产">
						<el-input placeholder="" v-model="formData.fixedAssets">
							<template #suffix>万元</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="流动资产">
						<el-input placeholder="" v-model="formData.currentAssets">
							<template #suffix>万元</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="流动负债">
						<el-input placeholder="" v-model="formData.currentLiabilities">
							<template #suffix>万元</template>
						</el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="负债合计">
						<el-input placeholder="" v-model="formData.totalLiabilities">
							<template #suffix>万元</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="营业收入">
						<el-input placeholder="" v-model="formData.operatingRevenue">
							<template #suffix>万元</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="净利润">
						<el-input placeholder="" v-model="formData.netProfit">
							<template #suffix>万元</template>
						</el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="现金流量净额">
						<el-input placeholder="" v-model="formData.cashFlowsNet">
							<template #suffix>万元</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="主要财务指标">
						<el-input placeholder="" v-model="formData.mainFinancialMetrics"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>利率信息</h4>
			<jk-form>
				<tr>
					<jk-form-item label="净资产收益率">
						<el-input placeholder="" v-model="formData.roe">
							<template #suffix>%</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="总资产报酬率">
						<el-input placeholder="" v-model="formData.roa">
							<template #suffix>%</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="主营业务利润率">
						<el-input placeholder="" v-model="formData.grossMargin">
							<template #suffix>%</template>
						</el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="资产负债率">
						<el-input placeholder="" v-model="formData.debtRatio">
							<template #suffix>%</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="流动比率">
						<el-input placeholder="" v-model="formData.currentRatio">
							<template #suffix>%</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="速动比率">
						<el-input placeholder="" v-model="formData.quickRatio">
							<template #suffix>%</template>
						</el-input>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
	</el-drawer>
</template>

<script setup lang="jsx">
	import financialSheetApi from '@/api/bidDatabase/financialSheetApi'
	import moment from 'moment'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { useComDrawer } from '@/views/honor/js/useComDrawer'

	const tableData = ref([
		{ name: '注册资金', unit: '万元', field: 'registeredCapital' },
		{ name: '净资产', unit: '万元', field: 'netAssets' },
		{ name: '总资产', unit: '万元', field: 'totalAssets' },
		{ name: '固定资产', unit: '万元', field: 'fixedAssets' },
		{ name: '流动资产', unit: '万元', field: 'currentAssets' },
		{ name: '流动负债', unit: '万元', field: 'currentLiabilities' },
		{ name: '负债合计', unit: '万元', field: 'totalLiabilities' },
		{ name: '营业收入', unit: '万元', field: 'operatingRevenue' },
		{ name: '净利润', unit: '万元', field: 'netProfit' },
		{ name: '现金流量净额', unit: '万元', field: 'cashFlowsNet' },
		{ name: '主要财务指标', unit: '', field: 'mainFinancialMetrics' },
		{ name: '净资产收益率', unit: '%', field: 'roe' },
		{ name: '总资产报酬率', unit: '%', field: 'roa' },
		{ name: '主营业务利润率', unit: '%', field: 'grossMargin' },
		{ name: '资产负债率', unit: '%', field: 'debtRatio' },
		{ name: '流动比率', unit: '%', field: 'currentRatio' },
		{ name: '速动比率', unit: '%', field: 'quickRatio' }
	])

	const currentYear = new Date().getFullYear()
	const Columuns = ref([
		{
			label: '名称',
			prop: 'name'
		},
		{
			label: '单位',
			prop: 'unit'
		},
		{
			prop: 'fourAgo',
			renderHeader: () => currentYear - 4 + '年'
		},
		{
			prop: 'threeAgo',
			renderHeader: () => currentYear - 3 + '年'
		},
		{
			prop: 'twoAgo',
			renderHeader: () => currentYear - 2 + '年'
		},
		{
			label: '近3年平均值',
			prop: 'average'
		}
	])

	const form = ref({
		bidEndDate: moment().format('YYYY-MM-DD')
	})
	async function getSheetData() {
		let res = await financialSheetApi.page({
			bidEndDate: form.value.bidEndDate
		})
		if (res.code == 200) {
			res.data.records.forEach((item) => {
				if (item.year == currentYear - 4) {
					setTableData(item, 'fourAgo')
				} else if (item.year == currentYear - 3) {
					setTableData(item, 'threeAgo')
				} else if (item.year == currentYear - 2) {
					setTableData(item, 'twoAgo')
				}
			})
		}
	}
	function setTableData(item, yfield) {
		tableData.value.forEach((tableItem) => {
			tableItem[yfield] = item[tableItem.field]
		})
	}
	onMounted(() => {
		getSheetData()
	})
	const isFinance = ref(false)
	function toggleFinance() {
		isFinance.value = !isFinance.value
	}
	// 财务状况表
	const ColumnsFinance = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '年度',
			prop: 'year'
		},
		{
			label: '注册资金',
			prop: 'registeredCapital'
		},
		{
			label: '净资产',
			prop: 'netAssets'
		},
		{
			label: '总资产',
			prop: 'totalAssets'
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
						{(scope.row.status == '-1' || scope.row.status == 2) && (
							<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'edit')}>
								编辑
							</ElButton>
						)}
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')}>
							查看
						</ElButton>
						<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
							删除
						</ElButton>
					</div>
				)
			}
		}
	])
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const rules = [
		{ label: '年度', prop: 'year' },
		{ label: '注册资金', prop: 'registeredCapital' },
		{ label: '净资产', prop: 'netAssets' },
		{ label: '总资产', prop: 'totalAssets' }
	]
	const { tableRef, query, reset, drawer, actionType, formData, add, toEdit, save, resetInfo } = useComDrawer({
		form,
		rules,
		comApi: financialSheetApi,
		hasAttachments: true
	})
	const { del } = useDelete(financialSheetApi.delete, query)
</script>

<style scoped lang="scss">
	@import '@/style/printArea.scss';
</style>
