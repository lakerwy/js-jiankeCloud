<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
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
				<el-select placeholder="全部项目类型" clearable v-model="form.bizProjectType">
					<el-option
						v-for="item in projectTypeOption"
						:key="item.id"
						:label="item.label"
						:value="item.label"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="">
				<el-select placeholder="全部责任单位" clearable filterable v-model="form.companyOrDepartment">
					<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.name"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="">
				<el-select placeholder="全部经营部门" clearable filterable v-model="form.manageDept">
					<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.name"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="productInsApi.pageList"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea
				title="项目收支明细表"
				type="work"
				noBtns
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>合同信息</h4>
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
						<jk-form-item label="合同名称">
							<el-input v-model="formData.projectName"></el-input>
						</jk-form-item>
						<jk-form-item label="项目类型">
							<el-input v-model="formData.bizProjectType"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="甲方">
							<el-input v-model="formData.counterparty"></el-input>
						</jk-form-item>
						<jk-form-item label="乙方">
							<el-input v-model="formData.secondparty"></el-input>
						</jk-form-item>
						<jk-form-item label="经营部门">
							<el-input v-model="formData.manageDept"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="责任单位">
							<el-input v-model="formData.companyOrDepartment"></el-input>
						</jk-form-item>
						<jk-form-item label="单位负责人">
							<el-input v-model="formData.owner"></el-input>
						</jk-form-item>
						<jk-form-item label="合同总额">
							<el-input v-model="formData.sumAmount"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="建科所占额">
							<el-input v-model="formData.contractAmount"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>收支明细</h4>
				<jk-form>
					<tr>
						<jk-form-item label="开票金额">
							<el-input v-model="formData.invoiceTotal"></el-input>
						</jk-form-item>
						<jk-form-item label="项目回款">
							<el-input v-model="formData.ppcTotal"></el-input>
						</jk-form-item>
						<jk-form-item label="拨付金额">
							<el-input v-model="formData.dbdTotal"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="扣管理费">
							<el-input v-model="formData.kmanageTotal"></el-input>
						</jk-form-item>
						<jk-form-item label="扣税差">
							<el-input v-model="formData.ktaxTotal"></el-input>
						</jk-form-item>
						<jk-form-item label="扣派驻人员工资">
							<el-input v-model="formData.kgzTotal"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="扣签字费">
							<el-input v-model="formData.ksignTotal"></el-input>
						</jk-form-item>
						<jk-form-item label="扣签字费税差">
							<el-input v-model="formData.ksignTaxTotal"></el-input>
						</jk-form-item>
						<jk-form-item label="扣职工薪酬">
							<el-input v-model="formData.ksalaryTotal"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="其他扣款事项">
							<el-input v-model="formData.kotherContentTotal"></el-input>
						</jk-form-item>
						<jk-form-item label="项目资金余额">
							<el-input v-model="formData.balanceTotal"></el-input>
						</jk-form-item>
						<jk-form-item label="应收账款">
							<el-input v-model="formData.ysTotal"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="转入管理费">
							<el-input v-model="formData.inManageTotal"></el-input>
						</jk-form-item>
						<jk-form-item label="转入签字费">
							<el-input v-model="formData.inSignTotal"></el-input>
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
	import { doImport, getSummary } from '@/views/financeManage/financial/financial'
	import hetongApi from '@/api/crm/hetongApi'
	import { projectTypeOption } from '@/utils/constants'
	import useWatermark from '@/views/salaryManage/utils/useWatermark'
	import ArgListDialog from '@/views/projectLedger/component/ArgListDialog.vue'
	// -----------------------检索部分--------------------------
	useWatermark()
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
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
			width: 90,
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
			prop: 'projectName',
			width: 250
		},
		{
			label: '项目类型',
			prop: 'bizProjectType',
			width: 90
		},
		{
			label: '甲方',
			prop: 'counterparty',
			width: 140
		},
		{
			label: '乙方',
			prop: 'secondparty',
			width: 140
		},
		{
			label: '经营部门',
			prop: 'manageDept',
			width: 140
		},
		{
			label: '责任单位',
			prop: 'companyOrDepartment',
			width: 90
		},
		{
			label: '单位负责人',
			prop: 'owner',
			width: 100
		},
		{
			label: '合同总额',
			prop: 'sumAmount',
			width: 90
		},
		{
			label: '建科所占金额',
			prop: 'contractAmount',
			width: 110
		},
		{
			label: '开票金额',
			prop: 'invoiceTotal',
			width: 90
		},
		{
			label: '项目回款',
			prop: 'ppcTotal',
			width: 90
		},
		{
			label: '拨付金额',
			prop: 'dbdTotal',
			width: 90
		},
		{
			label: '扣管理费',
			prop: 'kmanageTotal',
			width: 90
		},
		{
			label: '扣税差',
			prop: 'ktaxTotal'
		},
		{
			label: '扣派驻人员工资',
			prop: 'kgzTotal',
			width: 140
		},
		{
			label: '扣签字费',
			prop: 'ksignTotal',
			width: 90
		},
		{
			label: '扣签字费税差',
			prop: 'ksignTaxTotal',
			width: 110
		},
		{
			label: '扣职工薪酬',
			prop: 'ksalaryTotal',
			width: 110
		},
		{
			label: '其他扣款事项',
			prop: 'kotherContentTotal',
			width: 110
		},
		{
			label: '其他扣款金额',
			prop: 'kotherTotal',
			width: 110
		},
		{
			label: '项目资金余额',
			prop: 'balanceTotal',
			width: 110
		},
		{
			label: '应收账款',
			prop: 'ysTotal',
			width: 90
		},
		{
			label: '转入管理费',
			prop: 'inManageTotal',
			width: 110
		},
		{
			label: '转入签字费',
			prop: 'inSignTotal',
			width: 110
		},
		{
			label: '操作',
			prop: 'controls',
			width: 100,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')}>
							查看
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
	const argListDialogRef = ref()
	async function toDetail(row, type) {
		argListDialogRef.value.open(row, type)
	}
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
