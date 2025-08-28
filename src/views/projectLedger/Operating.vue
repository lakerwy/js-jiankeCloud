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
			:queryApi="OperatingApi.page"
			:queryParms="form"
			hasPage
			:headerWidthObj="{ 9: 30 }"
			@row-click="(row) => getViewTable(row)"
		></JkNewTable>
		<el-tabs model-value="first">
			<el-tab-pane label="经营费拨付明细" name="first">
				<JkNewTable
					ref="tableDetailRef"
					:columns="ColumnA"
					:queryApi="OperatingApi.getPisListByHtId"
					:queryParms="formDetail"
					noQuery
				></JkNewTable>
			</el-tab-pane>
		</el-tabs>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea
				title="项目合同经营费用登记"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="合同名称" required>
							<el-select
								value-key="id"
								placeholder=""
								remote
								size="large"
								clearable
								filterable
								:filter-method="fetchHeTong"
								v-model="formData.contractName"
								style="width: 100%"
								@change="setItems"
							>
								<el-option
									v-for="(item, index) in htOptions"
									:key="index"
									:label="item.projectName"
									:value="item"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="合同编号">
							<el-input placeholder="" v-model="formData.contractNo" disabled></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="项目类型">
							<el-input placeholder="" v-model="formData.bizPrjType" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="项目地点">
							<el-input placeholder="" v-model="formData.bizPrjLocation" disabled></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="合同类型">
							<el-input placeholder="" v-model="formData.contractType" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="项目来源">
							<el-input placeholder="" v-model="formData.bizPrjHead" disabled></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="合同总额">
							<el-input placeholder="" v-model="formData.contractSumAmount" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="建科所占金额">
							<el-input placeholder="" v-model="formData.contractAmount" disabled></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>经营费 Operating Expenses</h4>
				<jk-form>
					<tr>
						<jk-form-item label="经营费比例(%)">
							<el-input-number :controls="false" v-model="formData.oemRate"></el-input-number>
						</jk-form-item>
						<jk-form-item label="应收经营费总金额(元)">
							<el-input-number :controls="false" v-model="formData.oemTotalAmount"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="累计结算金额(元)">
							<el-input-number :controls="false" v-model="formData.oemSettleAmount"></el-input-number>
						</jk-form-item>
						<jk-form-item label="累计付款金额(元)">
							<el-input-number :controls="false" v-model="formData.oemPayAmount"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="附件">
							<XnNewUpload v-model="formData.oemAttach"></XnNewUpload>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注">
							<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.oemMemo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import OperatingApi from '@/api/projectLedger/OperatingApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import hetongApi from '@/api/crm/hetongApi'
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
			label: '经营费比例',
			prop: 'oemRate'
		},
		{
			label: '经营费总金额（元）',
			prop: 'oemTotalAmount'
		},
		{
			label: '经营费累计付款金额（元）',
			prop: 'oemPayAmount'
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
	const { del } = useDelete(OperatingApi.delete, query)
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
	const rules = [{ label: '合同名称', prop: 'contractName' }]
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret = actionType.value == 'edit' ? await OperatingApi.edit(formDataFmt) : await OperatingApi.add(formDataFmt)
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
	const htOptions = ref([])
	async function fetchHeTong(query) {
		const ret = await hetongApi.page({
			searchKey: query || '',
			size: 10,
			current: 1,
			status: 1
		})
		if (ret.code == 200) {
			htOptions.value = ret.data.records
		}
	}
	function setItems(item) {
		nextTick(() => {
			formData.value.hetongId = item.id
			formData.value.contractName = item.projectName
			formData.value.contractNo = item.contractNo
			formData.value.bizPrjType = item.bizProjectType
			formData.value.bizPrjLocation = item.bizProjectLocation
			formData.value.contractType = item.contractType
			formData.value.bizPrjHead = item.bizPrjHead
			formData.value.contractSumAmount = item.sumAmount
			formData.value.contractAmount = item.contractAmount
		})
	}
	onMounted(() => {
		fetchHeTong()
	})
	// -----------------------经营费拨付明细--------------------------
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
