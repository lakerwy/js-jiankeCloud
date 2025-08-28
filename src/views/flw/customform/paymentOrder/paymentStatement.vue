<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>项目款内部结算单（工程）</h2>

				<div>
					<div flex="main:justify">
						<div class="top-area">
							<el-checkbox v-model="formData.type" size="large" :disabled="isDisabled"> 施工项目</el-checkbox>
						</div>

						<div class="top-area" flex="cross:center">结算单编号：{{ formData.settleNo || '--' }}</div>
					</div>
				</div>
			</div>

			<div class="pra-line"></div>
			<payment @onBack="back" @dataBack="dataBack" :value="formData" :disabled="isDisabled" :extraName="'zb'">
			</payment>
			<!-- <subpayment :option="subOptions" @dataBack="dataBackSub" :value="formData"></subpayment> -->
			<el-form ref="formRef" :model="formData" :disabled="isDisabled">
				<h4>合作协议基本信息 Basic information of the cooperation agreement</h4>

				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<!-- <tr>
								<td class="table-cell" style="height: 40px">
									<div class="static-content-item">结算单编号</div>
								</td>
								<td colspan="7">
									<el-input v-model="formData.settleNo"></el-input>
								</td>
							</tr> -->
							<tr>
								<td class="table-cell" style="height: 40px">
									<div class="static-content-item">合作协议合同编号</div>
								</td>

								<td colspan="2">
									<el-autocomplete
										value-key="id"
										v-model="formData.xyContractNo"
										:fetch-suggestions="querySearch"
										@select="cooperationOptionsChange"
										clearable
									>
										<template #default="{ item }">
											<div class="value">{{ item.contractNo }}</div>
										</template>
									</el-autocomplete>

									<!--
									<el-select value-key="id" placeholder="" remote size="large" clearable filterable
										:remote-method="getCooperationOptions" v-model="formData.xyContractNo"
										style="width: 100%" @change="cooperationOptionsChange">
										<el-option v-for="(item, index) in cooperationOptions" :key="index"
											:label="item.contractNo" :value="item"></el-option>
									</el-select> -->
								</td>
								<td class="table-cell" colspan="1" style="height: 40px">
									<div class="static-content-item">合同名称</div>
								</td>
								<td colspan="2">
									<el-input v-model="formData.xyContractName"></el-input>
								</td>

								<td class="table-cell" colspan="1" style="height: 40px">
									<div class="static-content-item">合作期限</div>
								</td>

								<td colspan="2">
									<el-input v-model="formData.xyTermLimit"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell" style="height: 40px">
									<div class="static-content-item">当期约定的回款额</div>
								</td>
								<td colspan="2">
									<a-input-number
										v-model:value="formData.xyCurrentAppointAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:disabled="isDisabled"
										:controls="false"
										size="large"
									/>
								</td>

								<td class="table-cell" style="height: 40px">
									<div class="static-content-item">当期约定的保底额</div>
								</td>

								<td colspan="2">
									<a-input-number
										v-model:value="formData.xyCurrentAppointLowAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:disabled="isDisabled"
										:controls="false"
										size="large"
									/>
								</td>
								<td class="table-cell" colspan="1" style="height: 40px">
									<div class="static-content-item">管理费费率</div>
								</td>
								<td>
									<a-input-number
										v-model:value="formData.xyMangeRate"
										:disabled="isDisabled"
										:bordered="false"
										addon-after="%"
										:controls="false"
										size="large"
									/>
								</td>
							</tr>
						</tbody>
					</table>
				</div>

				<div flex="main:justify">
					<h4>开票信息 billing information</h4>
					<el-button type="primary" @click="addPay('settleInvoiceList')">添加</el-button>
				</div>
				<div class="table-container">
					<table class="table-layout" style="position: relative; margin-bottom: 5px">
						<tbody>
							<tr>
								<td class="table-cell" style="height: 45px; width: 60px">发票号码</td>
								<td class="table-cell">客户名称</td>
								<td class="table-cell">内容</td>
								<td class="table-cell" style="width: 90px">普票<br />/专票</td>
								<td class="table-cell" style="width: 100px">开票日期</td>
								<td class="table-cell" style="width: 60px">份数</td>
								<td class="table-cell" style="width: 60px">税率</td>
								<td class="table-cell">税额</td>
								<td class="table-cell">开票金额<br />（含税）</td>
								<td class="table-cell" style="width: 150px">备注</td>
							</tr>
							<template v-for="(item, index) in formData.settleInvoiceList">
								<tr :class="item.isBefore ? 'isBefore' : ''">
									<td>
										<el-input placeholder="" v-model="item.fpNo" :disabled="isDisabled || item.isBefore"></el-input>
									</td>
									<td>
										<el-input placeholder="" v-model="item.unitName" :disabled="isDisabled || item.isBefore"></el-input>
									</td>
									<td style="height: 40px">
										<el-input
											placeholder=""
											v-model="item.content"
											:disabled="isDisabled || item.isBefore"
											type="textarea"
										></el-input>
									</td>
									<td>
										<el-select v-model="item.type" :disabled="isDisabled || item.isBefore">
											<el-option label="普票" value="普票" />
											<el-option label="专票" value="专票" />
										</el-select>
									</td>
									<td>
										<el-date-picker
											:disabled="isDisabled || item.isBefore"
											format="YYYY-MM-DD"
											value-format="YYYY-MM-DD"
											v-model="item.kpDate"
											type="date"
											size="small"
											placeholder="请选择日期"
										/>
									</td>
									<td class="billing">
										<el-input :disabled="isDisabled || item.isBefore" placeholder="" v-model="item.page"></el-input>
									</td>
									<td class="billing">
										<el-input :disabled="isDisabled || item.isBefore" placeholder="" v-model="item.rate">
											<template #suffix> % </template>
										</el-input>
									</td>
									<td class="billing">
										<a-input-number
											v-model:value="item.seAmount"
											:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
											:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
											:bordered="false"
											addon-after="元"
											:controls="false"
											size="large"
											:disabled="isDisabled || item.isBefore"
										/>
									</td>
									<td class="billing">
										<a-input-number
											v-model:value="item.kpAmount"
											:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
											:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
											:bordered="false"
											addon-after="元"
											:controls="false"
											size="large"
											:disabled="isDisabled || item.isBefore"
										/>
									</td>
									<td>
										<el-input
											:disabled="isDisabled || item.isBefore"
											placeholder=""
											v-model="item.memo"
											type="textarea"
										></el-input>
									</td>
									<div class="delIcon" v-if="!isDisabled && !item.isBefore">
										<delete-outlined @click="delPayment(index, 'settleInvoiceList')" />
									</div>
								</tr>
							</template>
							<tr>
								<td class="table-cell" style="width: 80px; height: 45px">
									<div class="static-content-item">小计</div>
								</td>
								<td colspan="4"></td>
								<td>{{ totalPage || 0 }}</td>
								<td></td>
								<td>{{ totalSeAmount || 0 }}元</td>
								<td>{{ totalKpAmount || 0 }}元</td>
								<td></td>
							</tr>
							<tr>
								<td class="table-cell" colspan="2">
									<div class="static-content-item">累计<br />回款金额</div>
								</td>
								<td colspan="3">
									<a-input-number
										v-model:value="formData.kpLjhkAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isDisabled"
									/>
								</td>
								<td class="table-cell" colspan="2">
									<div class="static-content-item">本次申请<br />内部结算金额</div>
								</td>
								<td colspan="3">
									<a-input-number
										v-model:value="formData.kpLjjsAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isDisabled"
									/>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<!-- <h4>累计开票(含本次) Cumulative invoicing (including this one)</h4>
				<div class="table-container">
					<table class="table-layout" style="margin-bottom: 5px">
						<tbody>
							<tr>

								<td class="table-cell">内容</td>
								<td class="table-cell">普票/专票</td>
								<td class="table-cell">开票日期</td>
								<td class="table-cell">份数</td>
								<td class="table-cell">税率</td>
								<td class="table-cell">税额</td>
								<td class="table-cell">开票金额<br />（含税）</td>
								<td class="table-cell" style="width: 199px">备注</td>
							</tr>
							<tr>
								<td>
									<el-input placeholder="" v-model="formData.content"></el-input>
								</td>
								<td>
									<el-select v-model="formData.type">
										<el-option label="普票" value="普票" />
										<el-option label="专票" value="专票" />
									</el-select>
								</td>
								<td>
									<el-date-picker
										format="YYYY-MM-DD"
										value-format="YYYY-MM-DD"
										v-model="formData.kpDate"
										type="date"
										size="small"
										placeholder="请选择日期"
									/>
								</td>
								<td>
									<el-input placeholder="" v-model="formData.page"></el-input>
								</td>
								<td>
									<el-input placeholder="" v-model="formData.rate"></el-input>
								</td>
								<td>
									<el-input placeholder="" v-model="formData.seAmount"></el-input>
								</td>
								<td>
									<el-input placeholder="" v-model="formData.kpAmount"></el-input>
								</td>

								<td>
									<el-input placeholder="" v-model="formData.memo"></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div> -->
			</el-form>
			<el-form ref="formRef" :model="formData" :disabled="isApproval">
				<div flex="main:justify">
					<h4>部门意见 Departmental opinion</h4>
				</div>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<!-- <td colspan="9" style="text-align: left">
									<el-input v-model="textarea1" input-style="width:30%">
										<template #prefix>合作方/分公司累计已签订合同</template>
										<template #suffix>份</template>
									</el-input>
									<el-input v-model="textarea1" input-style="width:30%">
										<template #prefix>合作方/分公司累计已归档合同</template>
										<template #suffix>份</template>
									</el-input>
									<el-input v-model="textarea1" input-style="width:15%" placeholder="">
										<template #prefix>合同归档率</template>
										<template #suffix>%</template>
									</el-input>
								</td> -->
							</tr>
							<tr>
								<!-- <td colspan="9">
									<el-input v-model="textarea1">
										<template #prefix>该合作人/分公司合作以来已签订合同中，未归档时间超过3个月</template>
										<template #suffix>份</template>
									</el-input>
								</td> -->
							</tr>
							<tr>
								<!-- <td colspan="9">
									<el-input placeholder="" v-model="value">
										<template #prefix> 签名：</template>
									</el-input>
								</td> -->
							</tr>
							<tr>
								<td
									class="table-cell"
									rowspan="5"
									style="writing-mode: vertical-rl; letter-spacing: 5px; width: 60px !important"
								>
									<div class="static-content-item">总师办</div>
								</td>
								<td colspan="9">
									<el-input v-model="formData.zsbCondition" :rows="3">
										<template #prefix> 注明受理或者出图情况：</template>
									</el-input>
								</td>
							</tr>
							<tr>
								<td colspan="9">
									<div style="float: left; color: #a8abb2; margin: 10px 0 0 10px">意见：</div>
									<el-input v-model="formData.zsbIdea" :rows="3" type="textarea"> </el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">是否有签字费</div>
								</td>
								<td colspan="2">
									<el-input v-model="formData.zsbIsSign" :rows="3"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">签字费总金额</div>
								</td>
								<td colspan="2">
									<a-input-number
										v-model:value="formData.zsbSignAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
									<!-- <el-input v-model="formData.zsbSignAmount"></el-input> -->
								</td>
								<td class="table-cell" style="height: 50px">
									<div class="static-content-item">本次收取<br />签字费金额</div>
								</td>
								<td>
									<a-input-number
										v-model:value="formData.zsbCurrentSignAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
										:disabled="isApproval"
									/>
								</td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">附件上传<br />(签字费盖章收款单)</div>
								</td>
								<td colspan="2">
									<XnNewUpload v-model="formData.zsbAttach" :disabled="isApproval"></XnNewUpload>
								</td>
								<td class="table-cell" rowspan="2">
									<div class="static-content-item">质量情况或签字<br />费用说明</div>
								</td>
								<td colspan="7">
									<el-input v-model="formData.zsbSignCondition" type="textarea" :rows="2"></el-input>
								</td>
							</tr>
							<tr>
								<!-- 本次收取签字费金额 -->
							</tr>

							<tr>
								<td
									class="table-cell"
									rowspan="5"
									style="writing-mode: vertical-rl; letter-spacing: 5px; width: 60px !important"
								>
									<div class="static-content-item">财务部</div>
								</td>
								<td class="table-cell" style="height: 50px">
									<div class="static-content-item">本次异地预缴税款</div>
								</td>
								<td>
									<a-input-number
										v-model:value="formData.cwbYdThisAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:bordered="false"
										addon-after="元"
										:controls="false"
										:disabled="isApproval"
										size="large"
									/>
									<!-- <el-input placeholder="" v-model.number="formData.cwbYdThisAmount">
										<template #append> 元 </template>
									</el-input> -->
								</td>
								<td class="table-cell">
									<div class="static-content-item">累计异地预缴税款</div>
								</td>
								<td colspan="2">
									{{ cwbYdLjAmount || 0 }}元
									<!-- <el-input disabled placeholder="" v-model="formData.cwbYdLjAmount">
										<template #append> 元 </template>
									</el-input> -->
								</td>
								<td class="table-cell">
									<div class="static-content-item">本次应收税差</div>
								</td>
								<td colspan="2">
									<a-input-number
										v-model:value="formData.cwbScThisAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:disabled="isApproval"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
									/>

									<!-- <el-input placeholder="" v-model="formData.cwbScThisAmount">
										<template #append> 元 </template>
									</el-input> -->
								</td>
							</tr>

							<tr>
								<td class="table-cell" style="height: 50px">
									<div class="static-content-item">本次实际收取税差</div>
								</td>
								<td>
									<a-input-number
										v-model:value="formData.cwbSsThisAmount"
										:formatter="(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:disabled="isApproval"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
									/>

									<!-- <el-input placeholder="" v-model="formData.cwbSsThisAmount">
										<template #append> 元 </template>
									</el-input> -->
								</td>
								<td class="table-cell">
									<div class="static-content-item">累计实际收取税差</div>
								</td>
								<td colspan="2">
									{{ cwbSsLjAmount || 0 }}元
									<!--
									<el-input disabled placeholder="" v-model="formData.cwbSsLjAmount">
										<template #append> 元 </template>
									</el-input> -->
								</td>
								<td class="table-cell">
									<div class="static-content-item">累计应收税差</div>
								</td>
								<td colspan="2">
									{{ cwbScLjAmount || 0 }}元

									<!-- <el-input disabled placeholder="" v-model="formData.cwbScLjAmount">
										<template #append> 元 </template>
									</el-input> -->
								</td>
							</tr>

							<tr>
								<td class="table-cell" style="height: 50px">
									<div class="static-content-item">税差计算方式</div>
								</td>
								<td colspan="7">
									<el-input placeholder="" v-model="formData.cwbScType"></el-input>
								</td>
							</tr>

							<tr>
								<td colspan="8" rowspan="4">
									<div style="float: left; color: #a8abb2; margin: 10px 0 0 10px">情况说明：</div>
									<el-input v-model="formData.cwbCondition" type="textarea" :rows="6"> </el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup>
	import subpayment from '@/views/flw/customform/paymentOrder/subcontract.vue'
	import argmentArchive from '@/api/biz/argmentArchive'
	import subcontractApi from '@/api/crm/subcontractApi'
	import payment from '@/views/flw/customform/paymentOrder/contract.vue'
	import tool from '@/utils/tool'
	import { ElMessage } from 'element-plus'
	import SnowflakeId from 'snowflake-id'
	import { processCopy } from '@/utils/index'

	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})

	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	const subOptions = ref()

	const text = ref()
	const formData = ref({
		type: false,
		settleInvoiceList: []
	})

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

	//分割千分位
	function thousandBitSeparator(num) {
		return `${num}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	}

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)

	function setAttach(val, refName) {
		formData.value[`${refName}`] = val
	}
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = newVal
					formData.value.type = formData.value.type ?? false
				})
			}
		},
		{ deep: true, immediate: true }
	)

	function addPay(type) {
		formData.value[type].push({
			id: snowflake.generate(),
			content: '',
			page: 0,
			seAmount: 0,
			kpAmount: 0
		})
	}
	function delPayment(index, type) {
		if (formData.value[type].length == 1) {
			return ElMessage.warning('至少保留一条')
		}
		formData.value[type].splice(index, 1)
	}
	//组件传参
	function back(val) {
		subOptions.value = val
		accumulative()
	}
	function dataBack(val) {
		formData.value = Object.assign(formData.value, val)
		formData.value.zbContractNo = val.contractNo
		formData.value.zbContractName = val.contractName
		formData.value.zbContractAmount = val.contractAmount
		formData.value.zbSealDate = val.sealDate
		formData.value.zbFilingDate = val.filingDate
		formData.value.zbStartDate = val.startDate
		formData.value.zbEndDate = val.endDate
		formData.value.zbCtmCode = val.ctmCode
		formData.value.zbCtmName = val.ctmName
		formData.value.zbPrjAddress = val.prjAddress
		formData.value.zbCompleteAmount = val.completeAmount
		formData.value.zbCompleteMemo = val.completeMemo
		formData.value.zbCompleteAttach = val.completeAttach
	}

	//合作协议合同编号
	import cooperationApi from '@/api/crm/cooperationApi'
	const cooperationOptions = ref([])
	//自动补全合作协议
	async function querySearch(queryString, cb) {
		let res = await cooperationApi.page({
			searchKey: queryString || '',
			size: 10,
			current: 1
		})
		cooperationOptions.value = res.data.records
		const results = queryString
			? cooperationOptions.value.filter(
					(item) => item.contractNo.toLowerCase().indexOf(queryString.toLowerCase()) >= -1
			  )
			: cooperationOptions.value
		// call callback function to return suggestions
		console.log(results)

		cb(results)
	}
	// function cooperationOptionsChange(i) {

	// 	formData.value.xyContractNo = i.contractNo
	// 	formData.value.xyContractName = i.protocolName
	// }

	const cooperationOptionsChange = (item) => {
		formData.value.xyContractNo = item.contractNo
		formData.value.xyContractName = item.protocolName
	}

	//计算属性
	const totalPage = computed(() => {
		let total = 0
		formData.value.settleInvoiceList.map((v) => {
			total += Number(v.page)
		})

		return thousandBitSeparator(total.toFixed(2))
	})
	const totalSeAmount = computed(() => {
		let total = 0
		formData.value.settleInvoiceList.map((v) => {
			total += Number(v.seAmount * v.page)
		})
		return thousandBitSeparator(total.toFixed(2))
	})
	const totalKpAmount = computed(() => {
		let total = 0
		formData.value.settleInvoiceList.map((v) => {
			total += Number(v.kpAmount * v.page)
		})
		return thousandBitSeparator(total.toFixed(2))
	})

	//计算累计
	import settleApi from '@/api/prjPayment/settle'
	const accumulativeTotal = ref({
		cwbYdLjAmount: 0, //-累计异地预缴税款
		cwbScLjAmount: 0, //-累计应收税差
		cwbSsLjAmount: 0 //-累计实际收取税差
	})

	async function accumulative() {
		if (isDisabled.value) {
			return
		}
		let invoiceRes = await settleApi.invoiceList({ contractNo: formData.value.zbContractNo })
		if (invoiceRes.data.length != 0) {
			formData.value.settleInvoiceList = invoiceRes.data.map((v) => {
				v.isBefore = true
				return v
			})
		} else {
			formData.value.settleInvoiceList = [
				{
					id: snowflake.generate(),
					content: '',
					page: 0,
					seAmount: 0,
					kpAmount: 0
				}
			]
		}

		let res = await settleApi.settleList({ contractNo: formData.value.zbContractNo })
		let total = {
			cwbYdLjAmount: 0, //-累计异地预缴税款
			cwbScLjAmount: 0, //-累计应收税差
			cwbSsLjAmount: 0 //-累计实际收取税差
		}

		res.data.map((v) => {
			total.cwbYdLjAmount += v.cwbYdThisAmount
			total.cwbScLjAmount += v.cwbScThisAmount
			total.cwbSsLjAmount += v.cwbSsThisAmount
		})
		Object.keys(total).forEach((item) => {
			total[item] = total[item].toFixed(2)
		})
		accumulativeTotal.value = total

		Object.assign(formData.value, total)
	}

	const cwbYdLjAmount = computed(() => {
		let total
		total = (
			Number(formData.value.cwbYdThisAmount ? formData.value.cwbYdThisAmount : 0) +
			Number(formData.value.cwbYdLjAmount ? formData.value.cwbYdLjAmount : 0)
		).toFixed(2)
		console.log(formData.value.cwbYdThisAmount)

		return thousandBitSeparator(total)
	})
	const cwbScLjAmount = computed(() => {
		let total
		total = (
			Number(formData.value.cwbScThisAmount ? formData.value.cwbScThisAmount : 0) +
			Number(formData.value.cwbScLjAmount ? formData.value.cwbScLjAmount : 0)
		).toFixed(2)

		return thousandBitSeparator(total)
	})
	const cwbSsLjAmount = computed(() => {
		let total
		total = (
			Number(formData.value.cwbSsThisAmount ? formData.value.cwbSsThisAmount : 0) +
			Number(formData.value.cwbSsLjAmount ? formData.value.cwbSsLjAmount : 0)
		).toFixed(2)

		return thousandBitSeparator(total)
	})

	watch(
		() => formData.value.settleInvoiceList,
		(newVal, oldVal) => {
			if (newVal) {
				formData.value.settleInvoiceList.map((v) => {
					v.seAmount = (v.rate * v.kpAmount) / 100 ? ((v.rate * v.kpAmount) / (Number(v.rate) + 100)).toFixed(2) : 0
					return v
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
	import paymentApi from '@/api/prjPayment/settle'
	import processApi from '@/api/flw/processApi'

	function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let data = formData.value
			console.log(data)

			data.settleInvoiceList = data.settleInvoiceList.filter((item) => !item.isBefore)
			const ret = isDisabled.value ? await paymentApi.edit(data) : await paymentApi.add(data)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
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
	onBeforeMount(() => {
		nextTick(() => {
			if (!formData.value.settleInvoiceList || formData.value.settleInvoiceList.length == 0) {
				formData.value.settleInvoiceList = [
					{
						id: snowflake.generate(),
						content: '',
						page: 0,
						seAmount: 0,
						kpAmount: 0
					}
				]
			}
		})
	})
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

	:deep().el-textarea.is-disabled .el-textarea__inner {
		background-color: unset !important;
	}

	.delIcon {
		margin: 5px 0 0 10px;
		position: absolute;
		cursor: pointer;
	}

	h4 {
		margin: 2px;
	}

	.table-container {
		margin: 5px 0 !important;
	}

	.billing {
		:deep().el-input__inner {
			text-align: center;
		}
	}

	.isBefore {
		:deep().el-input.is-disabled .el-input__inner {
			-webkit-text-fill-color: rgb(11, 188, 82) !important;
		}
	}

	:deep().ant-input-number-group-wrapper {
		width: 100%;
	}

	:deep().ant-input-number-group-addon {
		color: #909399;
		border: 0;
		background-color: unset;
	}

	:deep().ant-input-number-lg input {
		text-align: center;
		font-size: 14px;
	}

	:deep().ant-input-number-disabled {
		background-color: unset;
		color: #c0c4cc;
	}
	:deep().el-date-editor.el-input,
	.el-date-editor.el-input__wrapper {
		width: 100%;
	}
</style>
