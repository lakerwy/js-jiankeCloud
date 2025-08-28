<template>
	<JkFormArea type="flow" title="项目款拨付申请单（工程）">
		<template #header>
			<div flex="main:justify">
				<div class="top-area">
					<el-checkbox v-model="formData.type" size="large" :disabled="isDisabled"> 施工项目</el-checkbox>
				</div>
				<div class="top-area" flex="cross:center">拨付申请单编号：{{ formData.sn || '--' }}</div>
			</div>
		</template>
		<el-form ref="formRef" :disabled="isDisabled">
			<h4>工程总承包负责人</h4>
			<jk-form>
				<tr>
					<jk-form-item label="审核人" :labelWidth="'121'" required>
						<el-select value-key="id" filterable v-model="formData.epcUser" placeholder="" clearable>
							<el-option
								v-for="item in epcUserList"
								:key="item.id"
								:label="`${item.name} - ${item.positionName}`"
								:value="item.id"
							></el-option>
						</el-select>
					</jk-form-item>
				</tr>
			</jk-form>
			<!-- 合同信息 -->
			<ContractCom v-model="formData" :disabled="isDisabled" @onBack="getAccumuInfo"></ContractCom>
			<h4>本次收款 Collection this time</h4>
			<jk-form>
				<tr>
					<jk-form-item label="日期" :labelWidth="121">
						<el-date-picker
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD"
							v-model="formData.skDate"
							type="date"
							placeholder="请选择日期"
						/>
					</jk-form-item>
					<jk-form-item label="金额">
						<jk-inputmoney v-model="formData.skAmount" />
					</jk-form-item>
					<jk-form-item label="管理费费率">
						<el-input placeholder="" v-model="formData.skRate">
							<template #suffix>%</template>
						</el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="累计收款金额">
						<el-input disabled v-model="skLjAmount"> </el-input>
					</jk-form-item>
					<jk-form-item label="累计开票金额">
						<jk-inputmoney v-model="formData.skLjkpAmount" />
					</jk-form-item>
					<jk-form-item label="本次管理费金额">
						<el-input disabled v-model="skManageAmount"> </el-input>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="备注">
						<el-input placeholder="" v-model="formData.skMemo" type="textarea" :autosize="{ minRows: 3 }"> </el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>项目付款扣款信息 Project payment deduction information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="关联结算单" :labelWidth="121">
						<el-select filterable v-model="formData.settleNo" size="large">
							<el-option
								v-for="item in settlePayListOpitions"
								:key="item.id"
								:label="item.settleNo"
								:value="item.settleNo"
							></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="拨付款性质">
						<el-select v-model="formData.thisNature" placeholder="请选择">
							<el-option label="预付款" value="预付款" />
							<el-option label="进度款" value="进度款" />
							<el-option label="尾款" value="尾款" />
						</el-select>
					</jk-form-item>
					<jk-form-item label="累计收取管理费">
						<el-input disabled v-model="fkLjManageAmount">
							<template #append>元</template>
						</el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="累计收取税差">
						<jk-inputmoney v-model="formData.fkLjTaxAmount" />
					</jk-form-item>
					<jk-form-item label="累计收取签字费">
						<jk-inputmoney v-model="formData.fkLjSignAmount" />
					</jk-form-item>
					<jk-form-item label="累计工程罚款">
						<el-input disabled v-model="fkLjFineAmount">
							<template #append>元</template>
						</el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="累计扣取保证金">
						<el-input disabled v-model="fkLjGuaranteeAmount">
							<template #append>元</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="其他扣罚款累计金额">
						<el-input disabled v-model="fkLjOtherAmount">
							<template #append>元</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="前期累计拨付金额">
						<el-input disabled v-model="fkLjPreAmount">
							<template #append>元</template>
						</el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="小计">
						<el-input disabled v-model="fkTotalAmount">
							<template #append>元</template>
						</el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="本次可拨付金额">
						<el-input disabled v-model="thisAllowAmount">
							<template #append>元</template>
						</el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>项目基本情况 Basic information of the project</h4>
			<jk-form>
				<tr>
					<jk-form-item label="项目形象进度" :labelWidth="121">
						<el-input placeholder="" v-model="formData.xmProgress" @input="inputProgress">
							<template #suffix> % </template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="进度结算金额">
						<jk-inputmoney v-model="formData.xmProgressAmount" />
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="进度应收款">
						<jk-inputmoney v-model="formData.xmReceiveAmount" />
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>申请付款信息 Request payment information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="计划付款单编号">
						<el-select filterable v-model="formData.planNo" @change="setPlanCollectionList" size="large">
							<el-option
								v-for="item in planPayListOpitions"
								:key="item.id"
								:label="item.planNo"
								:value="item.planNo"
							></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="款项性质">
						<el-select v-model="formData.nature" placeholder="请选择">
							<el-option label="预付款" value="预付款" />
							<el-option label="进度款" value="进度款" />
							<el-option label="尾款" value="尾款" />
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="本次申请金额合计">
						<jk-inputmoney v-model="formData.thisApplyAmount" />
					</jk-form-item>
				</tr>
			</jk-form>
			<!-- 计划单 -->
			<div class="table-container" v-for="(item, index) in formData.planCollectionList" :key="index">
				<jk-form>
					<tr>
						<jk-form-item label="分包合同编号" colspan="2">
							<el-select disabled v-model="item.subContractNo" placeholder="">
								<el-option
									v-for="item in subOptions"
									:key="item.value"
									:label="item.contractNo"
									:value="item.contractNo"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="分包合同名称" colspan="5">
							<el-input disabled type="text" clearable v-model="item.subContractName"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="分包金额">
							<a-input-number
								v-model:value="item.subContractAmount"
								:formatter="formatNumber"
								:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
								:bordered="false"
								addon-after="元"
								:controls="false"
								size="large"
								disabled
							/>
						</jk-form-item>
						<jk-form-item label="分包盖章日期">
							<el-date-picker
								class="time-picker"
								format="YYYY-MM-DD"
								value-format="YYYY-MM-DD"
								v-model="item.sealDate"
								type="date"
								style="width: 100%"
								disabled
							/>
						</jk-form-item>
						<jk-form-item label="分包归档日期">
							<el-date-picker
								class="time-picker"
								format="YYYY-MM-DD"
								value-format="YYYY-MM-DD"
								v-model="item.filingDate"
								type="date"
								style="width: 100%"
								disabled
							/>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="收款单位编码" colspan="2">
							<el-input disabled placeholder="" v-model="item.unitCode"> </el-input>
						</jk-form-item>
						<jk-form-item label="收款单位名称" colspan="5">
							<el-input disabled placeholder="" v-model="item.unitName"> </el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="发票金额">
							<a-input-number
								v-model:value="item.fpLjAmount"
								:formatter="formatNumber"
								:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
								:bordered="false"
								addon-after="元"
								:controls="false"
								size="large"
								disabled
							/>
						</jk-form-item>
						<jk-form-item label="已支付金额">
							<a-input-number
								v-model:value="item.fpZfAmount"
								:formatter="formatNumber"
								:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
								:bordered="false"
								addon-after="元"
								:controls="false"
								size="large"
								disabled
							/>
						</jk-form-item>
						<jk-form-item label="已开票未付金额">
							<a-input-number
								v-model:value="item.fpWfAmount"
								:formatter="formatNumber"
								:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
								:bordered="false"
								addon-after="元"
								:controls="false"
								size="large"
								disabled
							/>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="开户行" colspan="5">
							<el-input disabled placeholder="" v-model="item.bankName"> </el-input>
						</jk-form-item>
						<jk-form-item label="银行账号" colspan="2">
							<el-input disabled v-model="item.bankNo" :controls="false"> </el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="款项内容" colspan="5">
							<el-input disabled placeholder="" v-model="item.content"> </el-input>
						</jk-form-item>
						<jk-form-item label="本次拨付金额" colspan="2">
							<a-input-number
								v-model:value="item.jhfkAmount"
								:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
								:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
								:bordered="false"
								addon-after="元"
								:controls="false"
								size="large"
								disabled
							/>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="附件">
							<XnNewUpload v-model="item.attach" :disabled="true"></XnNewUpload>
						</jk-form-item>
					</tr>
				</jk-form>
			</div>
		</el-form>
		<el-form :disabled="isApproval || !isXingz">
			<h4>部门审批 Department approval</h4>
			<h4>行政管理中心</h4>
			<jk-form>
				<tr>
					<jk-form-item label="意见" :labelWidth="150" required>
						<el-input type="textarea" v-model="formData.xzIdea" :autosize="{ minRows: 3 }"> </el-input>
					</jk-form-item>
				</tr>
			</jk-form>
		</el-form>
		<el-form :disabled="isApproval || !isEPC">
			<h4>工程总承包事业部</h4>
			<jk-form>
				<tr>
					<jk-form-item label="本次工程罚款金额" :labelWidth="150">
						<jk-inputmoney v-model="formData.gczcFineAmount" />
					</jk-form-item>
					<jk-form-item label="本次保证金扣款">
						<jk-inputmoney v-model="formData.gczcGuaranteeAmount" />
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="意见" required>
						<el-input v-model="formData.gczcIdea" type="textarea" :autosize="{ minRows: 3 }"> </el-input>
					</jk-form-item>
				</tr>
			</jk-form>
		</el-form>
		<el-form :disabled="isApproval || !isFinance">
			<h4>资产财务中心</h4>
			<jk-form>
				<tr>
					<jk-form-item label="工资预留" :labelWidth="150">
						<jk-inputmoney v-model="formData.cwWageAmount" />
					</jk-form-item>
					<jk-form-item label="合同未归档扣款">
						<jk-inputmoney v-model="formData.cwContractFineAmount" />
					</jk-form-item>
					<jk-form-item label="资金占用费扣款">
						<jk-inputmoney v-model="formData.cwFundFineAmount" />
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="五险一金">
						<jk-inputmoney v-model="formData.cwFiveAmount" />
					</jk-form-item>
					<jk-form-item label="保底额清算扣款">
						<jk-inputmoney v-model="formData.cwQsFineAmount" />
					</jk-form-item>
					<jk-form-item label="残保预留">
						<jk-inputmoney v-model="formData.cwDisaFineAmount" />
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="其他扣款">
						<jk-inputmoney v-model="formData.cwOtherFineAmount" />
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="小计">
						<el-input disabled v-model="deducTotal" size="large">
							<template #suffix>元</template>
						</el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="审定本次拨付金额" required>
						<jk-inputmoney v-model="formData.cwAuditAmount" />
					</jk-form-item>
					<jk-form-item label="本次收取管理费审定金额" required :labelWidth="190">
						<jk-inputmoney v-model="formData.cwManageAmount" />
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="意见" required>
						<el-input v-model="formData.cwIdea" type="textarea" :autosize="{ minRows: 3 }"> </el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<div flex="main:justify">
				<h4>出纳支付信息 Teller payment information</h4>
				<p><el-button type="primary" @click="addPay('allotmentCnList')" :disabled="false">添加</el-button></p>
			</div>
			<jk-form v-for="(item, index) in formData.allotmentCnList" :key="index">
				<tr>
					<jk-form-item label="收款单位编号" required :labelWidth="150">
						<el-select value-key="id" v-model="item.unitCode" @change="handleUnitCode(item, index)" size="large">
							<el-option
								v-for="(cnItem, planIndex) in formData.planCollectionList"
								:key="planIndex"
								:label="cnItem.unitCode"
								:value="cnItem.unitCode"
							></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="收款单位名称" required :labelWidth="120">
						<el-input placeholder="" v-model="item.unitName"></el-input
					></jk-form-item>
					<div class="delIcon" v-if="!isApproval">
						<delete-outlined @click="delPayment(index, 'allotmentCnList')" />
					</div>
				</tr>
				<tr>
					<jk-form-item label="本次付款合同编号" required>
						<!-- <el-input placeholder="" v-model="item.contractNo" size="large"></el-input> -->
						<el-select v-model="item.contractNo" placeholder="" size="large" @change="changeCnSub(item, index)">
							<el-option
								v-for="subItem in cnSubOptions"
								:key="subItem.value"
								:label="subItem.contractNo"
								:value="subItem.contractNo"
							></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="合同名称" required>
						<el-input placeholder="" v-model="item.contractName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="实际付款金额" required>
						<a-input-number
							v-model:value="item.realAmount"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							:bordered="false"
							addon-after="元"
							:controls="false"
							:disabled="isApproval"
						/>
					</jk-form-item>
					<jk-form-item label="实际付款日期" required>
						<el-date-picker
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD HH:mm:ss"
							v-model="item.realDate"
							type="date"
							placeholder="请选择日期"
							style="width: 100%"
						/>
					</jk-form-item>
				</tr>
			</jk-form>
			<jk-form>
				<tr style="margin-bottom: 10px">
					<jk-form-item label="本次实际付款" :labelWidth="150" required>
						<jk-inputmoney v-model="formData.cnRealTotalAmount" />
					</jk-form-item>
				</tr>
			</jk-form>
		</el-form>
	</JkFormArea>
</template>

<script setup>
	import allotmentApi from '@/api/prjPayment/allotment'
	import processApi from '@/api/flw/processApi'
	import ContractCom from './contractCom.vue'
	import planApi from '@/api/prjPayment/plan'
	import settleApi from '@/api/prjPayment/settle'
	import subcontractApi from '@/api/crm/subcontractApi'
	import tool from '@/utils/tool'
	import { ElMessage } from 'element-plus'

	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { formatNumber, setNumThousand, thousandBitSeparator } from './fundCom'
	import { processCopy } from '@/utils/index'

	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
		},
		recordData: {
			type: Object,
			default: () => {}
		},
		buttonInfo: {
			type: Array,
			default: () => []
		}
	})
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	const cwForm = {
		cwWageAmount: 0,
		cwContractFineAmount: 0,
		cwFundFineAmount: 0,
		cwFiveAmount: 0,
		cwQsFineAmount: 0,
		cwDisaFineAmount: 0,
		cwOtherFineAmount: 0
	}
	const formData = ref({
		type: false,
		...cwForm
	})

	const allUserList = ref(tool.data.get('allUserList'))
	const epcUserList = allUserList.value.filter((item) => {
		return item.firstOrgName == '工程总承包事业部' || item.firstOrgName == '湖北建科时代智能建造有限公司'
	})
	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	const firstOrgName = ref()
	firstOrgName.value = userInfo.value?.firstOrgName

	// const isXingz = firstOrgName.value == '行政管理中心'
	// const isEPC = firstOrgName.value == '工程总承包事业部' || firstOrgName.value == '湖北建科时代智能建造有限公司'
	// const isFinance = firstOrgName.value == '资产财务中心' || firstOrgName.value == '数字化研究院'

	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	const isXingz = ref(false)
	const isEPC = ref(false)
	const isFinance = ref(false)
	function setIsDisabled(val) {
		try {
			isXingz.value = isCurrentActivityName('行政审核人')
			isEPC.value = isCurrentActivityName('总承包审核人')
			isFinance.value =
				isCurrentActivityName('财务经理审核人') ||
				isCurrentActivityName('财务总监审核人') ||
				isCurrentActivityName('会计审核人')
		} catch (error) {
			console.log(error)
		}
	}

	const subOptions = ref()
	// 判断是否禁用
	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)
	const isBoth = ref()
	isBoth.value = tool.getIsApprovelAndSave(props.buttonInfo)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(async () => {
					formData.value = { ...newVal }
					if (newVal.accumulativeTotal) accumulativeTotal.value = formData.value.accumulativeTotal
					Object.keys(cwForm).forEach((item) => {
						formData.value[item] ? formData.value[item] : (formData.value[item] = 0)
					})
					if (formData.value.contractNo) {
						const ret = await subcontractApi.page({
							mainContractNo: formData.value.contractNo
						})
						if (ret.code == 200) cnSubOptions.value = ret.data.records
					}
					if (!formData.value.allotmentCnList || formData.value.allotmentCnList.length == 0) {
						formData.value.allotmentCnList = [{ id: snowflake.generate() }]
					}

					// 发起是 skRate 为 null 会报错
					if (!isDisabled.value) formData.value.skRate = ''

					setIsDisabled()
				})
			}
		},
		{ deep: true, immediate: true }
	)
	function getAccumuInfo(val) {
		subOptions.value = val
		formData.value.xmContractNo = formData.value.contractNo
		formData.value.xmContractName = formData.value.contractName
		formData.value.xmContractAmount = formData.value.contractAmount
		formData.value.xmCompleteAmount = formData.value.completeAmount
		accumulative()
		getOptions()
	}
	//获取选项
	async function getOptions() {
		console.log(formData.value, 'formData.value')
		// 计划单列表
		let pre = await planApi.planList({ contractNo: formData.value.contractNo })
		planPayListOpitions.value = pre.data

		// 结算单列表
		let res = await settleApi.settleList({ contractNo: formData.value.contractNo })
		settlePayListOpitions.value = res.data
	}
	//付款单列表
	const planPayListOpitions = ref([])
	const settlePayListOpitions = ref([])
	async function setPlanCollectionList(item) {
		let pre = planPayListOpitions.value.find((v) => v.planNo == item)
		let name = [
			'contractNo',
			'contractAmount',
			'contractName',
			'sealDate',
			'filingDate',
			'startDate',
			'endDate',
			'ctmName',
			'ctmCode',
			'termLimit',
			'prjAddress',
			'completeAmount',
			'completeAttach',
			'completeMemo',
			'clause'
		]
		name.forEach((item) => {
			formData.value[item] = pre[item]
		})

		// 计划单列表
		let planRes = await planApi.planList({ contractNo: formData.value.contractNo })

		// 申请单列表
		let allotmentRes = await allotmentApi.allotmentList({ contractNo: formData.value.contractNo })
		let fqAmountList = {}
		let invoiceList = {}
		pre.planCollectionList.map((v) => {
			fqAmountList[v.unitCode] = 0
			invoiceList[v.unitCode] = 0
			planRes.data.map((i) => {
				i.planInvoiceList.map((j) => {
					if (v.unitCode == j.unitCode) {
						// fqAmountList[j.unitCode] += j.fpAmount * j.page
						fqAmountList[j.unitCode] += j.fpAmount
					}
				})
			})

			allotmentRes.data.map((i) => {
				i.allotmentCnList.map((j) => {
					if (v.unitCode == j.unitCode) {
						invoiceList[j.unitCode] += Number(j.realAmount)
					}
				})
			})
		})
		// 计划单
		formData.value.planCollectionList = pre.planCollectionList.map((v) => {
			Object.keys(fqAmountList).forEach((item) => {
				if (item == v.unitCode) {
					v.fpLjAmount = Number(fqAmountList[item].toFixed(2))
				}
			})
			Object.keys(invoiceList).forEach((item) => {
				if (item == v.unitCode) {
					v.fpZfAmount = Number(invoiceList[item].toFixed(2))
				}
			})
			v.fpWfAmount = Number(((v.fpLjAmount ? v.fpLjAmount : 0) - (v.fpZfAmount ? v.fpZfAmount : 0)).toFixed(2))
			// 分包金额
			v.subContractAmount = v.subContractAmount ? Number(v.subContractAmount.toFixed(2)) : 0
			return v
		})
	}
	// 收款单位编号
	function handleUnitCode(item, index) {
		let cnItem = formData.value.planCollectionList.filter((v) => v.unitCode == item.unitCode)
		cnItem = cnItem ? cnItem[0] : {}

		formData.value.allotmentCnList[index] = {
			id: formData.value.allotmentCnList[index].id,
			unitCode: item.unitCode,
			unitName: cnItem.unitName
			// contractNo: item.subContractNo,
			// contractName: item.subContractName
		}
	}
	// 本次付款合同编号 || 分包合同
	const cnSubOptions = ref([])
	async function changeCnSub(item, index) {
		let subinfo = cnSubOptions.value.find((v) => v.contractNo == item.contractNo)

		formData.value.allotmentCnList[index].contractName = subinfo.projectName
	}
	function addPay(type) {
		formData.value[type].push({
			id: snowflake.generate()
		})
	}
	function delPayment(index, type) {
		if (formData.value[type].length == 1) {
			return ElMessage.warning('至少保留一条')
		}
		formData.value[type].splice(index, 1)
	}
	const accumulativeTotal = ref({
		fkLjPreAmount: 0, //前期累计拨付金额 - 前期累计拨付金额 al
		fkLjManageAmount: 0, //累计管理费金额 al   fkLjManageAmount
		fkLjTaxAmount: 0, // 累计 实际收取税差  se
		fkLjSignAmount: 0, //累计收取签字费金额 se
		fkLjFineAmount: 0, //累计工程罚款金额 se
		fkLjGuaranteeAmount: 0, // 累计保证金扣款
		fkLjOtherAmount: 0, //其他扣罚款累计金额
		skLjAmount: 0 //累计收款金额
	})
	//累计属性
	async function accumulative() {
		let settleRes = await settleApi.settleList({ contractNo: formData.value.contractNo })
		let settleInvoiceList = await settleApi.invoiceList({ contractNo: formData.value.contractNo })

		let allotmentRes = await allotmentApi.allotmentList({ contractNo: formData.value.contractNo })
		let total = {
			fkLjPreAmount: 0, //本次实际付款金额 - 前期累计拨付金额
			fkLjManageAmount: 0, //本次管理费金额
			fkLjTaxAmount: 0, // 本次实际收取税差
			fkLjSignAmount: 0, //本次收取签字费金额
			fkLjFineAmount: 0, //本次工程罚款金额
			fkLjGuaranteeAmount: 0, //本次保证金扣款
			fkLjOtherAmount: 0, //其他扣罚款累计金额
			skLjAmount: 0, //累计收款金额
			skLjkpAmount: 0 //累计开票金额
		}

		allotmentRes.data.map((v) => {
			v.allotmentCnList.map((j) => {
				total.fkLjPreAmount += j.realAmount
			})
			total.fkLjManageAmount += v.skManageAmount
			total.fkLjFineAmount += v.gczcFineAmount
			total.fkLjGuaranteeAmount += v.gczcGuaranteeAmount
			total.fkLjOtherAmount += v.cwTotalAmount
			total.skLjAmount += v.skAmount
		})
		settleRes.data.map((v) => {
			total.fkLjTaxAmount += Number(v.cwbSsThisAmount)
			total.fkLjSignAmount += Number(v.zsbCurrentSignAmount)
		})
		settleInvoiceList.data.map((v) => {
			total.skLjkpAmount += Number(v.kpAmount * v.page)
		})

		Object.keys(total).forEach((item) => {
			total[item] = Number(total[item].toFixed(2))
		})

		accumulativeTotal.value = total
		formData.value.accumulativeTotal = total

		Object.assign(formData.value, total)
	}
	async function inputProgress() {
		if (formData.value.xmProgress) {
			let total = (formData.value.contractAmount * formData.value.xmProgress) / 100 || 0
			formData.value.xmReceiveAmount = Number(total)
		} else {
			formData.value.xmReceiveAmount = 0
		}
	}
	//计算本次管理费金额
	const skManageAmount = computed(() => {
		let total =
			(formData.value.skAmount * formData.value.skRate) / 100
				? (formData.value.skAmount * formData.value.skRate) / 100
				: 0
		formData.value.skManageAmount = Number(total.toFixed(2))
		return total.toFixed(2)
	})

	//本次可拨付金额
	const thisAllowAmount = computed(() => {
		let total = Number(formData.value.skLjAmount) - Number(formData.value.fkTotalAmount)
		formData.value.thisAllowAmount = Number(total.toFixed(2))
		return thousandBitSeparator(total)
	})
	//项目付款扣款小计
	const fkTotalAmount = computed(() => {
		let total = 0
		let arr = [
			'fkLjManageAmount',
			'fkLjTaxAmount',
			'fkLjSignAmount',
			'fkLjFineAmount',
			'fkLjGuaranteeAmount',
			'fkLjOtherAmount',
			'fkLjPreAmount'
		]
		arr.forEach((item) => {
			total += Number(formData.value[item] ? Number(formData.value[item]) : 0)
		})
		formData.value.fkTotalAmount = Number(total.toFixed(2))
		return thousandBitSeparator(total)
	})
	//资产财务中心小计
	const deducTotal = computed(() => {
		let total = 0
		let arr = [
			'cwWageAmount',
			'cwContractFineAmount',
			'cwFundFineAmount',
			'cwFiveAmount',
			'cwQsFineAmount',
			'cwDisaFineAmount',
			'cwOtherFineAmount'
		]
		arr.forEach((item) => {
			total += Number(formData.value[item])
		})
		formData.value.cwTotalAmount = Number(total.toFixed(2))
		return thousandBitSeparator(total)
	})
	//计算累计收取管理费
	const fkLjManageAmount = computed(() => {
		let total = 0
		total =
			Number(accumulativeTotal.value.fkLjManageAmount) +
			(Number(formData.value.skManageAmount) ? Number(formData.value.skManageAmount) : 0)
		formData.value.fkLjManageAmount = Number(total.toFixed(2))
		return thousandBitSeparator(total)
	})
	//前期累计拨付金额
	const fkLjPreAmount = computed(() => {
		let total = Number(accumulativeTotal.value.fkLjPreAmount)
		if (formData.value.allotmentCnList) {
			formData.value.allotmentCnList.map((v) => {
				total += Number(v.realAmount) ? Number(v.realAmount) : 0
			})
		}
		formData.value.fkLjPreAmount = Number(total.toFixed(2))
		return thousandBitSeparator(total)
	})
	//累计工程罚款
	const fkLjFineAmount = computed(() => {
		let total
		total =
			Number(accumulativeTotal.value.fkLjFineAmount) +
			(Number(formData.value.gczcFineAmount) ? Number(formData.value.gczcFineAmount) : 0)
		formData.value.fkLjFineAmount = Number(total.toFixed(2))
		return thousandBitSeparator(total.toFixed(2))
	})
	//累计收款金额
	const skLjAmount = computed(() => {
		let total
		total =
			Number(accumulativeTotal.value.skLjAmount) +
			(Number(formData.value.skAmount) ? Number(formData.value.skAmount) : 0)
		total = Number(total.toFixed(2))
		formData.value.skLjAmount = total
		return thousandBitSeparator(total)
	})
	//leiji保证金扣款
	const fkLjGuaranteeAmount = computed(() => {
		let total
		total =
			Number(accumulativeTotal.value.fkLjGuaranteeAmount) +
			(Number(formData.value.gczcGuaranteeAmount) ? Number(formData.value.gczcGuaranteeAmount) : 0)
		formData.value.fkLjGuaranteeAmount = Number(total.toFixed(2))
		return thousandBitSeparator(total)
	})
	//累计其他罚款扣款
	const fkLjOtherAmount = computed(() => {
		let total
		total =
			Number(accumulativeTotal.value.fkLjOtherAmount) +
			(Number(formData.value.cwTotalAmount) ? Number(formData.value.cwTotalAmount) : 0)
		formData.value.fkLjOtherAmount = Number(total.toFixed(2))
		return thousandBitSeparator(total)
	})

	/*----------流程代码开始--------------*/
	function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			delete formData.value.status
			const ret = isDisabled.value ? await allotmentApi.edit(formData.value) : await allotmentApi.add(formData.value)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	// 自定义数据去除
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			let params = { ...formData.value }
			// 部门意见必填
			let checkArrary = []
			if (!isDisabled.value) checkArrary.push('epcUser')

			if (isDisabled.value && isXingz.value) checkArrary.push('xzIdea')
			if (isDisabled.value && isEPC.value) checkArrary.push('gczcIdea')
			if (isDisabled.value && isFinance.value) {
				//,
				checkArrary.push('cwAuditAmount', 'cwManageAmount', 'cwIdea')
			}
			tool.checkRequired(checkArrary, formData.value)
			resolve(params)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}

	defineExpose({
		initData,
		isDisabled,
		handelBusiness,
		getData,
		resetForm
	})
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(.form-addable .table-layout) {
		position: relative;
		margin-bottom: 5px;
	}
	.delIcon {
		margin: 1% 0 0 0.5%;
		position: absolute;
		cursor: pointer;
	}
	.delIcon:hover {
		color: var(--el-color-danger);
	}
	:deep().el-textarea.is-disabled .el-textarea__inner {
		background-color: unset !important;
	}
	.isBefore {
		:deep().el-input.is-disabled .el-input__inner {
			-webkit-text-fill-color: rgb(11, 188, 82) !important;
		}
	}
	:deep().ant-input-number-group-addon {
		color: #909399;
		border: 0;
		padding: 0 6px;
		background-color: unset;
	}
	:deep().ant-input-number-disabled {
		background-color: unset;
		color: #c0c4cc;
	}
</style>
