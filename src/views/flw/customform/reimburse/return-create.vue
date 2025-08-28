<template>
	<JkFormArea
		type="flow"
		title="归还登记"
		:sn="formData.sn"
		:formData="formData"
		:disabled="isDisabled"
		id="watermark-area"
	>
		<h4>基本信息</h4>
		<JkForm>
			<tr>
				<JkFormItem label="借支人">
					<el-select clearable v-model="formData.expName" placeholder="" filterable value-key="id" @change="setItem">
						<el-option
							v-for="item in allUserList"
							:key="item.id"
							:label="item.name + '-' + item.firstOrgName"
							:value="item"
						></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="借支单流水号" required>
					<el-select clearable v-model="formData.cashSn" filterable value-key="id" @change="setCashItem">
						<el-option v-for="item in cashOptions" :key="item.id" :label="item.sn" :value="item"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="借支金额">
					<el-input v-model="formData.cashAdvance" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="借支余额">
					<el-input v-model="formData.cashBalance" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="归还金额合计">
					<el-input v-model="formData.backAmountTotal" disabled></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>归还明细</h4>
		<JkForm>
			<tr>
				<JkFormItem label="未还金额">
					<el-input v-model="formData.whAmount" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="本次归还金额" required>
					<el-input-number :controls="false" v-model="formData.backAmount"></el-input-number>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="归还方式" required>
					<el-select clearable v-model="formData.backType">
						<el-option value="现金"></el-option>
						<el-option value="转账"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="归还时间" required>
					<el-date-picker
						type="date"
						v-model="formData.backDate"
						placeholder="选择日期"
						style="width: 100%"
						value-format="YYYY-MM-DD"
					></el-date-picker>
				</JkFormItem>
			</tr>
		</JkForm>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import returnApi from '@/api/reimburse/returnApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import debitApi from '@/api/reimburse/debitApi'
	import expenseApi from '@/api/reimburse/expenseApi'
	import { errorAlert } from '@/views/flw/customform/reimburse/debit'
	import { processCopy } from '@/utils/index'
	import useWatermark from '@/utils/hooks/useWatermark'
	useWatermark()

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
	let rules = [
		{ label: '借支单流水号', prop: 'cashSn' },
		{ label: '本次归还金额', prop: 'backAmount' },
		{ label: '归还方式', prop: 'backType' },
		{ label: '归还时间', prop: 'backDate' }
	]
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			// if (!isDisabled.value) {
			// 	let ret = await expenseApi.check({
			// 		cashId: formData.value.cashId,
			// 		cashSn: formData.value.cashSn
			// 	})
			// 	if (ret.code == 200 && ret.data) {
			// 		return errorAlert(
			// 			"借支单{'借支单编号'}还存在审核中的费用报销单/差旅报销单，请等待审核完成后再使用借支单{'借支单编号'}，或使用其余借支单"
			// 		)
			// 	} else if (ret.code == 500) {
			// 		return errorAlert(ret.msg)
			// 	}
			// }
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
			const ret = isDisabled.value ? await returnApi.edit(formTemp) : await returnApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	/*-------------流程代码结束-------------*/
	const userInfo = ref(tool.data.get('USER_INFO'))
	const allUserList = ref(tool.data.get('allUserList'))
	function setItem(item) {
		formData.value.expName = item.name
		formData.value.expId = item.id
		getCashSn()
	}
	const cashOptions = ref()
	async function getCashSn() {
		let res = await debitApi.select({
			advanceId: formData.value.expId
		})
		if (res.code == 200) {
			cashOptions.value = res.data
		}
	}
	function setCashItem(item) {
		formData.value.cashSn = item.sn
		formData.value.cashId = item.id || ''
		formData.value.cashAdvance = item.advanceAmount || ''
		formData.value.cashBalance = item.cashBalance || ''
		formData.value.backAmountTotal = item.backAmount || ''
		formData.value.whAmount = item.noBackAmount || ''
	}
	onBeforeMount(async () => {
		nextTick(async () => {
			if (!isDisabled.value) {
				formData.value.expName = userInfo.value.name
				formData.value.expId = userInfo.value.id
				getCashSn()
			}
		})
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
	:deep(.el-table--small tbody .cell) {
		.el-input--large .el-input__wrapper {
			padding: 1px 8px;
		}
	}
</style>
