<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeTab" class="demo-tabs" @tab-change="tabChange">
			<el-tab-pane label="借支明细" name="1"></el-tab-pane>
			<el-tab-pane label="归还登记" name="2"></el-tab-pane>
		</el-tabs>
		<div v-show="activeTab == '1'">
			<el-form :model="form" inline>
				<el-form-item label="关键词">
					<el-input placeholder="" v-model="form.searchKey"></el-input>
				</el-form-item>
				<el-form-item label="公司">
					<el-select clearable filterable v-model="form.company">
						<el-option v-for="(item, index) in subsidiaryList" :key="index" :value="item.value"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="部门">
					<el-select clearable filterable v-model="form.orgName" value-key="id" @change="setItems">
						<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="借支日期">
					<el-date-picker
						v-model="form.timeRange"
						type="daterange"
						range-separator="-"
						start-placeholder="开始时间"
						end-placeholder="结束时间"
					>
					</el-date-picker>
				</el-form-item>
				<el-form-item label="借支类型">
					<el-select clearable v-model="form.type">
						<el-option value="预付款"></el-option>
						<el-option value="押金"></el-option>
						<el-option value="备用金"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="归还状态">
					<el-select clearable v-model="form.backStatus">
						<el-option value="未归还"></el-option>
						<el-option value="已归还"></el-option>
						<el-option value="已逾期"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="query">查询</el-button>
					<el-button @click="reset">重置</el-button>
				</el-form-item>
			</el-form>
			<JkNewTable
				ref="tableRefCash"
				:columns="Columuns"
				:queryApi="debitApi.page"
				:queryParms="queryParms"
				hasPage
				hasToExcel
			>
				<template #tableFooter>
					<div id="printArea" style="width: 100%">
						<el-form size="large">
							<JkForm>
								<tr>
									<JkFormItem label="借支金额合计" labelWidth="200">
										<jk-inputmoney v-model="debitData.advanceAmountTotal" :isUnit="true" numberDisabled />
									</JkFormItem>
								</tr>
								<tr>
									<JkFormItem label="归还金额合计">
										<jk-inputmoney v-model="debitData.backAmountTotal" :isUnit="true" numberDisabled />
									</JkFormItem>
								</tr>
								<tr>
									<JkFormItem label="未还金额合计">
										<jk-inputmoney v-model="debitData.noBackAmountTotal" :isUnit="true" numberDisabled />
									</JkFormItem>
								</tr>
							</JkForm>
						</el-form>
					</div>
				</template>
			</JkNewTable>
		</div>

		<!-- 归还登记 -->
		<div v-show="activeTab == '2'">
			<el-form :model="form" inline>
				<el-form-item label="关键词">
					<el-input placeholder="" v-model="form.searchKey"></el-input>
				</el-form-item>
				<el-form-item label="借支人">
					<el-input placeholder="" v-model="form.expName"></el-input>
				</el-form-item>
				<el-form-item label="借支单流水号">
					<el-input placeholder="" v-model="form.cashSn"></el-input>
				</el-form-item>
				<el-form-item label="归还方式">
					<el-select clearable v-model="form.backType">
						<el-option value="现金"></el-option>
						<el-option value="转账"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="query">查询</el-button>
					<el-button @click="reset">重置</el-button>
					<el-button type="primary" @click="toTask('归还登记')">新增归还</el-button>
				</el-form-item>
			</el-form>
			<JkNewTable
				ref="tableRefBack"
				:columns="Columuns2"
				:queryApi="returnApi.page"
				:queryParms="form"
				hasPage
				hasToExcel
			>
				<template #tableFooter>
					<div id="printArea" style="width: 100%">
						<el-form size="large">
							<JkForm>
								<tr>
									<JkFormItem label="借支余额合计" labelWidth="200">
										<jk-inputmoney v-model="returnData.cashBalanceTotal" :isUnit="true" numberDisabled />
									</JkFormItem>
								</tr>
								<tr>
									<JkFormItem label="归还金额合计">
										<jk-inputmoney v-model="returnData.backAmountTotal" :isUnit="true" numberDisabled />
									</JkFormItem>
								</tr>
								<tr>
									<JkFormItem label="未还金额合计">
										<jk-inputmoney v-model="returnData.noBackAmountTotal" :isUnit="true" numberDisabled />
									</JkFormItem>
								</tr>
							</JkForm>
						</el-form>
					</div>
				</template>
			</JkNewTable>
		</div>
		<ProcessDetail ref="processDetailRef" />
		<!-- 发起流程 -->
		<startProcess ref="startProcessRef" @startSuccess="query()" />
	</div>
</template>

<script setup lang="jsx">
	import debitApi from '@/api/reimburse/debitApi'
	import returnApi from '@/api/reimburse/returnApi'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { processStatusColor, processStatusFmt } from '@/utils/constants'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import processMyApi from '@/api/flw/processMyApi'
	import { subsidiaryList } from '@/views/flw/customform/reimburse/debit.js'
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import tool from '@/utils/tool'

	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	function setItems(item) {
		nextTick(() => {
			form.value.orgId = item.id
			form.value.orgName = item.name
		})
	}
	const activeTab = ref('1')
	const form = ref({
		searchKey: '',
		timeRange: ''
	})
	const tableRefCash = ref()
	const tableRefBack = ref()
	const tableRef = computed(() => {
		return activeTab.value == '1' ? tableRefCash.value : tableRefBack.value
	})

	const debitData = ref({})
	const returnData = ref({})
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '流程编码',
			prop: 'sn'
		},
		{
			label: '公司',
			prop: 'company'
		},
		{
			label: '部门',
			prop: 'orgName'
		},
		{
			label: '借支人',
			prop: 'advanceName'
		},
		{
			label: '借支日期',
			prop: 'advanceDate'
		},
		{
			label: '借支类型',
			prop: 'type'
		},
		{
			label: '借支金额',
			prop: 'advanceAmount'
		},
		{
			label: '归还金额(元)',
			prop: 'backAmount'
		},
		{
			label: '未还金额',
			prop: 'noBackAmount'
		},
		{
			label: '收款账户名',
			prop: 'bankUserName'
		},
		{
			label: '付款日期',
			prop: 'payDate'
		},
		{
			label: '归还时限',
			prop: 'backDate'
		},
		{
			label: '归还状态',
			prop: 'backStatus',
			width: 90,
			render: (h, scope) => {
				return (
					<ElTag
						type={scope.row.backStatus == '已归还' ? 'success' : scope.row.backStatus == '未归还' ? 'info' : 'danger'}>
						{scope.row.backStatus}
					</ElTag>
				)
			},
			// excelFmt格式化要导出的数据
			excelFmt: (val) => {
				return processStatusFmt[val] || '审核中'
			}
		},
		{
			label: '操作',
			prop: 'controls',
			width: 120,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')} class="op_button_css">
						查看
					</ElButton>
				)
			}
		}
	])
	function query() {
		tableRef.value.getList()
		getPageTotal()
	}
	function reset() {
		Object.keys(form.value).forEach((key) => {
			form.value[key] = ''
		})
		nextTick(() => {
			tableRef.value.getList(true)
			getPageTotal()
		})
	}
	async function getPageTotal() {
		let pageApi = activeTab.value == '1' ? debitApi : returnApi

		let ret = await pageApi.pageTotal(queryParms.value)
		if (ret.code == 200) {
			activeTab.value == '1' ? (debitData.value = ret.data) : (returnData.value = ret.data)

			console.log('aa', {
				debitData: debitData.value,
				returnData: returnData.value
			})
		}
	}
	const queryParms = computed(() => {
		let params = {
			...form.value
		}
		if (params.timeRange && params.timeRange.length) {
			params.startAdvanceDate = timeFmt(params.timeRange[0])
			params.endAdvanceDate = timeFmt(params.timeRange[1])
			delete params.timeRange
		}
		return params
	})
	const timeFmt = (time) => {
		if (time) {
			return moment(time).format('YYYY-MM-DD')
		} else {
			return undefined
		}
	}
	function tabChange(val) {
		form.value = {
			searchKey: '',
			timeRange: ''
		}
		getPageTotal()
	}
	const Columuns2 = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '借支单流水号',
			prop: 'cashSn'
		},
		{
			label: '归还流水号',
			prop: 'sn'
		},
		{
			label: '借支人',
			prop: 'expName'
		},
		{
			label: '借支金额',
			prop: 'cashAdvance'
		},
		{
			label: '借支余额',
			prop: 'cashBalance'
		},
		{
			label: '最后一次归还方式',
			prop: 'backType'
		},
		{
			label: '本次归还金额',
			prop: 'backAmount'
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')} class="op_button_css">
						查看
					</ElButton>
				)
			}
		}
	])
	// -----------------------检索部分结束--------------------------
	const processDetailRef = ref()
	async function toEdit(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}
	// 归还登记
	const startProcessRef = ref(null)
	async function toTask(title) {
		const model = await processMyApi.processMyModelList({
			searchKey: title
		})
		if (model && model.length > 0) {
			startProcessRef.value.onOpen(model[0], 'NEW')
		} else {
			Swall('warning', '请先检查流程')
		}
	}
	onMounted(() => {
		getPageTotal()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(#printArea .table-container table.table-layout) {
		max-width: 100%;
	}
</style>
