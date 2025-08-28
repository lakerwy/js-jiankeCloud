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
					<upload-excel style="margin-top: -2px" :on-success="handleSuccess" />
				</a-spin>
				<el-button type="primary" class="ml-3" @click="tool.DownloadTemplate(Columuns, '拨付明细')">下载模版</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			max-height="630"
			ref="tableRef"
			:columns="Columuns"
			:queryApi="disbursementApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
			show-summary
			:summary-method="
				(v) =>
					getSummary(
						v,
						['bfAmount', 'kkSum', 'kkManage', 'kkTax', 'kkSign', 'kkSignTax', 'kkOther'],
						formTotal
					)
			"
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea title="拨付明细" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>拨付信息</h4>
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
						<jk-form-item label="拨付日期">
							<el-date-picker
								format="YYYY-MM-DD"
								value-format="YYYY-MM-DD"
								v-model="formData.bfDate"
								type="date"
								placeholder="请选择日期"
							/>
						</jk-form-item>
						<jk-form-item label="拨付金额">
							<el-input-number :controls="false" v-model="formData.bfAmount"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="扣管理费">
							<el-input-number :controls="false" v-model="formData.kkManage"></el-input-number>
						</jk-form-item>
						<jk-form-item label="扣税差">
							<el-input-number :controls="false" v-model="formData.kkTax"></el-input-number>
						</jk-form-item>
						<jk-form-item label="扣签字费">
							<el-input-number :controls="false" v-model="formData.kkSign"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="扣签字费税差">
							<el-input-number :controls="false" v-model="formData.kkSignTax"></el-input-number>
						</jk-form-item>
						<jk-form-item label="其他扣款金额">
							<el-input-number :controls="false" v-model="formData.kkOther"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="其他扣款事项">
							<el-input
								type="textarea"
								:autosize="{ minRows: 2 }"
								placeholder=""
								v-model="formData.kkOtherContent"
							></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="扣款小计">
							<el-input disabled placeholder="" v-model="formData.kkSum"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
		<ArgListDialog ref="argListDialogRef" @success="query" />
	</div>
</template>

<script setup lang="jsx">
	import disbursementApi from '@/api/financial/disbursementApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { formatNumber } from '@/views/flw/customform/paymentOrder/fundCom'
	import { doImport, getSummary } from '@/views/financeManage/financial/financial'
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
			notExport: true
		},
		{
			label: '合同编码',
			prop: 'contractNo',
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
			width: 250
		},
		{
			label: '拨付日期',
			prop: 'bfDate'
		},
		{
			label: '拨付金额',
			prop: 'bfAmount'
		},
		{
			label: '扣款小计',
			prop: 'kkSum'
		},
		{
			label: '扣管理费',
			prop: 'kkManage'
		},
		{
			label: '扣税差',
			prop: 'kkTax'
		},
		{
			label: '扣签字费',
			prop: 'kkSign'
		},
		{
			label: '扣签字费税差',
			prop: 'kkSignTax'
		},
		// {
		// 	label: '扣职工薪酬',
		// 	prop: 'kkSalary'
		// },
		{
			label: '其他扣款金额',
			prop: 'kkOther'
		},
		{
			label: '其他扣款事项',
			prop: 'kkOtherContent'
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
		getPageTotal()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.getList(true)
		getPageTotal()
	}
	const { del } = useDelete(disbursementApi.delete, query)
	const formTotal = ref({})
	async function getPageTotal() {
		let ret = await disbursementApi.pageTotal(form)
		if (ret.code == 200) {
			formTotal.value = ret.data
		}
	}
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const formData = ref({})
	watch(
		() => formData.value,
		(val) => {
			let kkSum = 0
			if (val.kkManage) kkSum += val.kkManage
			if (val.kkTax) kkSum += val.kkTax
			if (val.kkSign) kkSum += val.kkSign
			if (val.kkSignTax) kkSum += val.kkSignTax
			// if (val.kkSalary) kkSum += val.kkSalary
			if (val.kkOther) kkSum += val.kkOther
			formData.value.kkSum = tool.NumberFormat(kkSum)
		},
		{ deep: true }
	)
	const drawer = ref(false)
	const actionType = ref()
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
			actionType.value == 'edit' ? await disbursementApi.edit(formDataFmt) : await disbursementApi.add(formDataFmt)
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
		拨付日期: 'bfDate',
		拨付金额: 'bfAmount',
		扣款小计: 'kkSum',
		扣管理费: 'kkManage',
		扣税差: 'kkTax',
		扣签字费: 'kkSign',
		扣签字费税差: 'kkSignTax',
		其他扣款金额: 'kkOther',
		其他扣款事项: 'kkOtherContent'
	}
	const loading = ref(false)
	async function handleSuccess({ header, results }) {
		loading.value = true
		await doImport(results, disbursementApi, mapObj)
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
		getPageTotal()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
