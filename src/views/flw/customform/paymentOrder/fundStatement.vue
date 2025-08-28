<template>
	<JkFormArea type="flow" title="项目款内部结算单（工程）">
		<template #header>
			<div flex="main:justify">
				<div class="top-area">
					<el-checkbox v-model="formData.type" size="large" :disabled="isDisabled"> 施工项目</el-checkbox>
				</div>
				<div class="top-area" flex="cross:center">结算单编号：{{ formData.settleNo || '--' }}</div>
			</div>
		</template>
		<!-- 合同信息 -->
		<ContractCom v-model="formData" :disabled="isDisabled" @onBack="getAccumuInfo"></ContractCom>
		<el-form :disabled="isDisabled">
			<!-- 合作协议 -->
			<h4>合作协议基本信息 Basic information of the cooperation agreement</h4>
			<jk-form>
				<tr>
					<jk-form-item label="合作协议合同编号">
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
					</jk-form-item>
					<jk-form-item label="合作期限">
						<el-input v-model="formData.xyTermLimit"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="合同名称">
						<el-input v-model="formData.xyContractName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="当期约定的回款额">
						<jk-inputmoney v-model="formData.xyCurrentAppointAmount" />
					</jk-form-item>

					<jk-form-item label="当期约定的保底额">
						<jk-inputmoney v-model="formData.xyCurrentAppointLowAmount" />
					</jk-form-item>

					<jk-form-item label="管理费费率">
						<a-input-number
							v-model:value="formData.xyMangeRate"
							:disabled="isDisabled"
							:bordered="false"
							addon-after="%"
							:controls="false"
							size="large"
						/>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>开票信息 billing information</h4>
			<JkDynamicTable
				class="tableArea"
				:isSerial="false"
				v-model="formData.settleInvoiceList"
				:row-class-name="getRowClassName"
				show-summary
			>
				<el-table-column label="发票号码" prop="fpNo">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.fpNo" :disabled="isDisabled || scope.row.isBefore"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="客户名称" prop="unitName">
					<template #default="scope">
						<el-input
							placeholder=""
							v-model="scope.row.unitName"
							:disabled="isDisabled || scope.row.isBefore"
						></el-input>
					</template>
				</el-table-column>
				<el-table-column label="内容" prop="content">
					<template #default="scope">
						<el-input v-model="scope.row.content" :disabled="isDisabled || scope.row.isBefore"></el-input>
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
				<el-table-column label="开票日期" prop="kpDate" width="130">
					<template #default="scope">
						<el-date-picker
							:disabled="isDisabled || scope.row.isBefore"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD"
							v-model="scope.row.kpDate"
							type="date"
							size="default"
							placeholder="选择日期"
							style="width: 100%"
						/>
					</template>
				</el-table-column>
				<el-table-column label="份数" prop="page" width="50">
					<template #default="scope">
						<el-input-number
							:controls="false"
							v-model="scope.row.page"
							:disabled="isDisabled || scope.row.isBefore"
						></el-input-number>
					</template>
				</el-table-column>
				<el-table-column label="税率" prop="rate">
					<template #default="scope">
						<a-input-number
							v-model:value="scope.row.rate"
							:bordered="false"
							:controls="false"
							addon-after=" %"
							:disabled="isDisabled || scope.row.isBefore"
						/>
					</template>
				</el-table-column>
				<el-table-column label="税额(元)" prop="seAmount">
					<template #default="scope">
						<a-input-number
							v-model:value="scope.row.seAmount"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							:bordered="false"
							addon-after="元"
							:controls="false"
							disabled
						/>
					</template>
				</el-table-column>
				<el-table-column label="开票金额(元)" prop="kpAmount">
					<template #default="scope">
						<a-input-number
							v-model:value="scope.row.kpAmount"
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
				<el-table-column label="备注" prop="memo">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.memo" :disabled="isDisabled || scope.row.isBefore"></el-input>
					</template>
				</el-table-column>
			</JkDynamicTable>
			<JkForm class="statis">
				<tr>
					<td class="table-cell">
						<div class="static-content-item">累计回款金额</div>
					</td>
					<td>
						<a-input-number
							v-model:value="formData.kpLjhkAmount"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							:bordered="false"
							addon-after="元"
							:controls="false"
							size="large"
							:disabled="isDisabled"
						/>
					</td>
					<td class="table-cell">
						<div class="static-content-item">本次申请内部结算金额</div>
					</td>
					<td>
						<a-input-number
							v-model:value="formData.kpLjjsAmount"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							:bordered="false"
							addon-after="元"
							:controls="false"
							size="large"
							:disabled="isDisabled"
						/>
					</td>
				</tr>
			</JkForm>
		</el-form>
		<el-form :disabled="isApproval || !isQuality">
			<h4>部门意见 Departmental opinion</h4>
			<h4>技术质量中心</h4>
			<jk-form>
				<tr>
					<jk-form-item label="受理情况">
						<el-input placeholder="受理或者出图情况" v-model="formData.zsbCondition" size="large"> </el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="是否有签字费">
						<el-input v-model="formData.zsbIsSign"></el-input>
					</jk-form-item>
					<jk-form-item label="签字费总金额">
						<jk-inputmoney v-model="formData.zsbSignAmount" />
					</jk-form-item>
					<jk-form-item label="本次收取签字费金额">
						<jk-inputmoney v-model="formData.zsbCurrentSignAmount" />
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="质量情况">
						<el-input
							placeholder="质量情况或签字费用说明"
							v-model="formData.zsbSignCondition"
							type="textarea"
							:autosize="{ minRows: 3 }"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="意见">
						<el-input v-model="formData.zsbIdea" type="textarea" :autosize="{ minRows: 3 }"> </el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="附件上传">
						<XnNewUpload
							placeholder="签字费盖章收款单"
							v-model="formData.zsbAttach"
							:disabled="isApproval"
						></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
		</el-form>
		<el-form :disabled="isApproval || !isFinance">
			<h4>资产财务中心</h4>
			<jk-form>
				<tr>
					<jk-form-item label="本次异地预缴税款">
						<jk-inputmoney v-model="formData.cwbYdThisAmount" />
					</jk-form-item>
					<jk-form-item label="累计异地预缴税款">
						<el-input disabled v-model="cwbYdLjAmount">
							<template #suffix>元</template>
						</el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="本次应收税差">
						<jk-inputmoney v-model="formData.cwbScThisAmount" />
					</jk-form-item>
					<jk-form-item label="本次实际收取税差">
						<jk-inputmoney v-model="formData.cwbSsThisAmount" />
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="累计实际收取税差">
						<el-input disabled v-model="cwbSsLjAmount" size="large">
							<template #suffix>元</template>
						</el-input>
					</jk-form-item>
					<jk-form-item label="累计应收税差">
						<el-input disabled v-model="cwbScLjAmount">
							<template #suffix>元</template>
						</el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="税差计算方式">
						<el-input placeholder="" v-model="formData.cwbScType" size="large"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="情况说明">
						<el-input v-model="formData.cwbCondition" type="textarea" :autosize="{ minRows: 3 }"> </el-input>
					</jk-form-item>
				</tr>
			</jk-form>
		</el-form>
	</JkFormArea>
</template>

<script setup>
	import cooperationApi from '@/api/crm/cooperationApi'
	import settleApi from '@/api/prjPayment/settle'
	import paymentApi from '@/api/prjPayment/settle'
	import processApi from '@/api/flw/processApi'
	import ContractCom from './contractCom.vue'
	import tool from '@/utils/tool'
	import { ElMessage } from 'element-plus'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { formatNumber, setNumThousand } from './fundCom'
	import { processCopy } from '@/utils/index'
	//分割千分位
	function thousandBitSeparator(num) {
		return `${num}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	}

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
	// 用户字典
	const userInfo = ref(tool.data.get('USER_INFO'))
	const isQuality = userInfo.value.firstOrgName == '技术质量中心'
	const isFinance = userInfo.value.firstOrgName == '资产财务中心' || userInfo.value.firstOrgName == '数字化研究院'

	const setInvoiceList = () => [{ id: snowflake.generate(), content: '', page: 1, seAmount: 0, kpAmount: 0 }]
	const formData = ref({
		type: false,
		settleInvoiceList: []
	})
	const subOptions = ref()
	//组件传参
	function getAccumuInfo(val) {
		subOptions.value = val
		formData.value.zbContractNo = formData.value.contractNo
		formData.value.zbContractName = formData.value.contractName
		formData.value.zbContractAmount = formData.value.contractAmount
		formData.value.zbSealDate = formData.value.sealDate
		formData.value.zbFilingDate = formData.value.filingDate
		formData.value.zbStartDate = formData.value.startDate
		formData.value.zbEndDate = formData.value.endDate
		formData.value.zbCtmCode = formData.value.ctmCode
		formData.value.zbCtmName = formData.value.ctmName
		formData.value.zbPrjAddress = formData.value.prjAddress
		formData.value.zbCompleteAmount = formData.value.completeAmount
		formData.value.zbCompleteMemo = formData.value.completeMemo
		formData.value.zbCompleteAttach = formData.value.completeAttach
		accumulative()
	}
	async function accumulative() {
		if (isDisabled.value) {
			return
		}
		let invoiceRes = await settleApi.invoiceList({ contractNo: formData.value.contractNo })
		if (invoiceRes.data.length != 0) {
			formData.value.settleInvoiceList = invoiceRes.data.map((v) => ({
				...v,
				isBefore: true
			}))
		} else {
			formData.value.settleInvoiceList = setInvoiceList()
		}
		let res = await settleApi.settleList({ contractNo: formData.value.contractNo })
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

	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = newVal
					formData.value.type = formData.value.type ?? false
					if (!formData.value.settleInvoiceList || formData.value.settleInvoiceList.length == 0) {
						formData.value.settleInvoiceList = setInvoiceList()
					}
				})
			}
		},
		{ deep: true, immediate: true }
	)
	//合作协议合同编号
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
		cb(results)
	}
	const cooperationOptionsChange = (item) => {
		formData.value.xyContractNo = item.contractNo
		formData.value.xyContractName = item.protocolName
	}

	//计算累计
	const accumulativeTotal = ref({
		cwbYdLjAmount: 0, //-累计异地预缴税款
		cwbScLjAmount: 0, //-累计应收税差
		cwbSsLjAmount: 0 //-累计实际收取税差
	})
	const cwbYdLjAmount = computed(() => {
		let total
		total = (
			Number(formData.value.cwbYdThisAmount ? formData.value.cwbYdThisAmount : 0) +
			Number(formData.value.cwbYdLjAmount ? formData.value.cwbYdLjAmount : 0)
		).toFixed(2)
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
	// 开票信息列表
	watch(
		() => formData.value.settleInvoiceList,
		(newVal, oldVal) => {
			if (newVal) {
				formData.value.settleInvoiceList.map((v) => {
					v.kpAmount = v.kpAmount ? Number(v.kpAmount) : 0
					v.seAmount =
						(v.rate * v.kpAmount) / 100 ? Number(((v.rate * v.kpAmount) / (Number(v.rate) + 100)).toFixed(2)) : 0
					return v
				})
			}
		},
		{ deep: true, immediate: true }
	)
	// -----------------------业务固定模板开始---------------------------
	function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let data = formData.value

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
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			let params = { ...formData.value }
			resolve(params)
		})
	}
	function getRowClassName({ row }) {
		if (row.isBefore) return 'isBefore'
		return ''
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
	:deep(.isBefore) {
		.el-input.is-disabled .el-input__inner {
			-webkit-text-fill-color: rgb(11, 188, 82) !important;
		}
	}
	.tableArea {
		margin-bottom: 0;
	}
	#printArea {
		.statis {
			border-top: 0;
			tr {
				td {
					border-top: none !important;
				}
			}
			.table-cell {
				width: 186px;
			}
		}
	}
</style>
