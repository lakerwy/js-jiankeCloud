<template>
	<div>
		<JkFormArea type="flow" title="借支单" :sn="formData.sn" :disabled="isBoth">
			<h4>基本信息 Basic Information</h4>
			<JkForm>
				<tr>
					<JkFormItem label="发起人">
						<el-input clearable v-model="formData.initor" disabled></el-input>
					</JkFormItem>

					<JkFormItem label="财务编码">
						<el-input clearable v-model="formData.finCode" placeholder="自动生成" disabled></el-input>
					</JkFormItem>
					<JkFormItem label="日期">
						<el-input clearable v-model="formData.expDate" disabled></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="单位" required>
						<el-select v-model="formData.unit" @change="setUnit" placeholder="" filterable value-key="id">
							<el-option v-for="item in unitOptions" :key="item.id" :label="item.dictLabel" :value="item"></el-option>
						</el-select>
					</JkFormItem>
					<JkFormItem label="部门" required>
						<el-select clearable v-model="formData.dept" placeholder="" filterable value-key="id">
							<el-option
								v-for="item in alldeptDictionary"
								:key="item.id"
								:label="item.name"
								:value="item.name"
							></el-option>
						</el-select>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="备注">
						<el-input type="textarea" :autosize="{ minRows: 2 }" clearable v-model="formData.memo"></el-input>
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>借支信息</h4>
			<JkForm>
				<tr>
					<JkFormItem label="借支人" required>
						<el-select clearable v-model="formData.borrower" placeholder="" filterable value-key="id" @change="setItem">
							<el-option
								v-for="item in allUserList"
								:key="item.id"
								:label="item.name + '-' + item.firstOrgName"
								:value="item"
							></el-option>
						</el-select>
					</JkFormItem>

					<JkFormItem label="职务" required>
						<el-input clearable v-model="formData.duty"></el-input>
					</JkFormItem>

					<JkFormItem label="预计归还时间" required>
						<el-date-picker
							type="date"
							class="time-picker"
							:disabled-date="disabledDate"
							v-model="formData.returnDate"
							placeholder="选择日期"
							size="default"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="人民币（小写）" required>
						<a-input-number
							clearable
							placeholder=""
							:controls="false"
							:bordered="false"
							:disabled="isBoth"
							v-model:value="formData.lowAmount"
							:formatter="formatNumber"
							@input="moneyInput"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							addon-after="元"
							style="width: 100%"
						/>
					</JkFormItem>

					<JkFormItem label="人民币（自动大写）">
						<el-input clearable v-model="formData.upAmount" disabled></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="借支事由" required>
						<el-input
							type="textarea"
							:autosize="{ minRows: 2 }"
							clearable
							v-model="formData.reason"
							show-word-limit
							maxlength="100"
						></el-input>
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>收款账户信息</h4>
			<JkForm>
				<tr>
					<JkFormItem label="账户名" required>
						<el-input clearable v-model="formData.bankName" show-word-limit maxlength="48"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="账户号" required>
						<el-input clearable v-model="formData.bankNo" show-word-limit maxlength="48"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="开户行" required>
						<el-input clearable v-model="formData.bankAccount" show-word-limit maxlength="48"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="收款账户备注" required>
						<el-input
							type="textarea"
							:autosize="{ minRows: 2 }"
							clearable
							v-model="formData.bankMemo"
							show-word-limit
							maxlength="96"
						></el-input>
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>纸质单据留存</h4>
			<JkForm>
				<tr>
					<JkFormItem label="打印单据电子版">
						<div style="position: relative; min-height: 35px; height: 100%; margin-left: 15px; margin-top: 4px">
							<el-form :disabled="stateCode == 'COMPLETED'">
								<el-button type="primary" size="default" @click="printNote()">打印</el-button>
							</el-form>
							<div data-v-efd808c5="" class="text-red-500" style="position: absolute; top: 5px; left: 80px">
								填写后，请点击打印，下载打印用电子版单据，请在打印的纸质单据中的人员栏填写签名
							</div>
						</div>
					</JkFormItem>
				</tr>
			</JkForm>
			<div class="text-red-500">
				1.统一纸张格式需按A5大小打印，或按A4纸大小打印，裁成A5大小（即A4纸一半），小于A5纸大小的单据，需平整的贴在A5大小纸张上。
			</div>
			<div class="text-red-500">
				2.投标相关单据，须有招投标管理部领导签字，若无，退回补签，财务将在流程单的退回评价中说明理由。
			</div>
		</JkFormArea>
	</div>
</template>

<script setup>
	import debitApi from '@/api/finance/debitApi'
	import expApi from '@/api/finance/expApi'
	import fincodeApi from '@/api/finance/fincodeApi'
	import excelApi from '@/api/finance/excelApi'
	import processApi from '@/api/flw/processApi'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import downloadUtil from '@/utils/downloadUtil'
	import { moneyToWords } from '@/utils/index'
	import moment from 'moment'
	import { processCopy } from '@/utils/index'

	// 流程状态
	const stateCode = inject('stateCode', null)

	const disabledDate = (time) => {
		return time < moment().startOf('day')
	}
	const formData = ref({})

	const userInfo = ref(tool.data.get('USER_INFO'))
	const allUserList = ref(tool.data.get('allUserList'))
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))

	const year = moment().format('YY')
	const month = moment().format('MM')

	// 收款单位公司码
	const unitOptions = tool.dictTypeList('CORP-CODE')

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
	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
	}
	// 数据提交，此方法提供给工作流界面使用
	const getData = () => {
		return new Promise((resolve, reject) => {
			try {
				submitApi().then((value) => {
					resolve(value)
				})
			} catch (error) {
				reject(error)
			}
		})
	}
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = { ...newVal }
				})
			}
		},
		{ deep: true, immediate: true }
	)

	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}

	const formDataFmt = ref({})
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			let checkArrary = [
				'unit',
				'dept',
				'borrower',
				'duty',
				'returnDate',
				'lowAmount',
				'reason',
				'bankName',
				'bankNo',
				'bankAccount',
				'bankMemo'
			]

			tool.checkRequired(checkArrary, formData.value)

			formDataFmt.value = { ...formData.value }

			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			delete formDataFmt.value.status

			const ret = isDisabled.value ? await debitApi.edit(formDataFmt.value) : await debitApi.add(formDataFmt.value)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)

	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)

	const isBoth = ref()
	isBoth.value = tool.getIsApprovelAndSave(props.buttonInfo)

	function setUnit(item) {
		nextTick(async () => {
			formData.value.unit = item.dictLabel
			const params = {
				company: item.dictLabel,
				codePre: item.dictValue,
				codeYear: year,
				codeMonth: month
			}
			const ret = await fincodeApi.genFinCode(params)

			if (ret.code == 200) {
				formData.value.finCode = ret.data
			} else {
				Swall('error', ret.msg)
			}
		})
	}
	function setItem(item) {
		console.log('item', item)
		formData.value.borrower = item.name
	}

	function formatNumber(value) {
		// 格式化数字为两位小数显示
		if (value) {
			// value = parseFloat(value).toFixed(2)
			return value.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
		} else {
			formData.value.upAmount = ''
		}
	}

	function moneyInput() {
		if (formData.value.lowAmount) {
			let originalValue = `${formData.value.lowAmount}`.replace(/\$\s?|(,*)/g, '')
			formData.value.upAmount = moneyToWords(originalValue)
		} else {
			formData.value.upAmount = ''
		}
	}

	// 打印单据电子版
	const printNote = () => {
		return new Promise(async (resolve, reject) => {
			let checkArrary = [
				'unit',
				'dept',
				'borrower',
				'duty',
				'returnDate',
				'lowAmount',
				'reason',
				'bankName',
				'bankNo',
				'bankAccount',
				'bankMemo'
			]

			tool.checkRequired(checkArrary, formData.value)
			excelApi.genExcel({ reportType: 'DEBIT', paramJson: JSON.stringify(formData.value) }).then((resp) => {
				downloadUtil.resultDownload(resp)
			})
			resolve()
		})
	}

	onBeforeMount(async () => {
		const element = document.querySelector('#btn-print')
		if (element) element.style.display = 'none'

		nextTick(() => {
			if (!isDisabled.value) {
				formData.value.initorId = userInfo.value.id
				formData.value.initor = userInfo.value.name
				formData.value.dept = userInfo.value.orgName
				formData.value.borrower = userInfo.value.name
				formData.value.expDate = moment().format('YYYY-MM-DD HH:mm:ss')
				formData.value.debitStatus = '0'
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
</style>
