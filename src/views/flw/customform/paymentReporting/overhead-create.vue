<template>
	<JkFormArea type="flow" title="分公司日常费用拨付" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息 Basic Information</h4>
		<JkForm>
			<tr>
				<JkFormItem label="分公司名称" required>
					<el-input type="text" clearable v-model="formData.branchName"></el-input>
				</JkFormItem>
				<JkFormItem label="发起人">
					<el-input type="text" clearable v-model="formData.operator" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="日期">
					<el-input type="text" clearable v-model="formData.paymentDate" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="付款银行名称" required>
					<el-select
						v-model="formData.bankName"
						value-key="id"
						clearable
						filterable
						remote
						:remote-method="fetchBank"
						@change="setBank"
					>
						<el-option
							v-for="(item, index) in bankOption"
							:key="index"
							:label="item.bankName"
							:value="item"
						></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="银行账号">
					<el-input type="text" clearable v-model="formData.bankAccount" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="银行账户余额" required>
					<a-input-number
						:disabled="isDisabled"
						v-model:value="formData.accountBalance"
						:formatter="formatNumber"
						:parser="(value) => value.replace(/$s?|(,*)/g, '')"
						:bordered="false"
						:controls="false"
					/>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="审核人" required>
					<div style="position: relative">
						<div
							v-if="!formData.auditor?.length"
							class="text-red-500"
							style="position: absolute; top: 10px; left: 10px"
						>
							请选择分公司负责人
						</div>
						<JkUserSelect v-model="formData.auditor"></JkUserSelect>
					</div>
				</JkFormItem>
			</tr>
		</JkForm>
		<JKDynamicArea v-model="formData.paymentInfoList" title="付款信息" :disabled="isDisabled">
			<template #default="{ scope, index }">
				<JkForm>
					<tr>
						<JkFormItem label="合同名称">
							<el-select
								value-key="id"
								clearable
								filterable
								remote
								:remote-method="fetchHeTong"
								v-model="scope.projectName"
								@change="(val) => setHtItems(val, index)"
							>
								<el-option v-for="(item, j) in htOptions" :key="j" :label="item.projectName" :value="item"></el-option>
							</el-select>
						</JkFormItem>
						<JkFormItem label="合同编号">
							<el-input type="text" clearable v-model="scope.contractNo" disabled></el-input>
						</JkFormItem>
						<JkFormItem label="合同金额">
							<a-input-number
								disabled
								v-model:value="scope.contractAmount"
								:formatter="formatNumber"
								:parser="(value) => value.replace(/$s?|(,*)/g, '')"
								:bordered="false"
								:controls="false"
							/>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="合同甲方">
							<el-input type="text" clearable v-model="scope.counterparty" disabled></el-input>
						</JkFormItem>
						<JkFormItem label="盖章日期">
							<el-input
								type="text"
								clearable
								:value="scope.sealDate ? moment(scope.sealDate).format('YYYY-MM-DD') : scope.sealDate"
								disabled
							></el-input>
						</JkFormItem>
						<JkFormItem label="款项性质" required>
							<el-select
								clearable
								v-model="scope.paymentType"
								value-key="label"
								@change="(val) => setItems(val, index)"
							>
								<el-option v-for="(item, j) in clauseOption" :key="j" :label="item.label" :value="item"></el-option>
							</el-select>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="具体内容" required>
							<el-select clearable v-model="scope.paymentDetail">
								<el-option
									v-for="(item, j) in contentOption[index]"
									:key="j"
									:label="item.label"
									:value="item.label"
								></el-option>
							</el-select>
						</JkFormItem>
						<JkFormItem label="收款单位" required>
							<el-input type="text" clearable v-model="scope.unitName"></el-input>
						</JkFormItem>
						<JkFormItem label="付款金额" required>
							<a-input-number
								:disabled="isDisabled"
								v-model:value="scope.paymentAmount"
								:formatter="formatNumber"
								:parser="(value) => value.replace(/$s?|(,*)/g, '')"
								:bordered="false"
								:controls="false"
							/>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="原始附件" required>
							<XnNewUpload v-model="scope.attach"></XnNewUpload>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="备注">
							<el-input type="text" clearable v-model="scope.memo"></el-input>
						</JkFormItem>
					</tr>
				</JkForm>
			</template>
		</JKDynamicArea>
		<h4>审核情况</h4>
		<JkNewTable
			class="tableArea mb-4"
			size="small"
			v-model="formData.paymentInfoList"
			:columns="auditColumn"
			show-summary
			:summary-method="(v) => tool.getThousandSum(v, ['paymentAmount', 'approvedAmount'])"
		></JkNewTable>
		<h4>出纳登记</h4>
		<JkNewTable class="tableArea mb-4" size="small" v-model="teller" :columns="tellerColumn"></JkNewTable>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import subBankApi from '@/api/biz/subBankApi'
	import allotmentApi from '@/api/biz/allotmentApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { formatNumber } from '../paymentOrder/fundCom'
	import { clauseOption } from '@/utils/constants'
	import moment from 'moment'
	import hetongApi from '@/api/crm/hetongApi'
	import { basicOption, payInfoOption, indexDetailOption } from './js/overhead'
	import { processCopy } from '@/utils/index'

	const contentOption = ref({})
	async function setItems(item, index) {
		// contentOption.value[index] = []
		formData.value.paymentInfoList[index].paymentDetail = ''
		formData.value.paymentInfoList[index].paymentType = item.label
		contentOption.value[index] = item.data
	}
	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
		},
		buttonInfo: {
			type: Array,
			default: () => []
		},
		rowData: {
			type: Object,
			default: () => {}
		}
	})
	const formData = ref({})
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	/*--isGoal,isShowAttach验证是否该节点审批人--*/
	const isGoal = ref(false)
	const isShowAttach = ref(false)
	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	function setIsDisabled() {
		try {
			isGoal.value = isCurrentActivityName('资产财务中心')
			isShowAttach.value = isCurrentActivityName('出纳人员')
		} catch (error) {
			console.log(error)
		}
	}
	const auditColumn = ref([
		{
			label: '序号',
			type: 'index',
			width: 50,
			align: 'center'
		},
		{
			label: '收款单位',
			prop: 'unitName'
		},
		{
			label: '款项性质',
			prop: 'paymentType'
		},
		{
			label: '具体内容',
			prop: 'paymentDetail'
		},
		{
			label: '计划付款金额',
			prop: 'paymentAmount',
			render: (h, scope) => {
				return formatNumber(scope.row.paymentAmount)
			}
		},
		{
			label: '审定付款金额',
			prop: 'approvedAmount',
			// labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={!isGoal.value}
						v-model:value={scope.row.approvedAmount}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		}
	])
	const teller = ref([{}])
	const tellerColumn = ref([
		{
			label: '分公司名称',
			prop: 'branchName',
			render: (h, scope) => {
				return formData.value.branchName
			}
		},
		{
			label: '付款银行名称',
			prop: 'bankName',
			render: (h, scope) => {
				return formData.value.bankName
			}
		},
		{
			label: '银行账号',
			prop: 'bankAccount',
			render: (h, scope) => {
				return formData.value.bankAccount
			}
		},
		{
			label: '付款日期',
			prop: 'paymentDate',
			render: (h, scope) => {
				return formData.value.paymentDate
			}
		},
		{
			label: '账号余额',
			prop: 'realBalance',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={!isShowAttach.value}
						v-model:value={formData.value.realBalance}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		}
	])
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			if (!formData.value.paymentInfoList?.length > 0) formData.value.paymentInfoList = [{ id: snowflake.generate() }]
			if (!formData.value.operator) {
				formData.value.operator = tool.data.get('USER_INFO').name
				formData.value.operatorId = tool.data.get('USER_INFO').id
				formData.value.paymentDate = moment(new Date()).format('YYYY-MM-DD HH:mm:ss')
			}
			setIsDisabled()
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise((resolve, reject) => {
			tool.checkRequired(basicOption, formData.value)
			for (const item of formData.value.paymentInfoList) {
				tool.checkRequired(payInfoOption, item)
				if (isGoal.value) {
					// tool.checkRequired([{ label: '审定付款金额', prop: 'approvedAmount' }], item)
				}
			}
			if (isShowAttach.value) {
				tool.checkRequired([{ label: '账号余额', prop: 'realBalance' }], formData.value)
			}
			formDataFmt.value = {
				...formData.value
			}
			if (formDataFmt.value.auditor?.length > 0) {
				formDataFmt.value.auditorId = formData.value.auditor.map((v) => v.id).join(',')
			}
			console.log(formDataFmt.value, 'formDataFmt')
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let formTemp = { ...formData.value }
			const ret = isDisabled.value ? await allotmentApi.edit(formTemp) : await allotmentApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	const bankOption = ref([])
	/*-------------流程代码结束-------------*/
	async function fetchBank(query) {
		const ret = await subBankApi.page({
			searchKey: query || '',
			size: 10,
			current: 1,
			status: 1
		})
		bankOption.value = ret.data.records
	}
	function setBank(item) {
		formData.value.branchAccountId = item.id
		formData.value.bankName = item.bankName
		formData.value.bankAccount = item.bankAccount
	}
	//获取合同编号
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
	function setHtItems(item, index) {
		nextTick(async () => {
			formData.value.paymentInfoList[index].contractId = item.id
			formData.value.paymentInfoList[index].projectName = item.projectName
			formData.value.paymentInfoList[index].contractNo = item.contractNo
			formData.value.paymentInfoList[index].contractAmount = item.contractAmount
			formData.value.paymentInfoList[index].counterparty = item.counterparty
			formData.value.paymentInfoList[index].sealDate = item.sealDate
		})
	}
	onBeforeMount(() => {
		formData.value.indexDetailOption = indexDetailOption
		fetchBank()
		fetchHeTong()
	})
	defineExpose({
		initData,
		getData,
		resetForm,
		handelBusiness,
		isDisabled
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(.ant-input-number) {
		width: 100%;
	}
</style>
