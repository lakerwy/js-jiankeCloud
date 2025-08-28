<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>项目款拨付(分公司)</h2>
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
									<div class="static-content-item">单位名称</div>
								</td>
								<td colspan="2">
									<el-select
										v-if="hasPerm('SHOW-PARTNEROPTIONS')"
										value-key="id"
										placeholder=""
										size="large"
										filterable
										v-model="formData.partnerName"
										@change="getDetail"
									>
										<el-option
											v-for="(item, index) in partnerOptions"
											:key="index"
											:label="item.name"
											:value="item"
										></el-option>
									</el-select>
									<el-input v-else disabled placeholder="" v-model="formData.partnerName" size="large"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">负责人</div>
								</td>
								<td colspan="2">
									<el-input disabled size="large" v-model="formData.contact"></el-input>
								</td>
								<td class="table-cell required">
									<div class="static-content-item">大区经理</div>
								</td>
								<td colspan="2">
									<!-- <el-input disabled size="large" v-model="formData.regionalManager"></el-input> -->
									<el-select
										value-key=""
										placeholder=""
										clearable
										filterable
										size="large"
										v-model="formData.regionalManager"
										style="width: 100%"
									>
										<el-option
											v-for="(item, index) in regionalManagerOptions"
											:key="index"
											:label="item.label"
											:value="item.value"
										></el-option>
									</el-select>
								</td>
							</tr>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item">合同编号</div>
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
									<div class="static-content-item">业主名称</div>
								</td>
								<td colspan="6">
									<el-input disabled size="large" v-model="formData.counterparty"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">是否归档</div>
								</td>
								<td colspan="1">
									<el-input disabled size="large" v-model="formData.isFiling"> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">归档日期</div>
								</td>
								<td colspan="2">
									<el-input disabled size="large" v-model="formData.filingDate"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">盖章日期</div>
								</td>
								<td colspan="2">
									<el-input disabled size="large" v-model="formData.sealDate"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">合同签订份数</div>
								</td>
								<td>
									<el-input disabled size="large" v-model="formData.totalNum"> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">合同归档份数</div>
								</td>
								<td>
									<el-input disabled size="large" v-model="formData.filingNum"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">合同归档率</div>
								</td>
								<td>
									<el-input disabled size="large" v-model="formData.filingRate"> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">未归档>3个月份数</div>
								</td>
								<td>
									<el-input disabled size="large" v-model="formData.threeUnFilingNum"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item">最终结算价</div>
								</td>
								<td colspan="1">
									<el-input size="large" v-model="formData.resultPrice"><template #append> 元 </template> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">结算单</div>
								</td>
								<td colspan="7">
									<XnNewUpload  v-model="formData.attachment"></XnNewUpload >
								</td>
							</tr>
						</tbody>
					</table>
					<div style="margin-top: 5px; color: red">“是否有最终结算价”，如果有的话需请提交结算单作为附件上传</div>
				</div>
				<h4>分包信息 SubProject Information</h4>
				<div class="table-container">
					<subView ref="subViewRef" :isShowSelected="true"></subView>
				</div>
				<h4>费用核算 Cost Accounting</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">累计回款额</div>
								</td>
								<td>
									<el-input size="large" v-model="formData.haveAmount"><template #append> 元 </template></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次回款额</div>
								</td>
								<td>
									<el-input size="large" v-model="formData.repayment"><template #append> 元 </template></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">相关费用</div>
								</td>
								<td colspan="">
									<el-input size="large" v-model="formData.costs"><template #append> 元 </template></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">款项性质</div>
								</td>
								<td colspan="">
									<el-select v-model="formData.costType" placeholder="" size="large">
										<el-option value="进度款"></el-option>
										<el-option value="尾款"></el-option>
										<el-option value="预付款"></el-option>
									</el-select>
								</td>
							</tr>
							<tr></tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">税金</div>
								</td>
								<td colspan="1">
									<el-input v-model="formData.taxes" size="large" allowClear
										><template #append> 元 </template></el-input
									>
									<!-- <el-input   size="large"  v-model="formData.unitName"></el-input> -->
								</td>
								<td class="table-cell">
									<div class="static-content-item">管理费</div>
								</td>
								<td colspan="1">
									<el-input size="large" v-model="formData.managementFees"><template #append> 元 </template></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次划拨金额</div>
								</td>
								<td colspan="4">
									<el-input size="large" v-model="formData.transferAmount"><template #append> 元 </template></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<div flex="main:justify">
					<h4>收款信息 Payment Information</h4>
					<p>
						<el-button type="primary" size="default" @click="addPayment"> 添加 </el-button>
					</p>
				</div>
				<div class="table-container">
					<table
						class="table-layout"
						v-for="(item, index) in formData.partnerPayments"
						:key="index"
						style="position: relative; margin-bottom: 5px"
					>
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">收款类型</div>
								</td>
								<td colspan="3">
									<el-select v-model="item.type" placeholder="" size="large">
										<el-option value="项目款拨付"></el-option>
										<el-option value="往来款"></el-option>
									</el-select>
								</td>
								<td class="table-cell">
									<div class="static-content-item">开户银行</div>
								</td>
								<td colspan="3">
									<el-input size="large" type="text" clearable v-model="item.bankName"></el-input>
								</td>
								<div class="delIcon" :class="isDisabled ? 'disabled' : ''">
									<delete-outlined @click="delPayment(index)" />
								</div>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">账号</div>
								</td>
								<td colspan="3">
									<el-input size="large" type="text" clearable v-model="item.bankNumber"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">收款单位</div>
								</td>
								<td colspan="3">
									<el-input size="large" clearable v-model="item.receivingUnits"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">备注</div>
								</td>
								<td colspan="7">
									<el-input size="large" type="textarea" rows="3" clearable v-model="item.note"></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<div flex="main:justify">
					<h4>管理费缴纳情况 Management Fee Payment</h4>
					<p>
						<el-button type="primary" size="default" @click="addFee"> 添加 </el-button>
					</p>
				</div>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<div
								v-for="(item, index) in formData.partnerFees"
								:key="index"
								style="position: relative; margin-bottom: 5px"
							>
								<tr>
									<td class="table-cell">
										<div class="static-content-item">考核分期区间</div>
									</td>
									<td colspan="2">
										<el-date-picker
											v-model="item.timeRange"
											@change=";(item.startTime = item.timeRange[0]), (item.endTime = item.timeRange[0])"
											type="daterange"
											range-separator="至"
											start-placeholder="开始时间"
											end-placeholder="结束时间"
											format="YYYY-MM-DD "
										></el-date-picker>
									</td>
									<td class="table-cell">
										<div class="static-content-item">管理费率</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="item.reeRate"></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">保底管理费</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="item.lineManageFee"></el-input>
									</td>
									<div class="delIcon" :class="isDisabled ? 'disabled' : ''">
										<delete-outlined @click="delFee(index)" />
									</div>
								</tr>

								<tr>
									<td class="table-cell">
										<div class="static-content-item">已缴纳管理费</div>
									</td>
									<td>
										<el-input type="text" clearable v-model="item.paidManageFee"></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">备注</div>
									</td>
									<td colspan="5">
										<el-input clearable v-model="item.memo"></el-input>
									</td>
								</tr>
							</div>
						</tbody>
					</table>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup name="levelStartTaskForm">
	import Swal from 'sweetalert'
	import partnerApi from '@/api/info/partnerApi'
	import tool from '@/utils/tool'
	import argmentArchive from '@/api/biz/argmentArchive'
	import moment from 'moment'
	import subView from '@/views/agreement/argList/subView.vue'
	import { ElMessageBox, ElMessage } from 'element-plus'
	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	const regionalManagerOptions = tool.dictList('REGIONALLEADER')
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({
		sn: '',
		contractNo: '',
		name: '',
		amount: '',
		projectLeader: '',
		haveAmount: '',
		repayment: '',
		costs: '',
		costType: '',
		taxes: '',
		managementFees: '',
		transferAmount: '',
		selectRow: {},
		attachment: '',
		partnerPayments: [
			{
				bankName: '',
				bankNumber: '',
				receivingUnits: '',
				mailingAddress: '',
				type: '',
				note: '',
				extJson: ''
			}
		],
		partnerFees: [
			{
				timeRange: [],
				startTime: '',
				endTime: '',
				reeRate: '',
				lineManageFee: '',
				paidManageFee: '',
				memo: ''
			}
		]
	})

	// function setAttachment(obj) {
	// 	formData.value.attachment = obj
	// }
	function setAttachments(val, refName) {
		formData.value[`${refName}`] = val
	}
	const htOptions = ref([])
	async function fetchHeTong(keyWord) {
		// if (formData.value.partnerName) {
		const ret = await argmentArchive.pageHtFiling({
			searchKey: keyWord,
			// companyOrDepartment: formData.value.partnerName,
			size: 20,
			current: 0
		})
		htOptions.value = ret.records
	}
	// }
	const subViewRef = ref()
	function setItems(item) {
		nextTick(() => {
			subViewRef.value.getViewTable(item.contractNo)
			const { projectName, contractNo, contractAmount, counterparty, isFiling, totalNum, filingNum, threeUnFilingNum } =
				item
			formData.value = {
				...formData.value,
				contractNo,
				projectName,
				contractAmount,
				counterparty,
				isFiling,
				totalNum,
				filingNum,
				threeUnFilingNum
			}
			formData.value.filingRate = Number(item.filingRate).toFixed(2) * 100 + '%'
			formData.value.filingDate = item.filingDate && moment(item.filingDate).format('YYYY-MM-DD')
			formData.value.sealDate = item.sealDate && moment(item.sealDate).format('YYYY-MM-DD')
		})
	}

	const partnerOptions = ref([])
	async function getLingXingOptions() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			partnerOptions.value = ret.data.records.filter((v) => {
				return v.partnerType == '零星'
			})
		}
	}
	async function getDetail(item) {
		const ret = item?.id
			? await partnerApi.detail({
					id: item.id
				})
			: await partnerApi.detailByOrgId({
					orgId: userInfo.value.orgId
				})
		if (ret.code == 200) {
			if (ret.data) {
				setPartnerItem(ret.data)
			}
		}
	}
	async function setPartnerItem(item) {
		nextTick(() => {
			formData.value.partnerName = item.name
			formData.value.bankName = item.bankName
			formData.value.bankNumber = item.bankNumber
			formData.value.receivingUnits = item.receivingUnits
			formData.value.mailingAddress = item.mailingAddress
			formData.value.contact = item.contact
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
		if (formData.value.partnerPayments.length >= 2) {
			return ElMessage.warning('最多两条收款信息')
		}
		nextTick(() => {
			formData.value.partnerPayments.push({
				bankName: '',
				bankNumber: '',
				receivingUnits: '',
				mailingAddress: '',
				type: '',
				note: '',
				extJson: ''
			})
		})
	}
	function delPayment(index) {
		if (formData.value.partnerPayments.length == 1) {
			return ElMessage.warning('至少保留一条')
		}
		formData.value.partnerPayments.splice(index, 1)
	}
	function delFee(index) {
		if (formData.value.partnerFees.length == 1) {
			return ElMessage.warning('至少保留一条')
		}
		formData.value.partnerFees.splice(index, 1)
	}
	function addFee() {
		nextTick(() => {
			formData.value.partnerFees.push({
				timeRange: [],
				startTime: '',
				endTime: '',
				reeRate: '',
				lineManageFee: '',
				paidManageFee: '',
				memo: ''
			})
		})
	}

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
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
			if (!formData.value.partnerName || !formData.value.regionalManager) {
				Swal({
					icon: 'error',
					text: '请补全*必填',
					button: false,
					timer: 1000
				})
				return
			}
			if (formData.value.isFiling != '是' || !formData.value.filingDate) {
				Swal({
					icon: 'error',
					text: '主合同未归档或无归档日期',
					button: false,
					timer: 1000
				})
				return
			}
			formData.value.selectRow = subViewRef.value.multipleSelection
			let params = { ...formData.value }
			resolve(params)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}
	onBeforeMount(async () => {
		// 有拨付款这个权限才可以有单位名称下拉框选项
		if (hasPerm('SHOW-PARTNEROPTIONS') && isDisabled) {
			await getDetail()
			await getLingXingOptions()
		}

		if (!formData.value.contractNo) {
			fetchHeTong()
		} else {
			// 回显勾选的分包
			nextTick(async () => {
				await subViewRef.value?.getViewTable(formData.value.contractNo)
				if (formData.value.selectRow && formData.value.selectRow.length > 0) {
					formData.value.selectRow.forEach((obj) => {
						subViewRef.value?.subTableList.forEach((row) => {
							if (row.id == obj.id) {
								subViewRef.value.multipleTableRef.toggleRowSelection(row, true)
							}
						})
					})
				}
			})
		}
		nextTick(() => {
			if (!formData.value.partnerPayments || formData.value.partnerPayments.length == 0) {
				formData.value.partnerPayments = [
					{
						bankName: '',
						bankNumber: '',
						receivingUnits: '',
						mailingAddress: '',
						type: '',
						note: '',
						extJson: ''
					}
				]
			}
			if (!formData.value.partnerFees || formData.value.partnerFees.length == 0) {
				formData.value.partnerFees = [
					{
						timeRange: [],
						startTime: '',
						endTime: '',
						reeRate: '',
						lineManageFee: '',
						paidManageFee: '',
						memo: ''
					}
				]
			}
		})
	})

	defineExpose({
		initData,
		getData,
		resetForm
	})
	// ------------------------------------------------------流程固定模板结束-------------------------------------------------------
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.delIcon {
		margin: 3.5% 0 0 0.5%;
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
</style>
