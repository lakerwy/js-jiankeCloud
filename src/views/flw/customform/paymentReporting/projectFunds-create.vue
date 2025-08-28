<template>
	<JkFormArea type="flow" title="工程款拨付" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息</h4>
		<JkForm>
			<tr>
				<JkFormItem label="合同名称" required>
					<!-- <el-input type="text" clearable v-model="formData.projectName"></el-input> -->
					<el-select
						value-key="id"
						clearable
						placeholder="请选择或输入搜索"
						ref="mySelect"
						remote
						filterable
						:remote-method="getHetongList"
						v-model="formData.projectName"
						style="width: 100%"
						@change="setItems"
					>
						<el-option
							v-for="(item, index) in argList"
							:key="index"
							:label="item.projectName"
							:value="item"
						></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="项目合同编号">
					<el-input type="text" clearable v-model="formData.contractNo" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="拨付单编号">
					<el-input type="text" clearable v-model="formData.sn"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="经营模式" required>
					<el-select v-model="formData.managementModel">
						<el-option value="合作"></el-option>
						<el-option value="自营"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="责任部门">
					<el-input type="text" clearable v-model="formData.companyOrDepartment"></el-input>
				</JkFormItem>
				<JkFormItem label="责任人">
					<el-input type="text" clearable v-model="formData.owner"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="本项目已拨付次数">
					<el-input type="text" clearable v-model="formData.curDisburseNum"></el-input>
				</JkFormItem>
				<JkFormItem label="款项性质" required>
					<el-select v-model="formData.feeType">
						<el-option value="合作"></el-option>
						<el-option value="自营"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="是否出图" required>
					<el-radio-group v-model="formData.isMap" size="small">
						<el-radio label="是"> </el-radio>
						<el-radio label="否"> </el-radio>
					</el-radio-group>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="合同甲方" required>
					<el-input type="text" clearable v-model="formData.counterparty"></el-input>
				</JkFormItem>
				<JkFormItem label="合同总金额">
					<el-input type="text" clearable v-model="formData.sumAmount"></el-input>
				</JkFormItem>
				<JkFormItem label="建科所占额">
					<el-input type="text" clearable v-model="formData.contractAmount"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="结算金额（元）" required>
					<el-input type="text" clearable v-model="formData.settlementAmount"></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>前期款项</h4>
		<JkForm>
			<tr>
				<JkFormItem label="前期银行收款累计" required>
					<el-input type="text" clearable v-model="formData.bankReceiptAmountAcc"></el-input>
				</JkFormItem>
				<JkFormItem label="前期保理费累计" required>
					<el-input type="text" clearable v-model="formData.factoringFeeAmountAcc"></el-input>
				</JkFormItem>
				<JkFormItem label="前期回款总额累计" required>
					<el-input type="text" clearable v-model="formData.totalReceiptAcc"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="前期拨付款" required>
					<el-input type="text" clearable v-model="formData.disburseAmountAcc"></el-input>
				</JkFormItem>
				<JkFormItem label="前期税差扣款" required>
					<el-input type="text" clearable v-model="formData.taxDiffDedAcc"></el-input>
				</JkFormItem>
				<JkFormItem label="前期管理费(2%)" required>
					<el-input type="text" clearable v-model="formData.manageFeeAcc"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="前期其他扣款" required>
					<el-input type="text" clearable v-model="formData.otherDedAcc"></el-input>
				</JkFormItem>
				<JkFormItem label="前期挂账金额">
					<el-input type="text" clearable v-model="formData.suspendedAmountAcc"></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>本次款项</h4>
		<JkForm>
			<tr>
				<JkFormItem label="日期" required>
					<el-input type="text" clearable v-model="formData.feeDate"></el-input>
				</JkFormItem>
				<JkFormItem label="银行收款金额" required>
					<el-input type="text" clearable v-model="formData.bankReceiptAmount"></el-input>
				</JkFormItem>
				<JkFormItem label="扣保理费金额" required>
					<el-input type="text" clearable v-model="formData.factoringFeeAmount"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="收款总额">
					<el-input type="text" clearable v-model="formData.totalReceiptAmount"></el-input>
				</JkFormItem>
				<JkFormItem label="累计收款（含保理费）-金额">
					<el-input type="text" clearable v-model="formData.accReceiptAmount"></el-input>
				</JkFormItem>
				<JkFormItem label="累计收款（含保理费）-比例">
					<el-input type="text" clearable v-model="formData.accReceiptRate"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="累计开票">
					<el-input type="text" clearable v-model="formData.invoiceAmount"></el-input>
				</JkFormItem>
				<JkFormItem label="管理费比例（%）" required>
					<el-input type="text" clearable v-model="formData.manageFeeRate"></el-input>
				</JkFormItem>
				<JkFormItem label="本次管理费（2%）">
					<el-input type="text" clearable v-model="formData.curManageFee"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="累计管理费（含本次）">
					<el-input type="text" clearable v-model="formData.accManageFee"></el-input>
				</JkFormItem>
				<JkFormItem label="本次税差扣款" required>
					<el-input type="text" clearable v-model="formData.curTaxDiffDed"></el-input>
				</JkFormItem>
				<JkFormItem label="累计税差扣款（含本次）">
					<el-input type="text" clearable v-model="formData.accTaxDiffDed"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="本次其他扣款" required>
					<el-input type="text" clearable v-model="formData.curOtherDed"></el-input>
				</JkFormItem>
				<JkFormItem label="累计其他扣款（含本次）">
					<el-input type="text" clearable v-model="formData.accOtherDed"></el-input>
				</JkFormItem>
				<JkFormItem label="本次可拨付金额">
					<el-input type="text" clearable v-model="formData.curDisburseableAmount"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="本次拨付金额">
					<el-input type="text" clearable v-model="formData.curDisburseAmount"></el-input>
				</JkFormItem>
				<JkFormItem label="累计拨付金额（含本次）">
					<el-input type="text" clearable v-model="formData.accDisburseAmount"></el-input>
				</JkFormItem>
				<JkFormItem label="本次挂账金额">
					<el-input type="text" clearable v-model="formData.curSuspendedAmount"></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>款项拨付</h4>
		<JkNewTable
			class="tableArea mb-4"
			size="small"
			v-model="formData.ejson"
			:columns="diColumn"
			isAddColumn
			show-summary
			:summary-method="(v) => tool.getThousandSum(v, ['collectionMoney'])"
		></JkNewTable>
		<h4>打印电子版</h4>
		<JkForm>
			<tr>
				<JkFormItem label="打印电子版单据" required>
					<el-input type="text" clearable v-model="formData.branchName"></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import hetongApi from '@/api/crm/hetongApi'
	import prjFeeAPi from '@/api/crm/prjFeeAPi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { formatNumber } from '@/views/flw/customform/paymentOrder/fundCom'
	import { processCopy } from '@/utils/index'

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
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise((resolve, reject) => {
			formDataFmt.value = {
				...formData.value
			}
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let formTemp = { ...formData.value }
			const ret = isDisabled.value ? await prjFeeAPi.edit(formTemp) : await prjFeeAPi.add(formTemp)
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
	const diColumn = ref([
		{
			label: '序号',
			type: 'index',
			width: 50,
			align: 'center'
		},
		{
			label: '分包合同编号',
			prop: 'contractNo',
			width: 115,
			labelClassName: 'labelRequired'
		},
		// {
		// 	label: '分包单位名称',
		// 	prop: 'counterparty',
		// 	width: 105
		// },
		{
			label: '收款单位',
			width: 80,
			prop: 'counterparty'
		},
		{
			label: '业务内容',
			prop: 'businessType',
			width: 85,
			labelClassName: 'labelRequired'
		},
		{
			label: '合同金额',
			prop: 'contractAmount'
		},
		{
			label: '发票金额(累计)',
			prop: 'invoiceAmountAcc'
		},
		{
			label: '已付金额',
			prop: 'payAmount',
			width: 85,
			labelClassName: 'labelRequired'
		},
		{
			label: '已付金额中垫付款金额',
			prop: 'advancedAmount',
			width: 120,
			labelClassName: 'labelRequired'
		},
		{
			label: '已开票未付金额',
			prop: 'invoicedNotPayAmount'
		},
		{
			label: '本次计划拨付金额',
			prop: 'planDisburseAmount',
			width: 110,
			labelClassName: 'labelRequired'
		},
		{
			label: '出纳支付金额',
			prop: 'cashierPaymentAmount',
			width: 110,
			labelClassName: 'labelRequired'
		},
		{
			label: '附件',
			prop: 'attachments',
			labelClassName: 'labelRequired'
		}
	])

	// 搜索合同
	const argList = ref([])
	async function getHetongList(query) {
		let params = {
			current: 1,
			size: 20,

			projectName: query,
			status: 1
		}

		const ret = await hetongApi.page(params)
		if (ret.code == 200) {
			argList.value = ret.data.records
		}
	}

	function setItems(item) {
		formData.value.projectName = item.projectName
		formData.value.hetongId = item.id
		formData.value.contractNo = item.contractNo
		formData.value.companyOrDepartment = item.companyOrDepartment
		formData.value.owner = item.owner
	}

	onBeforeMount(() => {
		getHetongList()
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
