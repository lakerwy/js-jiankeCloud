<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="">
				<TimeRangePicker v-model="form.startHkDate" v-model:To="form.endHkDate" />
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
				<el-button type="primary" class="ml-3" @click="tool.DownloadTemplate(Columuns, '项目回款')">下载模版</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			max-height="630"
			ref="tableRef"
			:row-style="getRowStyle"
			:columns="Columuns"
			:queryApi="projectReturnApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
			show-summary
			:summary-method="(v) => getSummary(v, ['hkAmount'], formTotal)"
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea title="项目回款" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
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
					</tr>
					<tr>
						<jk-form-item label="回款单位">
							<el-select
								value-key="id"
								clearable
								filterable
								v-model="formData.unitName"
								placeholder="请选择部门"
								@change="
									(v) => {
										formData.unitId = v.id
										formData.unitName = v.name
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
					</tr>
					<tr>
						<jk-form-item label="收款日期">
							<el-date-picker
								format="YYYY-MM-DD"
								value-format="YYYY-MM-DD"
								v-model="formData.hkDate"
								type="date"
								placeholder="请选择日期"
							/>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="收款金额">
							<a-input-number
								:disabled="actionType == 'see'"
								v-model:value="formData.hkAmount"
								:formatter="formatNumber"
								:parser="(value) => value.replace(/$s?|(,*)/g, '')"
								:bordered="false"
								:controls="false"
								style="min-width: 140px"
							/>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
		<ArgListDialog ref="argListDialogRef" @success="query" />
	</div>
</template>

<script setup lang="jsx">
	import projectReturnApi from '@/api/financial/projectReturnApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { formatNumber } from '@/views/flw/customform/paymentOrder/fundCom'
	import { orgDetail } from '@/api/webapp'
	import { doImport, getSummary } from '@/views/financeManage/financial/financial'
	import hetongApi from '@/api/crm/hetongApi'
	import ArgListDialog from '@/views/projectLedger/component/ArgListDialog.vue'

	const getRowStyle = (scope) => {
		if (scope.row.memo == 'PARTNER') {
			return { color: 'red', fontWeight: 'bold' }
		}
		return {} // 默认不设置样式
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
			label: '回款单位',
			prop: 'unitName'
		},
		{
			label: '收款日期',
			prop: 'hkDate'
		},
		{
			label: '收款金额',
			prop: 'hkAmount',
			render: (h, scope) => {
				return scope.row.hkAmount ? formatNumber(scope.row.hkAmount) : ''
			}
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
	const { del } = useDelete(projectReturnApi.delete, query)
	const formTotal = ref({})
	async function getPageTotal() {
		let ret = await projectReturnApi.pageTotal(form)
		if (ret.code == 200) {
			formTotal.value = ret.data
		}
	}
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
		if (formData.value.unitId) {
			let resOrg = await orgDetail({
				id: formDataFmt.unitId
			})
			formDataFmt.memo = resOrg.category
		}
		const ret =
			actionType.value == 'edit' ? await projectReturnApi.edit(formDataFmt) : await projectReturnApi.add(formDataFmt)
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
		回款单位: 'unitName',
		收款日期: 'hkDate',
		收款金额: 'hkAmount'
	}
	const loading = ref(false)
	async function handleSuccess({ header, results }) {
		loading.value = true
		await doImport(results, projectReturnApi, mapObj, '回款单位')
		query()
		loading.value = false
	}
	/*---------excel导入结束----------*/
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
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
