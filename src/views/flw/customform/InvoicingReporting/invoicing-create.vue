<template>
	<div>
		<JkFormArea type="flow" title="销售发票开具申请" :sn="formData.sn" :disabled="isDisabled">
			<h4>本次操作类型 ActionType</h4>
			<jk-form>
				<tr>
					<jk-form-item label="申请人单位" required>
						<el-radio-group v-model="formData.applyUnit" size="small">
							<el-radio label="总部"> </el-radio>
							<el-radio label="分公司"> </el-radio>
							<el-radio label="零星"> </el-radio>
						</el-radio-group>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="申请人" required>
						<el-input placeholder="请填写实际操作人姓名" v-model="formData.applyName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="部门审核人" required>
						<JkUserSelect v-model="formData.auditor"></JkUserSelect>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="开票单位" required>
						<el-select v-model="formData.billUnit" placeholder="请选择开票单位" clearable>
							<el-option v-for="item in selectBillUnit" :key="item.value" :value="item.value"></el-option>
						</el-select>
					</jk-form-item>
				</tr>
			</jk-form>
			<h3 class="text-red-500">填错罚款</h3>
			<h4>总包合同信息 Hetong Information</h4>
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
					<jk-form-item label="合同甲方">
						<el-input placeholder="" disabled v-model="formData.htCounterparty"></el-input>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="责任部门">
						<el-input placeholder="" disabled v-model="formData.htCompanyOrDepartment"></el-input>
					</jk-form-item>
					<jk-form-item label="责任人">
						<el-input placeholder="" disabled v-model="formData.htOwner"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目类型">
						<el-input placeholder="" disabled v-model="formData.htProjectType"></el-input
					></jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="累计开票金额(元)">
						<el-input-number :controls="false" placeholder="" v-model="formData.ljKpAmount"></el-input-number>
					</jk-form-item>
					<jk-form-item label="累计回款金额(元)">
						<el-input-number :controls="false" placeholder="" v-model="formData.ljHkAmount"></el-input-number>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="结算资料上传">
						<XnNewUpload v-model="formData.jsAttach" placeholder=""></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="购买方" required labelWidth="130">
						<el-input
							:class="formData.purchaser == formData.htCounterparty ? '' : 'isDifferent'"
							placeholder=""
							v-model="formData.purchaser"
						></el-input
					></jk-form-item>
					<jk-form-item label="纳税人类型" required>
						<el-select v-model="formData.taxpayerType" placeholder="" clearable>
							<el-option value="一般"></el-option>
							<el-option value="小规模"></el-option>
							<el-option value="非营业单位"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="发票类型" required>
						<el-select v-model="formData.fpType" placeholder="" clearable>
							<el-option value="纸质专票"></el-option>
							<el-option value="电子专票"></el-option>
							<el-option value="纸质普票"></el-option>
							<el-option value="电子普票"></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="纳税人识别号" colspan="2" required>
						<el-input placeholder="" v-model="formData.taxpayerNo"></el-input>
					</jk-form-item>
					<jk-form-item label="地址电话" colspan="4" required>
						<el-input placeholder="" v-model="formData.addressInfo"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="开户银行、账号" required>
						<el-input placeholder="" v-model="formData.bankInfo"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="发票备注" required>
						<el-input
							type="textarea"
							placeholder="请输入项目所在地、项目名称或其他要求；建科自身的开票信息，默认为汉口银行，如需改为其他银行请再次说明"
							rows="4"
							v-model="formData.fpMemo"
						></el-input
					></jk-form-item>
				</tr>
			</jk-form>
			<h4>开票信息 Billing information</h4>
			<JkDynamicTable
				v-model="formData.kpList"
				show-summary
				:summary-method="
					(v) => {
						return tool.getSummaries(v, ['amount'])
					}
				"
			>
				<el-table-column label="开票内容" prop="content" labelClassName="labelRequired" width="200">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.content"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="税率(%)" prop="taxRate" labelClassName="labelRequired">
					<template #default="scope">
						<el-input-number :controls="false" placeholder="" v-model="scope.row.taxRate"></el-input-number>
					</template>
				</el-table-column>
				<el-table-column label="开票金额" prop="amount" labelClassName="labelRequired">
					<template #default="scope">
						<el-input-number :controls="false" placeholder="" v-model="scope.row.amount"></el-input-number>
					</template>
				</el-table-column>
				<el-table-column label="规格型号" prop="model">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.model"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="数量" prop="nums" width="80">
					<template #default="scope">
						<el-input-number :controls="false" placeholder="" v-model="scope.row.nums"></el-input-number>
					</template>
				</el-table-column>
				<el-table-column label="单价" prop="price" width="80">
					<template #default="scope">
						<el-input-number :controls="false" placeholder="" v-model="scope.row.price"></el-input-number>
					</template>
				</el-table-column>
				<el-table-column label="备注" prop="memo" labelClassName="labelRequired">
					<template #default="scope">
						<el-input type="textarea" :autosize="{ minRows: 3 }" placeholder="" v-model="scope.row.memo"></el-input>
					</template>
				</el-table-column>
			</JkDynamicTable>
			<h4>本次预缴税款(工程业务) Reserve Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="增值税">
						<el-input-number :controls="false" placeholder="" v-model="formData.addTax"></el-input-number
					></jk-form-item>
					<jk-form-item label="所得税">
						<el-input-number :controls="false" placeholder="" v-model="formData.incomeTax"></el-input-number>
					</jk-form-item>
					<jk-form-item label="个人所得税">
						<el-input-number :controls="false" placeholder="" v-model="formData.perIncomeTax"></el-input-number>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="城建税">
						<el-input-number :controls="false" placeholder="" v-model="formData.buildTax"></el-input-number>
					</jk-form-item>
					<jk-form-item label="教育附加">
						<el-input-number :controls="false" placeholder="" v-model="formData.eduTax"></el-input-number>
					</jk-form-item>
					<jk-form-item label="地方教育附加">
						<el-input-number :controls="false" placeholder="" v-model="formData.placeEduTax"></el-input-number>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="印花税">
						<el-input-number :controls="false" placeholder="" v-model="formData.stampTax"></el-input-number
					></jk-form-item>
					<jk-form-item label="其他税种">
						<el-input-number :controls="false" placeholder="" v-model="formData.otherTax"></el-input-number
					></jk-form-item>
					<jk-form-item label="完税凭证日期">
						<el-date-picker
							type="date"
							v-model="formData.proofDate"
							placeholder="选择日期"
							style="width: 100%"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="本次预缴税款合计" colspan="2">
						<el-input disabled placeholder="" v-model="formData.preTaxTotal"></el-input
					></jk-form-item>
					<jk-form-item label="累计预缴税款金额" colspan="4">
						<el-input placeholder="" v-model="formData.ljPreTax"></el-input
					></jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="完税凭证附件上传">
						<XnNewUpload v-model="formData.pfAttach" placeholder=""></XnNewUpload>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="开票备注">
						<el-input type="textarea" rows="4" v-model="formData.kpMemo"></el-input
					></jk-form-item>
				</tr>
			</jk-form>
			<h4>结果反馈 Result information</h4>
			<el-form :disabled="isDisabledObj.approve" size="large">
				<jk-form>
					<tr>
						<jk-form-item label="本次应收税差">
							<el-input-number :controls="false" placeholder="" v-model="formData.ysTaxDiff"></el-input-number
						></jk-form-item>
						<jk-form-item label="本次预收税差">
							<el-input-number :controls="false" placeholder="" v-model="formData.perTaxDiff"></el-input-number>
						</jk-form-item>
						<jk-form-item label="累计预收税差">
							<el-input-number :controls="false" placeholder="" v-model="formData.ljPerTaxDiff"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="收取方式">
							<el-select v-model="formData.gatherType" placeholder="" clearable>
								<el-option value="现金"></el-option>
								<el-option value="对公"></el-option>
								<el-option value="预留"></el-option>
								<el-option value="其他"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="税差税率(%)">
							<el-input placeholder="" v-model="formData.taxDiffRate"></el-input>
						</jk-form-item>
						<jk-form-item label="其他说明事项">
							<el-input placeholder="" v-model="formData.otherMemo"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="附件上传">
							<XnNewUpload v-model="formData.taxAttach" :disabled="isDisabledObj.approve"></XnNewUpload>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>成本票应收</h4>
				<JkDynamicTable
					v-model="formData.costList"
					show-summary
					:summary-method="
						(v) => {
							return tool.getSummaries(v, ['amount'])
						}
					"
				>
					<el-table-column label="成本票单位" prop="costUnit">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.costUnit"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="税率(%)" prop="taxRate">
						<template #default="scope">
							<el-input-number :controls="false" placeholder="" v-model="scope.row.taxRate"></el-input-number>
						</template>
					</el-table-column>
					<el-table-column label="含税金额" prop="amount">
						<template #default="scope">
							<el-input-number :controls="false" placeholder="" v-model="scope.row.amount"></el-input-number>
						</template>
					</el-table-column>
				</JkDynamicTable>
				<h4 class="mt-4">开票确认</h4>
				<JkDynamicTable
					v-model="formData.billList"
					show-summary
					:summary-method="
						(v) => {
							return tool.getSummaries(v, ['amount'])
						}
					"
				>
					<el-table-column label="发票号码" prop="fpNo">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.fpNo"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="开票日期" prop="kpDate">
						<template #default="scope">
							<el-date-picker
								type="date"
								v-model="scope.row.kpDate"
								placeholder="选择日期"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</template>
					</el-table-column>
					<el-table-column label="发票内容" prop="content">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.content"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="税率(%)" prop="taxRate">
						<template #default="scope">
							<el-input-number :controls="false" v-model="scope.row.taxRate"></el-input-number>
						</template>
					</el-table-column>
					<el-table-column label="价税合计" prop="amount">
						<template #default="scope">
							<el-input-number :controls="false" v-model="scope.row.amount"></el-input-number>
						</template>
					</el-table-column>
					<el-table-column label="税额" prop="taxAmount">
						<template #default="scope">
							<el-input-number :controls="false" v-model="scope.row.taxAmount"></el-input-number>
						</template>
					</el-table-column>
				</JkDynamicTable>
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

	const selectBillUnit = tool.dictList('selectBillUnit')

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
				if (!formData.value.operatorId) {
					formData.value.operatorId = tool.data.get('USER_INFO').id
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
				'billUnit',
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
