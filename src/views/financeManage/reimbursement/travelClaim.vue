<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="公司">
				<el-select clearable v-model="form.company">
					<el-option v-for="(item, index) in subsidiaryList" :key="index" :value="item.value"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="部门">
				<el-input placeholder="" v-model="form.orgName"></el-input>
			</el-form-item>
			<el-form-item label="报销日期">
				<el-date-picker
					style="width: 300px"
					v-model="form.timeRange"
					type="daterange"
					range-separator="-"
					start-placeholder="开始时间"
					end-placeholder="结束时间"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item label="审批状态">
				<el-select clearable v-model="form.status">
					<el-option label="审批中" value="0"></el-option>
					<el-option label="已完成" value="1"></el-option>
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
			:queryApi="travelClaimApi.page"
			:queryParms="queryParms"
			hasPage
			hasToExcel
		>
			<template #tableFooter>
				<div id="printArea" style="width: 100%">
					<el-form size="large">
						<JkForm>
							<tr>
								<JkFormItem label="申请报销金额总计" labelWidth="200">
									<jk-inputmoney v-model="formData.applyAmountTotal" :isUnit="true" numberDisabled />
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="核定总额合计">
									<jk-inputmoney v-model="formData.verifyAmountTotal" :isUnit="true" numberDisabled />
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="出纳核对金额合计">
									<jk-inputmoney v-model="formData.cnPayAmountTotal" :isUnit="true" numberDisabled />
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="核定冲账金额">
									<jk-inputmoney v-model="formData.verifyOffsetAmountTotal" :isUnit="true" numberDisabled />
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="财务核定拨付金额合计">
									<jk-inputmoney v-model="formData.verifyPayAmountTotal" :isUnit="true" numberDisabled />
								</JkFormItem>
							</tr>
						</JkForm>
					</el-form>
				</div>
			</template>
		</JkNewTable>
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import travelClaimApi from '@/api/reimburse/travelClaimApi'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { processStatusColor, processStatusFmt } from '@/utils/constants'
	import { subsidiaryList } from '@/views/flw/customform/reimburse/debit.js'
	import moment from 'moment'

	const form = reactive({
		searchKey: '',
		timeRange: ''
	})
	const tableRef = ref()
	const actionType = ref()
	const formData = ref({})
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
			label: '报销人',
			prop: 'expName'
		},
		{
			label: '报销日期',
			prop: 'expDate'
		},
		{
			label: '申请报销金额合计',
			prop: 'applyAmountTotal'
		},
		{
			label: '核定总额',
			prop: 'verifyAmountTotal'
		},
		// {
		// 	label: '出纳核对金额',
		// 	prop: 'costVerifyAmountTotal'
		// },
		{
			label: '核定冲借支金额',
			prop: 'verifyOffsetAmount'
		},
		{
			label: '核定拨付金额',
			prop: 'verifyPayAmount'
		},
		{
			label: '出纳支付金额',
			prop: 'cnPayAmount'
		},
		{
			label: '审批状态',
			prop: 'status',
			width: 90,
			render: (h, scope) => {
				return (
					<ElTag type={processStatusColor[scope.row.status] || 'warning'}>
						{processStatusFmt[scope.row.status] || '审核中'}
					</ElTag>
				)
			},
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
		getPageTotal
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		nextTick(() => {
			tableRef.value.getList(true)
			getPageTotal()
		})
	}
	async function getPageTotal() {
		let ret = await travelClaimApi.pageTotal(queryParms.value)
		if (ret.code == 200) {
			formData.value = ret.data
		}
	}
	const queryParms = computed(() => {
		let params = {
			...form
		}
		if (params.timeRange && params.timeRange.length) {
			params.startExpDate = timeFmt(params.timeRange[0])
			params.endExpDate = timeFmt(params.timeRange[1])
		}
		delete params.timeRange
		return params
	})
	const timeFmt = (time) => {
		if (time) {
			return moment(time).format('YYYY-MM-DD')
		} else {
			return undefined
		}
	}
	// -----------------------检索部分结束--------------------------
	const processDetailRef = ref()
	async function toEdit(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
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
