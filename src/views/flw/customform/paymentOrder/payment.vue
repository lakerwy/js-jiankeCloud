<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>项目款拨付(施工)</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">发起人: {{ formData.applyUser || '--' }}</div>
						<div class="top-area">发起日期: {{ formData.applyTime || '--' }}</div>
						<div class="top-area">SN:{{ formData.sn || '--' }}</div>
					</div>
				</div>
			</div>
			<div class="pra-line"></div>
			<h4>合同信息 Project Information</h4>
			<el-form ref="formRef" :model="formData" :disabled="isDisabled">
				<!-- rowspan="1" colspan="1" -->
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item">总合同编号</div>
								</td>
								<td colspan="1">
									<el-select
										value-key="id"
										placeholder=""
										remote
										size="large"
										clearable
										filterable
										:filter-method="fetchHeTong"
										v-model="formData.contractNo"
										style="width: 100%"
										@change="setItems"
									>
										<el-option
											v-for="(item, index) in htOptions"
											:key="index"
											:label="item.contractNo"
											:value="item"
										></el-option>
									</el-select>
								</td>
								<td class="table-cell">
									<div class="static-content-item">项目名称</div>
								</td>
								<td colspan="6">
									<el-input disabled size="large" v-model="formData.projectName"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">合同总额</div>
								</td>
								<td colspan="1">
									<el-input disabled size="large" v-model="formData.contractAmount"
										><template #append> 元 </template>
									</el-input>
								</td>

								<td class="table-cell">
									<div class="static-content-item">款项性质</div>
								</td>
								<td colspan="3">
									<el-radio-group v-model="formData.counterparty" size="small">
										<el-radio label="预付款"> </el-radio>
										<el-radio label="进度款"> </el-radio>
										<el-radio label="尾款"> </el-radio>
									</el-radio-group>
								</td>
								<td class="table-cell">
									<div class="static-content-item">项目负责人</div>
								</td>
								<td colspan="2">
									<el-input size="large" v-model="formData.leader"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">客户名称</div>
								</td>
								<td colspan="1">
									<el-input size="large" v-model="formData.leader"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">客户编号</div>
								</td>
								<td colspan="1">
									<el-input size="large" v-model="formData.leader"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">开工日期</div>
								</td>
								<td colspan="1">
									<el-input size="large" v-model="formData.leader"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">完工日期</div>
								</td>
								<td colspan="1">
									<el-input size="large" v-model="formData.leader"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">付款期数</div>
								</td>
								<td colspan="1">
									<el-input size="large" v-model="formData.childNo"> <template #append> 期 </template> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">前期已收款</div>
								</td>
								<td colspan="1">
									<el-input size="large" v-model="formData.received"><template #append> 元 </template> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">前期拨付款</div>
								</td>
								<td colspan="">
									<el-input size="large" v-model="formData.disbursement"><template #append> 元 </template></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">前期税差扣款</div>
								</td>
								<td colspan="1">
									<el-input size="large" v-model="formData.tax"><template #append> 元 </template></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">前期管理费</div>
								</td>
								<td colspan="1">
									<el-input size="large" v-model="formData.managementFees"> <template #append> 元 </template></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">前期挂账金额</div>
								</td>
								<td colspan="5">
									<el-input size="large" disabled v-model="formData.pendingAmount"
										><template #append> 元 </template></el-input
									>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">附件</div>
								</td>
								<td colspan="7">
									<XnNewUpload  v-model="formData.attachments" :disabled="isDisabled"></XnNewUpload >
								</td>
							</tr>
						</tbody>
					</table>
				</div>

				<!-- <div class="table-container">
					<table class="table-layout">
						<tbody>

						</tbody>
					</table>
				</div> -->

				<h4>收款信息 Payment Information</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell" style="height: 41px">
									<div class="static-content-item">本次收款日期</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次收款金额</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">累计收款金额</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">累计收款比例</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次管理费</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">累计管理费</div>
								</td>
							</tr>
							<tr>
								<td>
									<el-date-picker
										type="date"
										v-model="formData.receiptDate"
										placeholder="选择日期"
										size="large"
										class="time-picker"
										style="width: 100%"
										value-format="YYYY-MM-DD"
									></el-date-picker>
								</td>
								<td>
									<el-input size="large" v-model="formData.collectedAmount"><template #append> 元 </template></el-input>
								</td>
								<td>
									<el-input size="large" v-model="formData.totalAmount"><template #append> 元 </template></el-input>
								</td>
								<td>
									<el-input size="large" v-model="formData.totalRate"><template #append> % </template></el-input>
								</td>
								<td>
									<el-input size="large" v-model="formData.timeManagementFee"
										><template #append> 元 </template></el-input
									>
								</td>
								<td>
									<el-input size="large" v-model="formData.totalManagementFee"
										><template #append> 元 </template></el-input
									>
								</td>
							</tr>
							<tr>
								<td class="table-cell" style="height: 41px">
									<div class="static-content-item">本次税差扣款</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">累计税款扣款</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次可拨付额</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次拨付金额</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">累计拨付金额</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次挂账金额</div>
								</td>
							</tr>
							<tr>
								<td>
									<el-input size="large" v-model="formData.timeTax"><template #append> 元 </template></el-input>
								</td>
								<td>
									<el-input size="large" v-model="formData.totalTax"><template #append> 元 </template></el-input>
								</td>
								<td>
									<el-input disabled size="large" v-model="formData.availableAmount"
										><template #append> 元 </template></el-input
									>
								</td>
								<td>
									<el-input size="large" v-model="formData.timeAmount"><template #append> 元 </template></el-input>
								</td>
								<td>
									<el-input size="large" v-model="formData.totalPayAmount"><template #append> 元 </template></el-input>
								</td>
								<td>
									<el-input size="large" disabled v-model="formData.currentAmount"
										><template #append> 元 </template></el-input
									>
								</td>
							</tr>
						</tbody>
					</table>
				</div>

				<div flex="main:justify">
					<h4>本次拨付明细 Allocation Details</h4>
					<p>
						<el-button type="primary" size="default" @click="addPayment"> 添加 </el-button>
					</p>
				</div>
				<div class="table-container">
					<table
						class="table-layout"
						v-for="(item, index) in formData.paymentsList"
						:key="index"
						style="position: relative; margin-bottom: 5px"
					>
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">分包合同编号</div>
								</td>
								<td colspan="2">
									<!-- <el-input size="large" type="text" clearable v-model="item.type"></el-input> -->
									<el-select
										value-key="id"
										v-model="item.type"
										placeholder=""
										@change="
											(val) => {
												setSubInfo(val, index)
											}
										"
									>
										<el-option
											v-for="item in subOptions"
											:key="item.value"
											:label="item.contractNo"
											:value="item"
										></el-option>
									</el-select>
								</td>
								<td class="table-cell">
									<div class="static-content-item">分包合同名称</div>
								</td>
								<td colspan="4">
									<el-input disabled size="large" type="text" clearable v-model="item.projectName"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">分包金额</div>
								</td>
								<td colspan="2">
									<el-input disabled size="large" type="text" clearable v-model="item.contractAmount"
										><template #append> 元 </template></el-input
									>
								</td>
								<td class="table-cell">
									<div class="static-content-item">收款单位</div>
								</td>
								<td colspan="4">
									<el-input disabled size="large" type="text" clearable v-model="item.counterparty"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">开户银行</div>
								</td>
								<td colspan="7">
									<el-input size="large" type="text" clearable v-model="item.bankName"></el-input>
								</td>
								<div class="delIcon" v-if="!isDisabled">
									<delete-outlined @click="delPayment(index)" />
								</div>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">账号</div>
								</td>
								<td colspan="7">
									<el-input size="large" type="text" clearable v-model="item.bankNumber"></el-input>
								</td>
								<!-- <td class="table-cell">
									<div class="static-content-item">收款单位</div>
								</td>
								<td colspan="3">
									<el-input size="large" clearable v-model="item.receivingUnits"></el-input>
								</td> -->
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">发票金额(累计)</div>
								</td>
								<td colspan="">
									<el-input size="large" clearable v-model="item.invoiceAmount"
										><template #append> 元 </template></el-input
									>
								</td>
								<td class="table-cell">
									<div class="static-content-item">已付金额</div>
								</td>
								<td colspan="">
									<el-input size="large" clearable v-model="item.paidAmount"
										><template #append> 元 </template></el-input
									>
								</td>
								<td class="table-cell">
									<div class="static-content-item">已开票未付金额</div>
								</td>
								<td colspan="">
									<el-input size="large" type="text" clearable v-model="item.unPaidAmount"
										><template #append> 元 </template></el-input
									>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">本次拨付金额</div>
								</td>
								<td colspan="7">
									<el-input size="large" clearable v-model="item.timeAmount"
										><template #append> 元 </template></el-input
									>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>小计 Allocation Details</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell" style="height: 41px">
									<div class="static-content-item">合同总金额</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">发票总金额</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">已付总金额</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">已开票未付总额</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次拨付总金额</div>
								</td>
							</tr>
							<tr>
								<td>
									<el-input disabled size="large" v-model="formData.totalContractAmount"
										><template #append> 元 </template></el-input
									>
								</td>
								<td>
									<el-input disabled size="large" v-model="formData.totalinvoiceAmount"
										><template #append> 元 </template></el-input
									>
								</td>
								<td>
									<el-input disabled size="large" v-model="formData.totalAmountPaid"
										><template #append> 元 </template></el-input
									>
								</td>
								<td>
									<el-input disabled size="large" v-model="formData.totalUnpaidAmount"
										><template #append> 元 </template></el-input
									>
								</td>
								<td>
									<el-input disabled size="large" v-model="formData.totalTimeAmount"
										><template #append> 元 </template></el-input
									>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup name="levelStartTaskForm">
	import tool from '@/utils/tool'
	import argmentArchive from '@/api/biz/argmentArchive'
	import { ElMessage } from 'element-plus'
	import subcontractApi from '@/api/crm/subcontractApi'

	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({
		paymentsList: [
			{
				bankName: '',
				bankNumber: '',
				receivingUnits: '',
				mailingAddress: '',
				type: '',
				contractAmount: '',
				invoiceAmount: '',
				paidAmount: '',
				unPaidAmount: '',
				timeAmount: ''
			}
		]
	})
	const htOptions = ref([])
	async function fetchHeTong(keyWord) {
		const ret = await argmentArchive.pageHtFiling({
			searchKey: keyWord,
			size: 10,
			current: 0
		})
		htOptions.value = ret.records
	}
	const subOptions = ref()
	function setItems(item) {
		nextTick(async () => {
			formData.value.contractNo = item.contractNo
			formData.value.projectName = item.projectName
			formData.value.contractAmount = item.contractAmount
			const ret = await subcontractApi.page({
				mainContractNo: item.contractNo
			})
			if (ret.code == 200) {
				subOptions.value = ret.data.records
			}
		})
	}
	function setSubInfo(item, index) {
		nextTick(() => {
			formData.value.paymentsList[index].type = item.contractNo
			formData.value.paymentsList[index].projectName = item.projectName
			formData.value.paymentsList[index].contractAmount = item.contractAmount
			formData.value.paymentsList[index].counterparty = item.counterparty
		})
	}
	// ------------------------------------------------------业务固定模板结束-------------------------------------------------------
	// ------------------------------------------------------流程固定模板开始-------------------------------------------------------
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
	function addPayment() {
		nextTick(() => {
			formData.value.paymentsList.push({
				bankName: '',
				bankNumber: '',
				receivingUnits: '',
				mailingAddress: '',
				type: '',
				contractAmount: '',
				invoiceAmount: '',
				paidAmount: '',
				unPaidAmount: '',
				timeAmount: ''
			})
		})
	}
	function delPayment(index) {
		if (formData.value.paymentsList.length == 1) {
			return ElMessage.warning('至少保留一条')
		}
		formData.value.paymentsList.splice(index, 1)
	}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	function setAttach(val, refName) {
		formData.value[`${refName}`] = val
	}
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = newVal
				})
			}
		},
		{ deep: true, immediate: true }
	)
	watch(
		() => [formData.value.received, formData.value.disbursement, formData.value.tax, formData.value.managementFees],
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					const { received, disbursement, tax, managementFees } = formData.value
					if (received && disbursement && tax && managementFees) {
						formData.value.pendingAmount =
							Number(received) - Number(disbursement) - Number(tax) - Number(managementFees)
					}
				})
			}
		}
	)
	watch(
		() => [
			formData.value.pendingAmount,
			formData.value.collectedAmount,
			formData.value.timeManagementFee,
			formData.value.timeTax
		],
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					const { pendingAmount, collectedAmount, timeManagementFee, timeTax } = formData.value
					if (pendingAmount && collectedAmount && timeManagementFee && timeTax) {
						formData.value.availableAmount =
							Number(pendingAmount) + Number(collectedAmount) - Number(timeManagementFee) - Number(timeTax)
					}
				})
			}
		},
		{ deep: true }
	)
	watch(
		() => [formData.value.timeAmount, formData.value.availableAmount],
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					const { timeAmount, availableAmount } = formData.value
					if (timeAmount && availableAmount) {
						formData.value.currentAmount = Number(availableAmount) - Number(timeAmount)
					}
				})
			}
		}
	)
	// 计算小计
	watch(
		() => formData.value.paymentsList,
		(newVal, oldVal) => {
			if (newVal && newVal.length > 0) {
				nextTick(() => {
					const reducer = (prop) => [...newVal].reduce((sum, item) => Number(sum) + Number(item[prop]), 0)
					formData.value.totalContractAmount = reducer('contractAmount')
					formData.value.totalinvoiceAmount = reducer('invoiceAmount')
					formData.value.totalAmountPaid = reducer('paidAmount')
					formData.value.totalUnpaidAmount = reducer('unPaidAmount')
					formData.value.totalTimeAmount = reducer('timeAmount')
				})
			}
		},
		{ deep: true, immediate: true }
	)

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
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			let params = { ...formData.value }
			resolve(params)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}
	onBeforeMount(async () => {
		if (!formData.value.contractNo) {
			fetchHeTong()
		}
		nextTick(() => {
			if (!formData.value.paymentsList || formData.value.paymentsList.length == 0) {
				formData.value.paymentsList = [
					{
						bankName: '',
						bankNumber: '',
						receivingUnits: '',
						mailingAddress: '',
						type: '',
						contractAmount: '',
						invoiceAmount: '',
						paidAmount: '',
						unPaidAmount: '',
						timeAmount: ''
					}
				]
			}
		})
	})

	defineExpose({
		initData,
		isDisabled,
		getData,
		resetForm
	})
	// ------------------------------------------------------流程固定模板结束-------------------------------------------------------
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.delIcon {
		margin: 0 0 0 0.5%;
		position: absolute;
		cursor: pointer;
	}
	.country-group {
		display: grid !important;
	}
	:deep(.el-form-item__error) {
		margin-left: 8px;
	}
	.top-area {
		margin-right: 100px;
		margin-top: 20px;
	}
	:deep().ant-input-number-group-addon {
		color: #909399;
		border: 0;
		padding: 0 6px;
		background-color: unset;
	}
</style>
