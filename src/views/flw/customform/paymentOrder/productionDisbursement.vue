<template>
	<div>
		<JkFormArea type="flow" title="生产院拨付" :sn="formData.sn" :disabled="isDisabled">
			<h4>本次操作类型</h4>
			<jk-form>
				<tr>
					<jk-form-item label="申请人部门" labelWidth="120">
						<el-input placeholder="" v-model="formData.value"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目负责人">
						<el-input placeholder="" v-model="formData.applyName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="产值归属部门">
						<el-input placeholder="" v-model="formData.value"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>总包合同信息</h4>
			<jk-form>
				<tr>
					<jk-form-item label="合同名称" colWidth="400">
						<el-select
							value-key="id"
							placeholder=""
							clearable
							style="width: 100%"
							filterable
							remote
							:filter-method="queryLazy"
							v-model="formData.htProjectName"
							@change="setItems"
						>
							<el-option
								v-for="(item, index) in selsetList"
								:key="index"
								:label="item.label"
								:value="item.value"
							></el-option> </el-select
					></jk-form-item>
					<jk-form-item label="销售合同编号">
						<el-input placeholder="" disabled v-model="formData.htContractNo"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="合同金额">
						<el-input placeholder="" disabled v-model="formData.htContractAmount"></el-input>
					</jk-form-item>
					<jk-form-item label="结算金额">
						<el-input placeholder="" disabled v-model="formData.htCounterparty"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>收款开票情况</h4>
			<jk-form>
				<tr>
					<jk-form-item label="本次收款时间">
						<el-date-picker
							type="date"
							v-model="formData.receiptDate"
							placeholder="选择日期"
							style="width: 100%"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</jk-form-item>
					<jk-form-item label="本次收款金额">
						<el-input placeholder="" disabled v-model="formData.htContractNo"></el-input>
					</jk-form-item>
					<jk-form-item label="管理费比例">
						<el-input placeholder="" disabled v-model="formData.htContractAmount"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="累计收款金额">
						<el-input placeholder="" disabled v-model="formData.htContractAmount"></el-input>
					</jk-form-item>
					<jk-form-item label="累计开票金额">
						<el-input placeholder="" disabled v-model="formData.htCounterparty"></el-input>
					</jk-form-item>
					<jk-form-item label="本次管理费金额">
						<el-input placeholder="" disabled v-model="formData.htCounterparty"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>项目资金情况</h4>
			<jk-form>
				<tr>
					<jk-form-item label="前期已拨款" labelWidth="130">
						<el-input placeholder="" v-model="formData.purchaser"></el-input
					></jk-form-item>
					<jk-form-item label="前期扣税差">
						<el-input placeholder="" v-model="formData.purchaser"></el-input>
					</jk-form-item>
					<jk-form-item label="前期其他扣款" labelWidth="120">
						<el-input placeholder="" v-model="formData.purchaser"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="前期管理费" colspan="2">
						<el-input placeholder="" v-model="formData.taxpayerNo"></el-input>
					</jk-form-item>
					<jk-form-item label="前期累计支出金额" colspan="4" labelWidth="145">
						<el-input placeholder="" v-model="formData.addressInfo"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="前期资金余额">
						<el-input placeholder="" v-model="formData.bankInfo"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="累计拨付金额" labelWidth="130">
						<el-input placeholder="" v-model="formData.purchaser"></el-input
					></jk-form-item>
					<jk-form-item label="累计税差">
						<el-input placeholder="" v-model="formData.purchaser"></el-input>
					</jk-form-item>
					<jk-form-item label="累计扣款">
						<el-select v-model="formData.fpType" placeholder="" clearable>
							<el-option value="专用发票"></el-option>
							<el-option value="纸质普票"></el-option>
							<el-option value="电子普票"></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="累计管理费" colspan="2">
						<el-input placeholder="" v-model="formData.purchaser"></el-input
					></jk-form-item>
					<jk-form-item label="资金余额" colspan="4">
						<el-input placeholder="" v-model="formData.purchaser"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<JKDynamicArea v-model="formData.list" title="付款信息">
				<template v-slot="{ scope, index }">
					<jk-form>
						<tr>
							<jk-form-item label="分包合同编号" labelWidth="130">
								<el-input placeholder="" v-model="scope.purchaser"></el-input
							></jk-form-item>
							<jk-form-item label="合同名称">
								<el-input placeholder="" v-model="scope.purchaser"></el-input>
							</jk-form-item>
							<jk-form-item label="合同金额">
								<el-input placeholder="" disabled v-model="scope.htContractAmount"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="合同乙方" colspan="2">
								<el-input placeholder="" v-model="scope.taxpayerNo"></el-input>
							</jk-form-item>
							<jk-form-item label="累计开票金额" colspan="4" labelWidth="125">
								<el-input placeholder="" v-model="scope.addressInfo"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="收款单位名称" labelWidth="120">
								<el-input placeholder="" disabled v-model="scope.htContractAmount"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="开票未付金额" labelWidth="130">
								<el-input placeholder="" v-model="scope.purchaser"></el-input
							></jk-form-item>
							<jk-form-item label="款项性质">
								<el-input placeholder="" v-model="scope.purchaser"></el-input>
							</jk-form-item>
							<jk-form-item label="开票税率">
								<el-input placeholder="" v-model="scope.bankInfo"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="银行账户">
								<el-input placeholder="" v-model="scope.purchaser"></el-input
							></jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="本次计划支付金额" labelWidth="145">
								<el-input placeholder="" v-model="scope.purchaser"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="其他说明事项">
								<el-input
									placeholder=""
									type="textarea"
									:autosize="{ minRows: 3 }"
									v-model="scope.purchaser"
								></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="资料附件">
								<XnNewUpload v-model="scope.purchaser"></XnNewUpload>
							</jk-form-item>
						</tr>
					</jk-form>
				</template>
			</JKDynamicArea>

			<h4>结果反馈</h4>
			<el-form :disabled="isDisabledObj.approve" size="large">
				<jk-form>
					<tr>
						<jk-form-item label="本次收取税差">
							<el-input-number :controls="false" placeholder="" v-model="formData.ysTaxDiff"></el-input-number
						></jk-form-item>
						<jk-form-item label="其他扣款">
							<el-input-number :controls="false" placeholder="" v-model="formData.perTaxDiff"></el-input-number>
						</jk-form-item>
						<jk-form-item label="现金扣款金额">
							<el-input-number :controls="false" placeholder="" v-model="formData.ljPerTaxDiff"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="本次核定拨付金额">
							<el-input-number :controls="false" placeholder="" v-model="formData.ysTaxDiff"></el-input-number>
						</jk-form-item>
						<jk-form-item label="本次核定管理费">
							<el-input placeholder="" v-model="formData.taxDiffRate"></el-input>
						</jk-form-item>
						<jk-form-item label="累计现金扣款">
							<el-input placeholder="" v-model="formData.otherMemo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</el-form>
			<h4>出纳确认</h4>
			<el-form :disabled="isDisabledObj.approve" size="large">
				<jk-form>
					<tr>
						<jk-form-item label="分包合同编号">
							<el-input-number :controls="false" placeholder="" v-model="formData.ysTaxDiff"></el-input-number
						></jk-form-item>
						<jk-form-item label="收款编码">
							<el-input-number :controls="false" placeholder="" v-model="formData.perTaxDiff"></el-input-number>
						</jk-form-item>
						<jk-form-item label="现金扣款金额">
							<el-input-number :controls="false" placeholder="" v-model="formData.ljPerTaxDiff"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="支付金额" colspan="2">
							<el-input-number :controls="false" placeholder="" v-model="formData.ysTaxDiff"></el-input-number>
						</jk-form-item>
						<jk-form-item label="日期" colspan="4">
							<el-date-picker
								type="date"
								v-model="formData.receiptDate"
								placeholder="选择日期"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>
				</jk-form>
			</el-form>
		</JkFormArea>
	</div>
</template>

<script setup>
	import hetongApi from '@/api/crm/hetongApi'
	import invoiceApi from '@/api/prjPayment/invoiceApi'
	import { processStatus } from '@/utils/constants'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import SnowflakeId from 'snowflake-id'
	import { processCopy } from '@/utils/index'

	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})
	const formData = ref({})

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
			nextTick(() => {
				formData.value = { ...newVal }
				for (const listKey of ['billList', 'costList', 'kpList', 'auditor']) {
					formData.value[listKey] =
						formData.value[listKey] && formData.value[listKey].length > 0 ? JSON.parse(formData.value[listKey]) : []
					if (!isDisabled.value && ['billList', 'costList', 'kpList'].includes(listKey)) {
						formData.value[listKey] = formData.value[listKey].map((item) => ({ ...item, id: snowflake.generate() }))
					}
				}
			})
		},
		{ deep: true, immediate: true }
	)
	watch(
		() => [
			formData.value.addTax,
			formData.value.incomeTax,
			formData.value.perIncomeTax,
			formData.value.buildTax,
			formData.value.eduTax,
			formData.value.placeEduTax,
			formData.value.stampTax,
			formData.value.otherTax
		],
		(newValue, oldValue) => {
			formData.value.preTaxTotal = newValue.reduce((pre, cur) => pre + (cur || 0), 0).toFixed(2)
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
				'applyUnit',
				'applyName',
				'auditor',
				'purchaser',
				'taxpayerType',
				'fpType',
				'taxpayerNo',
				'addressInfo',
				'bankInfo',
				'fpMemo',
				'kpList'
			]
			let labelArry = ['content', 'taxRate', 'amount', 'memo']

			tool.checkRequired(checkArrary, formData.value)

			for (const item of formData.value.kpList) {
				tool.checkRequired(labelArry, item)
			}

			formDataFmt.value = { ...formData.value }
			for (const listKey of ['billList', 'costList', 'kpList']) {
				formDataFmt.value[listKey] = JSON.stringify(formData.value[listKey])
			}
			if (formDataFmt.value.auditor?.length > 0) {
				formDataFmt.value.auditorIds = formData.value.auditor.map((v) => v.id).join(',')
				formDataFmt.value.auditor = JSON.stringify(formData.value.auditor)
			}
			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			const ret = isDisabled.value ? await invoiceApi.edit(formData.value) : await invoiceApi.add(formData.value)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	// 开票信息
	const selsetList = ref([])
	async function queryLazy(query) {
		const ret = await hetongApi.page({
			searchKey: query,
			size: 20,
			current: 0
		})
		if (ret.code == 200) {
			nextTick(() => {
				selsetList.value = ret.data.records
					.filter((v) => v.status == processStatus.COMPLETED)
					.map((item) => ({
						label: item.projectName,
						value: item
					}))
			})
		}
	}

	function setItems(item) {
		nextTick(async () => {
			formData.value.htContractNo = item.contractNo
			formData.value.htProjectName = item.projectName
			formData.value.htContractAmount = item.contractAmount
			formData.value.htCounterparty = item.counterparty
			formData.value.htCompanyOrDepartment = item.companyOrDepartment
			formData.value.htOwner = item.owner
			formData.value.htProjectType = item.bizProjectType
			formData.value.heTongId = item.id
			const ret = await invoiceApi.getTopLjInfo({
				htContractNo: item.contractNo
			})
			if (ret.code == 200 && ret.data) {
				const { id, ...filteredItem } = ret.data // 使用解构赋值来排除 id 字段
				formData.value = { ...formData.value, ...filteredItem }
			}
		})
	}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})

	onBeforeMount(() => {
		queryLazy()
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

	:deep(.isDifferent) {
		.el-input__inner {
			color: red;
		}
	}
</style>
