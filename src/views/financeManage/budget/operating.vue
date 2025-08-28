<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input placeholder="搜索预算单位名称" v-model="form.searchKey"></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button v-if="hasPerm('B-OPER')" type="primary" @click="add">新增</el-button>
				<a-spin :spinning="loading">
					<upload-excel style="margin-top: -2px" :on-success="handleSuccess" />
				</a-spin>
				<el-button type="primary" class="ml-3" @click="tool.DownloadTemplate(Columuns, '经营数据模板')"
					>下载模版</el-button
				>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="operatingApi.page"
			:queryParms="form"
			hasToExcel
			hasPage
		></JkNewTable>

		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea title="经营数据" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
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
						<jk-form-item label="截止月份">
							<el-date-picker
								format="YYYY-MM"
								value-format="YYYY-MM"
								v-model="formData.untilMonth"
								type="month"
								placeholder="选择月份"
							/>
						</jk-form-item>
						<jk-form-item label="新签合同额">
							<el-input-number
								:controls="false"
								v-model="formData.newContractAmount"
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
						<jk-form-item label="回款金额">
							<el-input-number :controls="false" v-model="formData.recAmount" placeholder="请输入"></el-input-number>
						</jk-form-item>
						<jk-form-item label="其他业务回款">
							<el-input-number
								:controls="false"
								v-model="formData.otherRecAmount"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="项目成本">
							<el-input-number
								:controls="false"
								v-model="projectCostAmount"
								disabled
								placeholder="自动计算"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="专业分包">
							<el-input-number :controls="false" v-model="formData.proSubAmount" placeholder="请输入"></el-input-number>
						</jk-form-item>
						<jk-form-item label="经营费">
							<el-input-number
								:controls="false"
								v-model="formData.operatingAmount"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="劳务分包">
							<el-input-number
								:controls="false"
								v-model="formData.laborSubAmount"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="部门费用小计">
							<el-input-number
								:controls="false"
								v-model="deptFeeAmount"
								disabled
								placeholder="自动计算"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="人力成本">
							<el-input-number :controls="false" v-model="formData.laborCost" placeholder="请输入"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="招待费">
							<el-input-number :controls="false" v-model="formData.enterAmount" placeholder="请输入"></el-input-number>
						</jk-form-item>
						<jk-form-item label="交通费">
							<el-input-number
								:controls="false"
								v-model="formData.trafficAmount"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="评审费、中标服务费">
							<el-input-number :controls="false" v-model="formData.eabAmount" placeholder="请输入"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="办公费及其他">
							<el-input-number :controls="false" v-model="formData.officeAmount" placeholder="请输入"></el-input-number>
						</jk-form-item>
						<jk-form-item label="集团管理费">
							<el-input-number
								:controls="false"
								v-model="formData.jtManageAmount"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
						<jk-form-item label="财务费用">
							<el-input-number
								:controls="false"
								v-model="formData.financialAmount"
								placeholder="请输入"
							></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="税费支出">
							<el-input-number :controls="false" v-model="formData.taxAmount" placeholder="请输入"></el-input-number>
						</jk-form-item>
						<jk-form-item label="经营结余">
							<el-input-number
								:controls="false"
								v-model="operatingRestAmount"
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
	import operatingApi from '@/api/finance/operatingApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { formatNumber } from '@/views/flw/customform/paymentOrder/fundCom'

	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))

	// -----------------------检索部分--------------------------
	const form = reactive({
		searchKey: ''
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
			label: '截止月份',
			prop: 'untilMonth',
			fixed: 'left'
		},
		{
			label: '新签合同金额',
			prop: 'newContractAmount',
			fixed: 'left'
		},
		{
			label: '产值金额',
			prop: 'productAmount'
			// render: (h, scope) => {
			// 	return scope.row.productAmount ? formatNumber(scope.row.productAmount) : 0
			// }
		},
		{
			label: '回款金额',
			prop: 'recAmount'
		},
		{
			label: '其他业务回款',
			prop: 'otherRecAmount'
		},
		{
			label: '项目成本',
			prop: 'projectCost'
		},
		{
			label: '专业分包',
			prop: 'proSubAmount'
		},
		{
			label: '经营费',
			prop: 'operatingAmount'
		},
		{
			label: '劳务分包',
			prop: 'laborSubAmount'
		},
		{
			label: '部门费用小计',
			prop: 'deptFeeAmount'
		},
		{
			label: '人力成本',
			prop: 'laborCost'
		},
		{
			label: '招待费',
			prop: 'enterAmount'
		},
		{
			label: '交通费',
			prop: 'trafficAmount'
		},

		{
			label: '评审费、中标服务费',
			prop: 'eabAmount'
		},
		{
			label: '办公费及其他',
			prop: 'officeAmount'
		},
		{
			label: '集团管理费',
			prop: 'jtManageAmount'
		},
		{
			label: '财务费用',
			prop: 'financialAmount'
		},
		{
			label: '税费支出',
			prop: 'taxAmount'
		},
		{
			label: '经营结余',
			prop: 'operatingRest'
		},

		{
			label: '操作',
			prop: 'controls',
			width: 160,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return hasPerm('B-OPER') ? (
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

	const { del } = useDelete(operatingApi.delete, query)

	// 项目成本 formData.value.projectCost
	const projectCostAmount = computed(() => {
		let amount = formData.value.proSubAmount + formData.value.operatingAmount + formData.value.laborSubAmount

		return tool.roundToFixed(amount)
	})

	// 部门费用小计 formData.value.deptFeeAmount
	const deptFeeAmount = computed(() => {
		let amount =
			formData.value.laborCost +
			formData.value.enterAmount +
			formData.value.trafficAmount +
			formData.value.eabAmount +
			formData.value.officeAmount

		return tool.roundToFixed(amount)
	})

	// 经营结余 formData.value.operatingRest
	const operatingRestAmount = computed(() => {
		let amount =
			formData.value.recAmount -
			projectCostAmount.value -
			deptFeeAmount.value -
			formData.value.jtManageAmount -
			formData.value.financialAmount -
			formData.value.taxAmount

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

		formDataFmt.projectCost = projectCostAmount.value
		formDataFmt.deptFeeAmount = deptFeeAmount.value
		formDataFmt.operatingRest = operatingRestAmount.value

		const ret = actionType.value == 'edit' ? await operatingApi.edit(formDataFmt) : await operatingApi.add(formDataFmt)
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
		截止月份: 'untilMonth',
		新签合同金额: 'newContractAmount',
		产值金额: 'productAmount',
		回款金额: 'recAmount',
		其他业务回款: 'otherRecAmount',
		项目成本: 'projectCost',
		专业分包: 'proSubAmount',
		经营费: 'operatingAmount',
		劳务分包: 'laborSubAmount',
		部门费用小计: 'deptFeeAmount',
		人力成本: 'laborCost',
		招待费: 'enterAmount',
		交通费: 'trafficAmount',
		'评审费、中标服务费': 'eabAmount',
		办公费及其他: 'officeAmount',
		集团管理费: 'jtManageAmount',
		财务费用: 'financialAmount',
		税费支出: 'taxAmount',
		经营结余: 'operatingRest'
	}
	const loading = ref(false)
	async function handleSuccess({ header, results }) {
		loading.value = true

		results = results.map((item) => {
			item['截止月份'] = item['截止月份'] ? moment(item['截止月份']).format('YYYY-MM') : ''
			return item
		})

		await tool.doImport(results, operatingApi, mapObj, '经营数据', 'importData')
		query()
		loading.value = false
	}
	/*---------excel导入结束----------*/
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
