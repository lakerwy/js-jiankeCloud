<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input placeholder="搜索预算单位名称" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="">
				<TimeStartEnd
					type="month"
					valueFormat="YYYY-MM"
					v-model:startTime="form.startTime"
					v-model:endTime="form.endTime"
				/>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button v-if="hasPerm('B-ORG')" type="primary" @click="add">新增</el-button>
				<a-spin :spinning="loading">
					<upload-excel style="margin-top: -2px" :on-success="handleSuccess" />
				</a-spin>
				<el-button type="primary" class="ml-3" @click="tool.DownloadTemplate(Columuns, '各单位预算数据模板')"
					>下载模版</el-button
				>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="orgDataApi.page"
			:queryParms="form"
			hasToExcel
			hasPage
		></JkNewTable>

		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea title="各单位预算数据" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>基础信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="预算单位" required>
							<el-select
								value-key="id"
								clearable
								filterable
								v-model="formData.orgName"
								placeholder="请选择部门"
								@change="
									(v) => {
										formData.orgId = v.id
										formData.orgName = v.name
									}
								"
							>
								<el-option
									v-for="item in alldeptDictionary"
									:key="item.id"
									:label="item.name"
									:value="item"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="开始月份">
							<el-date-picker
								format="YYYY-MM"
								value-format="YYYY-MM"
								v-model="formData.startMonth"
								type="month"
								placeholder="选择月份"
							/>
						</jk-form-item>
						<jk-form-item label="合同金额">
							<el-input-number
								:controls="false"
								v-model="formData.contractAmount"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="产值金额">
							<el-input-number
								:controls="false"
								v-model="formData.productAmount"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="收入总额">
							<el-input-number
								:controls="false"
								v-model="incomeAmount"
								disabled
								placeholder="自动计算"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="自营收入">
							<el-input-number :controls="false" v-model="formData.selfIncome" placeholder="请输入"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="合作收入">
							<el-input-number :controls="false" v-model="formData.coopIncome" placeholder="请输入"></el-input-number>
						</jk-form-item>
						<jk-form-item label="其他业务收入">
							<el-input-number :controls="false" v-model="formData.otherIncome" placeholder="请输入"></el-input-number>
						</jk-form-item>
						<jk-form-item label="成本总额">
							<el-input-number
								:controls="false"
								v-model="costTotalAmount"
								disabled
								placeholder="自动计算"
							></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="外部成本1">
							<el-input-number
								:controls="false"
								v-model="formData.externalCost1"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="外部成本2">
							<el-input-number
								:controls="false"
								v-model="formData.externalCost2"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="人力成本1">
							<el-input-number :controls="false" v-model="formData.laborCost1" placeholder="请输入"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="招待费1">
							<el-input-number :controls="false" v-model="formData.enterAmount1" placeholder="请输入"></el-input-number>
						</jk-form-item>
						<jk-form-item label="交通费">
							<el-input-number
								:controls="false"
								v-model="formData.trafficAmount1"
								placeholder="自动计算"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="评审费、中标服务费">
							<el-input-number :controls="false" v-model="formData.eabAmount1" placeholder="请输入"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="办公费及其他1">
							<el-input-number
								:controls="false"
								v-model="formData.officeAmount1"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="集团管理费">
							<el-input-number
								:controls="false"
								v-model="formData.jtManageAmount"
								placeholder="自动计算"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="税费">
							<el-input-number :controls="false" v-model="formData.taxAmount" placeholder="请输入"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="经营利润">
							<el-input-number
								:controls="false"
								v-model="operatingProfitAmount"
								disabled
								placeholder="自动计算"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="管理费用">
							<el-input-number
								:controls="false"
								v-model="manageAmount"
								disabled
								placeholder="自动计算"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="交通费">
							<el-input-number
								:controls="false"
								v-model="formData.trafficAmount2"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="招待费2">
							<el-input-number :controls="false" v-model="formData.enterAmount2" placeholder="请输入"></el-input-number>
						</jk-form-item>
						<jk-form-item label="评审及中标服务费">
							<el-input-number :controls="false" v-model="formData.eabAmount2" placeholder="请输入"></el-input-number>
						</jk-form-item>
						<jk-form-item label="办公费及其他2">
							<el-input-number
								:controls="false"
								v-model="formData.officeAmount2"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="人力成本2">
							<el-input-number :controls="false" v-model="formData.laborCost2" placeholder="请输入"></el-input-number>
						</jk-form-item>
						<jk-form-item label="财务费用">
							<el-input-number
								:controls="false"
								v-model="formData.financialAmount"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="利润总额">
							<el-input-number
								:controls="false"
								v-model="profitTotalAmount"
								disabled
								placeholder="自动计算"
							></el-input-number>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import orgDataApi from '@/api/finance/orgDataApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { formatNumber } from '@/views/flw/customform/paymentOrder/fundCom'

	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))

	// -----------------------检索部分--------------------------
	const form = reactive({
		searchKey: '',
		startTime: '',
		endTime: ''
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			fixed: 'left',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '预算单位',
			prop: 'orgName',
			fixed: 'left',
			showOverflowTooltip: true,
			width: 200
		},
		{
			label: '开始月份',
			prop: 'startMonth',
			fixed: 'left'
		},
		{
			label: '合同金额',
			prop: 'contractAmount',
			fixed: 'left'
		},
		{
			label: '产值金额',
			prop: 'productAmount',
			fixed: 'left'
			// render: (h, scope) => {
			// 	return scope.row.productAmount ? formatNumber(scope.row.productAmount) : 0
			// }
		},
		{
			label: '收入总额',
			prop: 'incomeTotal'
		},
		{
			label: '自营收入',
			prop: 'selfIncome'
		},
		{
			label: '合作收入',
			prop: 'coopIncome'
		},
		{
			label: '其他业务收入',
			prop: 'otherIncome'
		},
		{
			label: '成本总额',
			prop: 'costTotal'
		},
		{
			label: '外部成本1',
			prop: 'externalCost1'
		},
		{
			label: '外部成本2',
			prop: 'externalCost2'
		},
		{
			label: '人力成本1',
			prop: 'laborCost1'
		},
		{
			label: '招待费1',
			prop: 'enterAmount1'
		},
		{
			label: '交通费1',
			prop: 'trafficAmount1'
		},
		{
			label: '评审费、中标服务费',
			prop: 'eabAmount1'
		},
		{
			label: '办公费及其他1',
			prop: 'officeAmount1'
		},
		{
			label: '集团管理费',
			prop: 'jtManageAmount'
		},
		{
			label: '税费',
			prop: 'taxAmount'
		},
		{
			label: '经营利润',
			prop: 'operatingProfit'
		},
		{
			label: '管理费用',
			prop: 'manageAmount'
		},
		{
			label: '交通费2',
			prop: 'trafficAmount2'
		},
		{
			label: '招待费2',
			prop: 'enterAmount2'
		},
		{
			label: '评审及中标服务费',
			prop: 'eabAmount2'
		},
		{
			label: '办公费及其他2',
			prop: 'officeAmount2'
		},
		{
			label: '人力成本2',
			prop: 'laborCost2'
		},
		{
			label: '财务费用',
			prop: 'financialAmount'
		},
		{
			label: '利润总额',
			prop: 'profitTotal'
		},

		{
			label: '操作',
			prop: 'controls',
			width: 160,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return hasPerm('B-ORG') ? (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'edit')}>
							编辑
						</ElButton>
						<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
							删除
						</ElButton>
					</div>
				) : (
					''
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

	const { del } = useDelete(orgDataApi.delete, query)

	// 收入总额 formData.value.incomeTotal
	const incomeAmount = computed(() => {
		let amount = formData.value.selfIncome + formData.value.coopIncome + formData.value.otherIncome
		return tool.roundToFixed(amount)
	})

	// 成本总额 formData.value.costTotal
	const costTotalAmount = computed(() => {
		let amount =
			formData.value.externalCost1 +
			formData.value.externalCost2 +
			formData.value.laborCost1 +
			formData.value.enterAmount1 +
			formData.value.trafficAmount1 +
			formData.value.eabAmount1 +
			formData.value.officeAmount1
		return tool.roundToFixed(amount)
	})

	// 经营利润 formData.value.operatingProfit
	const operatingProfitAmount = computed(() => {
		let amount = incomeAmount.value - costTotalAmount.value - formData.value.jtManageAmount - formData.value.taxAmount
		return tool.roundToFixed(amount)
	})

	// 管理费用 	formData.value.manageAmount
	const manageAmount = computed(() => {
		let amount =
			formData.value.trafficAmount2 +
			formData.value.enterAmount2 +
			formData.value.eabAmount2 +
			formData.value.officeAmount2 +
			formData.value.laborCost2 +
			formData.value.financialAmount
		return tool.roundToFixed(amount)
	})

	// 利润总额 formData.value.profitTotal
	const profitTotalAmount = computed(() => {
		let amount = operatingProfitAmount.value - manageAmount.value
		return tool.roundToFixed(amount)
	})
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = 'add'
		drawer.value = true
	}
	async function toEdit(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
	}
	const rules = [{ prop: 'orgName', label: '预算单位' }]
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}

		formDataFmt.incomeTotal = incomeAmount.value
		formDataFmt.costTotal = costTotalAmount.value
		formDataFmt.operatingProfit = operatingProfitAmount.value
		formDataFmt.manageAmount = manageAmount.value
		formDataFmt.profitTotal = profitTotalAmount.value

		const ret = actionType.value == 'edit' ? await orgDataApi.edit(formDataFmt) : await orgDataApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	// -----------------------抽屉部分结束--------------------------
	// -----------------------抽屉部分结束--------------------------
	// excel导入
	const mapObj = {
		预算单位: 'orgName',
		开始月份: 'startMonth',
		合同金额: 'contractAmount',
		产值金额: 'productAmount',
		收入总额: 'incomeTotal',
		自营收入: 'selfIncome',
		合作收入: 'coopIncome',
		其他业务收入: 'otherIncome',
		成本总额: 'costTotal',
		外部成本1: 'externalCost1',
		外部成本2: 'externalCost2',
		人力成本1: 'laborCost1',
		招待费1: 'enterAmount1',
		交通费1: 'trafficAmount1',
		'评审费、中标服务费': 'eabAmount1',
		办公费及其他1: 'officeAmount1',
		集团管理费: 'jtManageAmount',
		税费: 'taxAmount',
		经营利润: 'operatingProfit',
		管理费用: 'manageAmount',
		交通费2: 'trafficAmount2',
		招待费2: 'enterAmount2',
		评审及中标服务费: 'eabAmount2',
		办公费及其他2: 'officeAmount2',
		人力成本2: 'laborCost2',
		财务费用: 'financialAmount',
		利润总额: 'profitTotal'
	}
	const loading = ref(false)
	async function handleSuccess({ header, results }) {
		loading.value = true

		results = results.map((item) => {
			item['开始月份'] = item['开始月份'] ? moment(item['开始月份']).format('YYYY-MM') : ''
			return item
		})

		console.log('results', results)
		await tool.doImport(results, orgDataApi, mapObj, '各单位预算数据', 'importData')
		query()
		loading.value = false
	}
	/*---------excel导入结束----------*/
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
