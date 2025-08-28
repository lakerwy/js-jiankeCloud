<template>
	<JkFormArea type="flow" title="借支单" :sn="formData.sn" :disabled="isDisabled" id="watermark-area">
		<h4>基本信息</h4>

		<JkForm>
			<tr>
				<JkFormItem label="公司" required>
					<el-select filterable v-model="formData.company">
						<el-option v-for="(item, index) in subsidiaryList" :key="index" :value="item.value"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="部门" required>
					<el-input v-model="formData.orgName"></el-input>
				</JkFormItem>
				<JkFormItem label="借支日期" required>
					<el-date-picker
						type="date"
						v-model="formData.advanceDate"
						placeholder="选择日期"
						style="width: 100%"
						value-format="YYYY-MM-DD"
						disabled
					></el-date-picker>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="流水号">
					<el-input v-model="formData.sn" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="借支人" required>
					<el-input v-model="formData.advanceName" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="职务">
					<el-input v-model="formData.duty" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="分管领导" required>
					<el-select clearable v-model="formData.vpId" placeholder="请选择">
						<el-option v-for="item in vpUsers" :key="item.value" :value="item.value" :label="item.label"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="借支类型" required>
					<el-select clearable v-model="formData.type">
						<el-option value="预付款"></el-option>
						<el-option value="押金"></el-option>
						<el-option value="备用金"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="归还时限">
					<el-input v-model="formData.backDateText" disabled placeholder="选择借支日期和类型后自动显示"></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>借支信息</h4>
		<JkForm>
			<tr>
				<JkFormItem label="借支金额（元）" required>
					<el-input-number :controls="false" v-model="formData.advanceAmount"></el-input-number>
				</JkFormItem>

				<JkFormItem label="借款方式" required>
					<el-select clearable v-model="formData.advanceType">
						<el-option value="银行"></el-option>
						<el-option value="现金"></el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="借支事由" required>
					<el-input
						type="textarea"
						v-model="formData.advanceReason"
						:autosize="{ minRows: 2 }"
						show-word-limit
						maxlength="300"
					></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="累计未还金额">
					<el-input v-model="formData.ljWhAmount" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="附件">
					<XnNewUpload v-model="formData.attach" ref="XnNewUploadRef"></XnNewUpload>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>收款信息</h4>
		<JkForm>
			<tr>
				<JkFormItem label="收款账户名" required>
					<el-input v-model="formData.bankUserName"></el-input>
				</JkFormItem>
				<JkFormItem label="开户行" required>
					<el-input v-model="formData.bankName"></el-input>
				</JkFormItem>
				<JkFormItem label="账户号" required>
					<el-input v-model="formData.bankNo"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="出纳支付金额" :required="isTeller">
					<el-form :disabled="!isTeller">
						<el-input-number class="h-[40px]" :controls="false" v-model="formData.cnPayAmount"></el-input-number>
					</el-form>
				</JkFormItem>
				<JkFormItem label="付款方式" :required="isTeller">
					<el-form :disabled="!isTeller">
						<el-select clearable v-model="formData.payType">
							<el-option value="银行"></el-option>
							<el-option value="现金"></el-option>
						</el-select>
					</el-form>
				</JkFormItem>
				<JkFormItem label="付款日期" :required="isTeller">
					<el-form :disabled="!isTeller">
						<el-date-picker
							type="date"
							v-model="formData.payDate"
							placeholder="选择日期"
							style="width: 100%"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</el-form>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>纸质单据留存</h4>
		<JkForm>
			<tr>
				<JkFormItem label="打印单据电子版">
					<div style="position: relative; min-height: 35px; height: 100%; margin-left: 15px; margin-top: 4px">
						<!-- stateCode !== 'COMPLETED' -->
						<el-form :disabled="!isDisabled">
							<el-button type="primary" size="default" @click="printNote()">打印</el-button>
						</el-form>
						<div data-v-efd808c5="" class="text-red-500" style="position: absolute; top: 5px; left: 80px">
							请留意钉钉的打印提醒，点击打印，下载打印用电子版单据交至财务报销人员
						</div>
					</div>
				</JkFormItem>
			</tr>
		</JkForm>
		<div class="text-red-500 mt-[-15px]">
			<el-checkbox v-model="formData.checked" size="large">
				<span class="text-red-500 mt-[-15px]">
					本人承诺，限定时间未还款，自愿接受从工资中扣除相应款项，直至借支冲销完成，公司再补发扣押的工资
				</span>
			</el-checkbox>
		</div>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import debitApi from '@/api/reimburse/debitApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { subsidiaryList, indexDebitOption } from './debit.js'
	import moment from 'moment'
	import { ElMessageBox } from 'element-plus'
	import downloadUtil from '@/utils/downloadUtil'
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
	// 分管领导
	const vpUsers = tool.dictList('VP-USERS')
	const formData = ref({})

	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	const isTeller = ref(false)
	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	function setIsDisabled() {
		try {
			isTeller.value = isCurrentActivityName('出纳')
		} catch (error) {
			console.log(error)
		}
	}
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			if (!isDisabled.value) {
				formData.value.advanceDate = moment().format('YYYY-MM-DD')
			}

			setIsDisabled()
		},
		{ immediate: true }
	)
	watchEffect(() => {
		if (formData.value.type && formData.value.type !== '押金' && formData.value.advanceDate) {
			formData.value.backDate = moment(formData.value.advanceDate).add(60, 'days').format('YYYY-MM-DD')
			formData.value.backDateText = formData.value.backDate + '前归还'
		} else {
			formData.value.backDate = ''
			if (formData.value.type == '押金') {
				formData.value.backDateText = '暂无时限，请及时归还'
			} else {
				formData.value.backDateText = ''
			}
		}
	})
	/*-------------流程代码开始-------------*/
	const formDataFmt = ref({})
	let rules = [
		{ label: '公司', prop: 'company' },
		{ label: '部门', prop: 'orgName' },
		{ label: '借支日期', prop: 'advanceDate' },
		{ label: '分管领导', prop: 'vpId' },
		{ label: '借支类型', prop: 'type' },
		{ label: '借支金额', prop: 'advanceAmount' },
		{ label: '借款方式', prop: 'advanceType' },
		{ label: '借支事由', prop: 'advanceReason' },
		{ label: '收款账户名', prop: 'bankUserName' },
		{ label: '开户行', prop: 'bankName' },
		{ label: '账户号', prop: 'bankNo' }
	]
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			if (!isDisabled.value && tool.data.get('flowButtonType') !== 'SAVE') {
				if (!formData.value.checked) {
					let res = await ElMessageBox.confirm(
						`本人承诺，限定时间未还款，自愿接受从工资中扣除相应款项，直至借支冲销完成，公司再补发扣押的工资`,
						'您还未确认同意以下条款：',
						{
							confirmButtonText: '确定,提交审批',
							type: 'info',
							dangerouslyUseHTMLString: true,
							customStyle: {
								'--el-messagebox-width': '550px'
							}
						}
					)
						.then(() => {
							formData.value.checked = true
							return true
						})
						.catch(() => {
							return false
						})
					// 验证通过
					if (!res) return
				}

				// if (formData.value.type == '备用金' && formData.value.advanceAmount > 10000) {
				// 	return errorAlert('借支金额超出限额10000元')
				// }

				const ret = await debitApi.check({
					advanceId: formData.value.advanceId,
					type: formData.value.type
				})
				if (ret.code == 200 && ret.data) {
					return errorAlert('您还有未冲借支完的备用金类型的借支单')
				} else if (ret.code == 500) {
					return errorAlert(ret.msg)
				}
			}
			if (isTeller.value) {
				tool.checkRequired(['cnPayAmount', 'payType', 'payDate'], formData.value)
			}

			// 邬总只审批一次
			if (!isDisabled.value) {
				if (formData.value.vpUserId == '1666651349606510594') {
					formData.value.vpUserId = ''
				} else {
					formData.value.vpUserId = formData.value.vpId
				}
			}
			formDataFmt.value = {
				...formData.value
			}
			resolve(formDataFmt.value)
		})
	}
	function errorAlert(msg) {
		ElMessageBox.alert(`${msg}，<br />请确认后再提交`, '无法提交', {
			confirmButtonText: '确定',
			type: 'error',
			dangerouslyUseHTMLString: true,
			customStyle: {
				'--el-messagebox-width': '550px'
			}
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let formTemp = { ...formData.value }
			const ret = isDisabled.value ? await debitApi.edit(formTemp) : await debitApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	/*-------------流程代码结束-------------*/
	// 流程状态
	const stateCode = inject('stateCode', null)
	const userInfo = ref(tool.data.get('USER_INFO'))
	// 打印单据电子版
	const commentList = inject('tableList')
	console.log(commentList, 'commentList')
	const printNote = () => {
		return new Promise(async (resolve, reject) => {
			debitApi
				.genExcel({ excelType: 'CASH', paramJson: JSON.stringify(formData.value), commentList: commentList.value })
				.then((resp) => {
					downloadUtil.resultDownload(resp)
				})
			resolve()
		})
	}
	async function getLjNoBack() {
		let ret = await debitApi.ljNoBack({
			advanceId: formData.value.advanceId,
			advanceName: formData.value.advanceName
		})
		if (ret.code == 200) {
			formData.value.ljWhAmount = ret.data.ljWhAmount
		}
	}
	onBeforeMount(async () => {
		const element = document.querySelector('#btn-print')
		if (element) element.style.display = 'none'
		nextTick(() => {
			formData.value.indexDetailOption = indexDebitOption
			if (!isDisabled.value) {
				formData.value.orgName = userInfo.value.orgName
				formData.value.orgId = userInfo.value.orgId
				formData.value.advanceName = userInfo.value.name
				formData.value.advanceId = userInfo.value.id
				formData.value.duty = userInfo.value.positionName

				formData.value.cnPayAmount = null
				formData.value.payType = ''
				formData.value.payDate = null
				getLjNoBack()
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
