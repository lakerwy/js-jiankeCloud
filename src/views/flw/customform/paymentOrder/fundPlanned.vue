<template>
	<div>
		<JkFormArea type="flow" title="项目款计划付款单（工程）" :sn="formData.sn" :disabled="isDisabled">
			<!-- 合同信息 -->
			<ContractCom v-model="formData" :disabled="isDisabled" @onBack="getAccumuInfo"></ContractCom>
			<JKDynamicArea
				v-model="formData.planCollectionList"
				title="收款单位信息 Consignee information"
				:idFlag="false"
				:disabled="isDisabled"
			>
				<template #default="{ scope, index }">
					<jk-form>
						<tr>
							<jk-form-item label="分包合同编号">
								<el-select v-model="scope.subContractNo" placeholder="" @change="setSubInfo(scope, index)">
									<el-option
										v-for="item in subOptions"
										:key="item.value"
										:label="item.contractNo"
										:value="item.contractNo"
									></el-option>
								</el-select>
							</jk-form-item>

							<jk-form-item label="分包合同名称">
								<el-input type="text" clearable v-model="scope.subContractName"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="分包盖章日期">
								<el-date-picker
									class="time-picker"
									format="YYYY-MM-DD"
									value-format="YYYY-MM-DD"
									v-model="scope.sealDate"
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
									v-model="scope.filingDate"
									type="date"
									style="width: 100%"
									disabled
								/>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="分包金额">
								<a-input-number
									v-model:value="scope.subContractAmount"
									:formatter="formatNumber"
									:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
									:bordered="false"
									addon-after="元"
									:controls="false"
									:disabled="isDisabled"
								/>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="收款单位编码">
								<el-input placeholder="" v-model.trim="scope.unitCode"></el-input>
							</jk-form-item>

							<jk-form-item label="收款单位名称">
								<el-input placeholder="" v-model="scope.unitName"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="开户行">
								<el-input placeholder="" v-model="scope.bankName"></el-input>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="银行账号">
								<el-input v-model="scope.bankNo"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="计划付款金额">
								<a-input-number
									v-model:value="scope.jhfkAmount"
									:formatter="formatNumber"
									:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
									:bordered="false"
									addon-after="元"
									:controls="false"
									:disabled="isDisabled"
								/>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="款项性质">
								<el-select v-model="scope.nature" placeholder="请选择">
									<el-option label="预付款" value="预付款" />
									<el-option label="进度款" value="进度款" />
									<el-option label="尾款" value="尾款" />
								</el-select>
							</jk-form-item>
							<jk-form-item label="款项内容">
								<el-input placeholder="" v-model="scope.content"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<td class="table-cell">
								<div class="static-content-item">合同付款条款信息</div>
							</td>
							<td colspan="5">
								<el-input type="textarea" placeholder="" v-model="scope.payTerms" :autosize="{ minRows: 3 }"></el-input>
							</td>
						</tr>
						<tr>
							<td class="table-cell">
								<div class="static-content-item">合作方付款计划<br />后续安排</div>
							</td>
							<td colspan="5">
								<el-input type="textarea" placeholder="" v-model="scope.payPlan" :autosize="{ minRows: 3 }"></el-input>
							</td>
						</tr>
						<tr>
							<td class="table-cell">
								<div class="static-content-item">附件上传</div>
							</td>
							<td colspan="5">
								<XnNewUpload v-model="scope.attach" :disabled="isDisabled"></XnNewUpload>
							</td>
						</tr>
					</jk-form>
				</template>
			</JKDynamicArea>
			<h4>开票信息 Billing information</h4>
			<JkDynamicTable
				class="tableArea"
				:isSerial="false"
				v-model="formData.planInvoiceList"
				:row-class-name="getRowClassName"
				show-summary
				:summary-method="setSumary"
			>
				<el-table-column label="发票号码" prop="fpNo">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.fpNo" :disabled="isDisabled || scope.row.isBefore"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="收款单位编码" prop="unitCode">
					<template #default="scope">
						<el-select
							v-model="scope.row.unitCode"
							placeholder=""
							:disabled="isDisabled || scope.row.isBefore"
							@change="changeUnit(scope.row, scope.$index)"
						>
							<el-option
								v-for="item in formData.planCollectionList"
								:key="item.unitCode"
								:label="item.unitCode"
								:value="item.unitCode"
							></el-option>
						</el-select>
					</template>
				</el-table-column>
				<el-table-column label="收款单位名称" prop="unitName">
					<template #default="scope">
						<el-input v-model="scope.row.unitName" :disabled="isDisabled || scope.row.isBefore"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="普票/专票" prop="type">
					<template #default="scope">
						<el-select v-model="scope.row.type" placeholder="请选择" :disabled="isDisabled || scope.row.isBefore">
							<el-option label="普票" value="普票" />
							<el-option label="专票" value="专票" />
						</el-select>
					</template>
				</el-table-column>
				<el-table-column label="发票份数" prop="page" width="80">
					<template #default="scope">
						<el-input-number
							:controls="false"
							v-model="scope.row.page"
							:disabled="isDisabled || scope.row.isBefore"
						></el-input-number>
					</template>
				</el-table-column>
				<el-table-column label="税率(专用发票)" prop="rate" width="90">
					<template #default="scope">
						<a-input-number
							v-model:value="scope.row.rate"
							:bordered="false"
							:controls="false"
							addon-after=" %"
							size="large"
							:disabled="isDisabled || scope.row.isBefore"
						/>
					</template>
				</el-table-column>
				<el-table-column label="税额(元)" prop="seAmount" width="130">
					<template #default="scope">
						<a-input-number
							v-model:value="scope.row.seAmount"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							:bordered="false"
							addon-after="元"
							:controls="false"
							size="large"
							disabled
						/>
					</template>
				</el-table-column>
				<el-table-column label="发票金额(元)" prop="fpAmount" width="140">
					<template #default="scope">
						<a-input-number
							v-model:value="scope.row.fpAmount"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							:bordered="false"
							addon-after="元"
							:controls="false"
							size="large"
							:disabled="isDisabled || scope.row.isBefore"
						/>
					</template>
				</el-table-column>
			</JkDynamicTable>
			<!--			<h4>累计支付信息 Cumulative payment information</h4>-->
			<!--			<el-table-->
			<!--				:data="formData.totalPayment"-->
			<!--				border-->
			<!--				size="small"-->
			<!--				class="tableArea mb-4"-->
			<!--				:header-cell-style="{ 'text-align': 'center' }"-->
			<!--			>-->
			<!--				<el-table-column width="70" label="序号" type="index" align="center" fixed></el-table-column>-->
			<!--				<el-table-column align="center" label="收款单位编码" prop="unitCode"></el-table-column>-->
			<!--				<el-table-column align="center" label="累计支付金额（元）" prop="realAmount"></el-table-column>-->
			<!--				<el-table-column align="center" label="开票未付金额（元）" prop="fpAmount"></el-table-column>-->
			<!--			</el-table>-->
			<h4>资产财务中心意见 Asset finance Center advice</h4>
			<jk-form>
				<tr>
					<jk-form-item label="财务审定付款金额" colspan="6">
						<jk-inputmoney v-model="formData.cwFkAmount" :numberDisabled="isApproval" />
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="审核意见" colspan="6">
						<el-input
							type="textarea"
							v-model="formData.cwIdea"
							:autosize="{ minRows: 3 }"
							:disabled="isApproval"
						></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
	</div>
</template>

<script setup>
	import allotmentApi from '@/api/prjPayment/allotment'
	import paymentApi from '@/api/prjPayment/plan'
	import processApi from '@/api/flw/processApi'
	import _ from 'lodash'
	// import fundContract from './fund-contract.vue'
	import ContractCom from './contractCom.vue'
	import tool from '@/utils/tool'
	import { ElMessage } from 'element-plus'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { formatNumber, setNumThousand } from './fundCom'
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
	// 判断是否禁用
	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)
	// form表单信息
	const setCollList = () => [{ id: snowflake.generate(), unitCode: '', unitName: '' }]
	const setInvoiceList = () => [
		{ id: snowflake.generate(), content: '', fpAmount: 0, seAmount: 0, page: 1, isBefore: false }
	]
	const formData = ref({
		planCollectionList: setCollList(),
		planInvoiceList: setInvoiceList()
	})
	// -----------------------业务固定模板开始---------------------------
	//获取当前合同编号的累计支付金额
	const invoicePaid = ref({})
	const subOptions = ref()
	//选了合同名称后数据回显--开票信息和累计支付信息回显
	async function getAccumuInfo(val) {
		subOptions.value = val
		// try {
		// 	// 获取分配列表
		// 	const [allotmentRes, invoiceRes] = await Promise.all([
		// 		allotmentApi.allotmentList({ contractNo: formData.value.contractNo }),
		// 		paymentApi.invoiceList({ contractNo: formData.value.contractNo })
		// 	])
		// 	// 处理发票列表
		// 	formData.value.planInvoiceList = invoiceRes.data.length
		// 		? invoiceRes.data.map((v) => ({ ...v, isBefore: true }))
		// 		: setInvoiceList()
		// 	// 计算累计支付信息
		// 	const total = allotmentRes.data
		// 		.flatMap((element) => element.allotmentCnList)
		// 		.reduce((acc, { unitCode, realAmount }) => {
		// 			acc[unitCode] = (acc[unitCode] || 0) + Number(realAmount)
		// 			return acc
		// 		}, {})
		// 	// 格式化金额
		// 	Object.entries(total).forEach(([key, value]) => {
		// 		total[key] = setNumThousand(value.toFixed(2))
		// 	})
		// 	invoicePaid.value = total
		// 	formData.value.invoicePaid = Object.keys(invoicePaid.value).length ? invoicePaid.value : null
		// } catch (error) {
		// 	console.error('Error fetching or processing data:', error)
		// }
	}
	//选择分包合同编号后--收款单信息回显
	async function setSubInfo(item, index) {
		let subinfo = subOptions.value.find((v) => v.contractNo == item.subContractNo)
		formData.value.planCollectionList[index].subContractId = subinfo.id
		formData.value.planCollectionList[index].subContractAmount = subinfo.contractAmount
		formData.value.planCollectionList[index].subContractName = subinfo.projectName
		formData.value.planCollectionList[index].sealDate = subinfo.sealDate
		formData.value.planCollectionList[index].filingDate = subinfo.filingDate
	}
	// 开票信息
	function changeUnit(item, index) {
		const selectUnit = formData.value.planCollectionList.filter((v) => v.unitCode == item.unitCode)
		formData.value.planInvoiceList[index].unitName = selectUnit[0]?.unitName
	}
	// 自定义数据去除
	function submitApi() {
		return new Promise((resolve, reject) => {
			let params = { ...formData.value }
			resolve(params)
		})
	}
	// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let data = formData.value
			data.planInvoiceList = data.planInvoiceList.filter((item) => !item.isBefore)
			const ret = isDisabled.value ? await paymentApi.edit(data) : await paymentApi.add(data)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	function getRowClassName({ row }) {
		if (row.isBefore) return 'isBefore'
		return ''
	}
	function setSumary({ columns, data }) {
		let dataNames = ['page', 'seAmount', 'fpAmount']
		const sums = []
		columns.forEach((column, index) => {
			if (index === 0) {
				sums[index] = '小计'
				return
			}
			const values = data.map((item) => Number(item[column.property]))
			if (dataNames.includes(column.property)) {
				let temp = values.reduce((prev, curr) => {
					const value = Number(curr)
					if (!isNaN(value)) {
						return prev + curr
					} else {
						return prev
					}
				}, 0)
				sums[index] = column.property === 'page' ? temp : setNumThousand(temp.toFixed(2))
			}
		})
		return sums
	}
	const calculateTotalsAndInvoiceUnpaid = (list) => {
		let total = list.reduce((acc, obj) => {
			const existing = acc.find((item) => item.unitCode === obj.unitCode)
			if (existing) {
				existing.fpAmount += obj.fpAmount
			} else {
				acc.push({
					unitCode: obj.unitCode,
					fpAmount: obj.fpAmount
				})
			}
			return acc
		}, [])
		formData.value.totalPayment = total.map((item) => {
			let realAmount = 0,
				fpAmount = item.fpAmount
			if (invoicePaid.value && invoicePaid.value[item.unitCode]) {
				realAmount = invoicePaid.value[item.unitCode]
				fpAmount = item.fpAmount - setNumThousand(realAmount, true)
			}
			return {
				...item,
				realAmount: realAmount,
				fpAmount: fpAmount ? setNumThousand(fpAmount.toFixed(2)) : fpAmount
			}
		})
	}
	// 开票信息和累计支付信息计算反显
	watch(
		() => formData.value.planInvoiceList,
		(newVal, oldVal) => {
			if (newVal) {
				// calculateTotalsAndInvoiceUnpaid(newVal)
				// 计算税额
				formData.value.planInvoiceList.map((v) => {
					v.seAmount = v.rate * v.fpAmount ? ((v.rate * v.fpAmount) / (Number(v.rate) + 100)).toFixed(2) : 0
					return v
				})
			}
		},
		{ deep: true, immediate: true }
	)
	// formData数据初始化
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = { ...newVal }
					if (newVal.invoicePaid) invoicePaid.value = formData.value.invoicePaid
					if (!formData.value.planInvoiceList || formData.value.planInvoiceList.length == 0) {
						formData.value.planInvoiceList = setInvoiceList()
					}
					if (!formData.value.planCollectionList || formData.value.planCollectionList.length == 0) {
						formData.value.planCollectionList = setCollList()
					}
				})
			}
		},
		{ deep: true, immediate: true }
	)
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
	:deep(.isBefore) {
		.el-input.is-disabled .el-input__inner {
			-webkit-text-fill-color: rgb(11, 188, 82) !important;
		}
	}
	.tableArea {
		font-size: 14px;
	}
</style>
