<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="">
				<TimeRangePicker v-model="form.startBfDate" v-model:To="form.endBfDate" />
			</el-form-item>
			<el-form-item label="">
				<el-select
					class="item-serial"
					value-key="id"
					remote
					clearable
					filterable
					:remote-method="fetchHeTong"
					v-model="form.contractNo"
					placeholder="下拉搜索合同编码"
				>
					<el-option
						v-for="(item, index) in htOptions"
						:key="index"
						:label="item.contractNo"
						:value="item.contractNo"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<a-spin :spinning="loading">
					<upload-excel style="margin-top: -2px" :on-success="handleSuccess" multipleHeader />
				</a-spin>
				<el-button type="primary" class="ml-3" @click="tool.DownloadTemplate(Columuns, '生产院')">下载模版</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			max-height="630"
			ref="tableRef"
			:columns="Columuns"
			:queryApi="productInsApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea title="生产院" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>基础信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="合同编码">
							<el-select
								class="item-serial"
								value-key="id"
								placeholder=""
								remote
								clearable
								filterable
								:remote-method="fetchHeTong"
								v-model="formData.contractNo"
								@change="
									(val) => {
										formData.contractNo = val.contractNo
										formData.contractId = val.id
									}
								"
							>
								<el-option
									v-for="(item, index) in htOptions"
									:key="index"
									:label="item.contractNo"
									:value="item"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="支付日期">
							<el-date-picker
								format="YYYY-MM-DD"
								value-format="YYYY-MM-DD"
								v-model="formData.bfDate"
								type="date"
								placeholder="请选择日期"
							/>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="拨付合计">
							<el-input-number :controls="false" v-model="formData.bfTotal" disabled></el-input-number>
						</jk-form-item>
						<jk-form-item label="集团管理费">
							<el-input-number :controls="false" v-model="formData.jtManage"></el-input-number>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>外部产值及付款</h4>
				<jk-form>
					<tr>
						<jk-form-item label="本次应付外部产值">
							<el-input-number :controls="false" v-model="formData.bfOutput"></el-input-number>
						</jk-form-item>
						<jk-form-item label="扣管理费">
							<el-input-number :controls="false" v-model="formData.outputKManage"></el-input-number>
						</jk-form-item>
						<jk-form-item label="扣税差">
							<el-input-number :controls="false" v-model="formData.outputKTax"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="扣签字费">
							<el-input-number :controls="false" v-model="formData.outputKSign"></el-input-number>
						</jk-form-item>
						<jk-form-item label="实付金额">
							<el-input-number :controls="false" v-model="formData.outputRealPay"></el-input-number>
						</jk-form-item>
						<jk-form-item label="未付金额">
							<el-input-number :controls="false" v-model="formData.outputNoPay" disabled></el-input-number>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>经营费及付款</h4>
				<jk-form>
					<tr>
						<jk-form-item label="本次应付经营费">
							<el-input-number :controls="false" v-model="formData.bfExpense"></el-input-number>
						</jk-form-item>
						<jk-form-item label="扣税差">
							<el-input-number :controls="false" v-model="formData.expenseKTax"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="实付金额">
							<el-input-number :controls="false" v-model="formData.expenseRealPay"></el-input-number>
						</jk-form-item>
						<jk-form-item label="未付金额">
							<el-input-number :controls="false" v-model="formData.expenseNoPay" disabled></el-input-number>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>分包及付款</h4>
				<jk-form>
					<tr>
						<jk-form-item label="本次应付分包">
							<el-input-number :controls="false" v-model="formData.bfSub"></el-input-number>
						</jk-form-item>
						<jk-form-item label="扣税差">
							<el-input-number :controls="false" v-model="formData.subKTax"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="实付金额">
							<el-input-number :controls="false" v-model="formData.subRealPay"></el-input-number>
						</jk-form-item>
						<jk-form-item label="未付金额">
							<el-input-number :controls="false" v-model="formData.subNoPay" disabled></el-input-number>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>劳务费</h4>
				<jk-form>
					<tr>
						<jk-form-item label="本次应付劳务费">
							<el-input-number :controls="false" v-model="formData.bfLabor"></el-input-number>
						</jk-form-item>
						<jk-form-item label="扣税差">
							<el-input-number :controls="false" v-model="formData.laborKTax"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="实付金额">
							<el-input-number :controls="false" v-model="formData.laborRealPay"></el-input-number>
						</jk-form-item>
						<jk-form-item label="未付金额">
							<el-input-number :controls="false" v-model="formData.laborNoPay" disabled></el-input-number>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>其他扣款</h4>
				<jk-form>
					<tr>
						<jk-form-item label="其他扣款">
							<el-input-number :controls="false" v-model="formData.kkOther"></el-input-number>
						</jk-form-item>
						<jk-form-item label="其他扣款事项">
							<el-input
								type="textarea"
								:autosize="{ minRows: 2 }"
								placeholder=""
								v-model="formData.kkOtherContent"
							></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
		<ArgListDialog ref="argListDialogRef" @success="query" />
	</div>
</template>

<script setup lang="jsx">
	import productInsApi from '@/api/financial/productInsApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { doImport, errorListAlert, getSummary } from '@/views/financeManage/financial/financial'
	import hetongApi from '@/api/crm/hetongApi'
	import ArgListDialog from '@/views/projectLedger/component/ArgListDialog.vue'

	const argListDialogRef = ref()
	async function toDetail(row, type) {
		argListDialogRef.value.open(row, type)
	}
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
			fixed: 'left',
			notExport: true
		},
		{
			label: '合同编码',
			prop: 'contractNo',
			fixed: 'left',
			width: 100,
			render: (h, scope) => {
				return (
					<el-text type="primary" class="cursor-pointer" onClick={() => toDetail(scope.row, 'see')}>
						{scope.row.contractNo}
					</el-text>
				)
			}
		},
		{
			label: '合同名称',
			prop: 'contractName',
			fixed: 'left',
			width: 250
		},
		{
			label: '支付日期',
			prop: 'bfDate',
			fixed: 'left',
			width: 100
		},
		{
			label: '拨付合计',
			prop: 'bfTotal',
			width: 100
		},
		{
			label: '集团管理费',
			prop: 'jtManage',
			width: 100
		},
		{
			label: '外部产值及付款',
			align: 'center',
			child: [
				{
					label: '本次应付外部产值',
					prop: 'bfOutput',
					width: 100
				},
				{
					label: '扣管理费',
					prop: 'outputKManage',
					width: 100
				},
				{
					label: '扣税差',
					prop: 'outputKTax',
					width: 100
				},
				{
					label: '扣签字费',
					prop: 'outputKSign',
					width: 100
				},
				{
					label: '实付金额',
					prop: 'outputRealPay',
					width: 100
				},
				{
					label: '未付金额',
					prop: 'outputNoPay',
					width: 100
				}
			]
		},
		{
			label: '经营费及付款',
			align: 'center',
			child: [
				{
					label: '本次应付经营费',
					prop: 'bfExpense',
					width: 100
				},
				{
					label: '扣税差',
					prop: 'expenseKTax',
					width: 100
				},
				{
					label: '实付金额',
					prop: 'expenseRealPay',
					width: 100
				},
				{
					label: '未付金额',
					prop: 'expenseNoPay',
					width: 100
				}
			]
		},
		{
			label: '分包及付款',
			align: 'center',
			child: [
				{
					label: '本次应付分包',
					prop: 'bfSub',
					width: 110
				},
				{
					label: '扣税差',
					prop: 'subKTax',
					width: 100
				},
				{
					label: '实付金额',
					prop: 'subRealPay',
					width: 100
				},
				{
					label: '未付金额',
					prop: 'subNoPay',
					width: 100
				}
			]
		},
		{
			label: '劳务费',
			align: 'center',
			child: [
				{
					label: '本次应付劳务费',
					prop: 'bfLabor',
					width: 110
				},
				{
					label: '扣税差',
					prop: 'laborKTax',
					width: 100
				},
				{
					label: '实付金额',
					prop: 'laborRealPay',
					width: 100
				},
				{
					label: '未付金额',
					prop: 'laborNoPay',
					width: 100
				}
			]
		},
		{
			label: '其他扣款',
			prop: 'kkOther',
			fixed: 'right',
			width: 100
		},
		{
			label: '其他扣款事项',
			prop: 'kkOtherContent',
			fixed: 'right',
			width: 110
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
	const { del } = useDelete(productInsApi.delete, query)
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	watch(
		() => formData.value,
		(val) => {
			let outputNoPay = 0,
				expenseNoPay = 0,
				subNoPay = 0,
				laborNoPay = 0,
				bfTotal = 0
			if (formData.value.outputRealPay) bfTotal += formData.value.outputRealPay
			if (formData.value.expenseRealPay) bfTotal += formData.value.expenseRealPay
			if (formData.value.subRealPay) bfTotal += formData.value.subRealPay
			if (formData.value.laborRealPay) bfTotal += formData.value.laborRealPay
			formData.value.bfTotal = tool.NumberFormat(bfTotal)
			if (formData.value.bfOutput) {
				outputNoPay = formData.value.bfOutput
				if (formData.value.outputKManage) outputNoPay -= formData.value.outputKManage
				if (formData.value.outputKTax) outputNoPay -= formData.value.outputKTax
				if (formData.value.outputKSign) outputNoPay -= formData.value.outputKSign
				if (formData.value.outputRealPay) outputNoPay -= formData.value.outputRealPay
			}
			formData.value.outputNoPay = tool.NumberFormat(outputNoPay)
			if (formData.value.bfExpense) {
				expenseNoPay = formData.value.bfExpense
				if (formData.value.expenseKTax) expenseNoPay -= formData.value.expenseKTax
				if (formData.value.expenseRealPay) expenseNoPay -= formData.value.expenseRealPay
			}
			formData.value.expenseNoPay = tool.NumberFormat(expenseNoPay)
			if (formData.value.bfSub) {
				subNoPay = formData.value.bfSub
				if (formData.value.subKTax) subNoPay -= formData.value.subKTax
				if (formData.value.subRealPay) subNoPay -= formData.value.subRealPay
			}
			formData.value.subNoPay = tool.NumberFormat(subNoPay)
			if (formData.value.bfLabor) {
				laborNoPay = formData.value.bfLabor
				if (formData.value.laborKTax) laborNoPay -= formData.value.laborKTax
				if (formData.value.laborRealPay) laborNoPay -= formData.value.laborRealPay
			}
			formData.value.laborNoPay = tool.NumberFormat(laborNoPay)
		},
		{ deep: true }
	)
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
	const rules = []
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret =
			actionType.value == 'edit' ? await productInsApi.edit(formDataFmt) : await productInsApi.add(formDataFmt)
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
	// excel导入
	const mapObj = {
		合同编码: 'contractNo',
		支付日期: 'bfDate',
		拨付合计: 'bfTotal',
		集团管理费: 'jtManage',
		'外部产值及付款-本次应付外部产值': 'bfOutput',
		'外部产值及付款-扣管理费': 'outputKManage',
		'外部产值及付款-扣税差': 'outputKTax',
		'外部产值及付款-扣签字费': 'outputKSign',
		'外部产值及付款-实付金额': 'outputRealPay',
		'外部产值及付款-未付金额': 'outputNoPay',
		'经营费及付款-本次应付经营费': 'bfExpense',
		'经营费及付款-扣税差': 'expenseKTax',
		'经营费及付款-实付金额': 'expenseRealPay',
		'经营费及付款-未付金额': 'expenseNoPay',
		'分包及付款-本次应付分包': 'bfSub',
		'分包及付款-扣税差': 'subKTax',
		'分包及付款-实付金额': 'subRealPay',
		'分包及付款-未付金额': 'subNoPay',
		'劳务费-本次应付劳务费': 'bfLabor',
		'劳务费-扣税差': 'laborKTax',
		'劳务费-实付金额': 'laborRealPay',
		'劳务费-未付金额': 'laborNoPay',
		其他扣款: 'kkOther',
		其他扣款事项: 'kkOtherContent'
	}
	const loading = ref(false)
	async function handleSuccess({ header, results }) {
		loading.value = true
		let data = tool.parsedExcelData(results, 2)
		let tableData = tool.transferExcelData(mapObj, data)
		let res = await productInsApi.doImport({
			importList: tableData
		})
		if (res.code == 200) {
			if (res.data.resultList?.length) {
				await errorListAlert(res.data.resultList, '生产院')
			} else {
				Swall('success', '导入成功')
			}
		} else {
			Swall('error', res.msg || '参数格式错误')
		}
		query()
		loading.value = false
	}
	/*---------excel导入结束----------*/
	const htOptions = ref([])
	async function fetchHeTong(query) {
		const ret = await hetongApi.page({
			searchKey: query || undefined,
			size: 10,
			current: 1,
			status: 1
		})
		htOptions.value = ret.data.records
	}
	onBeforeMount(() => {
		fetchHeTong()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
