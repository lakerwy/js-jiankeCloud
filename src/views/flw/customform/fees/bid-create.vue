<template>
	<div>
		<JkFormArea type="flow" title="投标费用审批" :disabled="isDisabled">
			<h4>申请信息（A）</h4>
			<JkForm>
				<tr>
					<JkFormItem label="项目名称" required>
						<el-select
							value-key="id"
							ref="mySelect"
							allow-create
							remote
							filterable
							:remote-method="getProjectPage"
							v-model="formData.projectName"
							style="width: 100%"
							@change="setItems"
							placeholder="请选择或输入"
						>
							<el-option v-for="(item, index) in argList" :key="index" :label="item.name" :value="item"></el-option>
						</el-select>
					</JkFormItem>
					<JkFormItem label="立项单据流水号">
						<div class="text-blue-400 cursor-pointer text-center" @click="toFlow(formData.projectInstanceId)">
							{{ formData.projectSn }}
						</div>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="申请单位" required>
						<el-radio-group v-model="formData.applyUnit" @change="setUnit" size="small">
							<el-radio label="总部"> </el-radio>
							<el-radio label="分公司"> </el-radio>
							<el-radio label="其他"> </el-radio>
						</el-radio-group>
					</JkFormItem>

					<JkFormItem
						:label="
							formData.applyUnit == '其他'
								? '引进第一责任人'
								: formData.applyUnit == '分公司'
								? '分公司负责人'
								: '部门负责人'
						"
						required
					>
						<el-select
							v-model="formData.manager"
							placeholder=""
							clearable
							filterable
							style="width: 100%"
							value-key="id"
							@change="setDept"
						>
							<el-option
								v-for="item in allUserList"
								:key="item.id"
								:label="`${item.name}-${item.firstOrgName}`"
								:value="item"
							>
							</el-option>
						</el-select>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="预计开票时间" required>
						<el-date-picker
							type="date"
							class="time-picker"
							v-model="formData.estimatedInvoiceDateTxt"
							placeholder="选择日期"
							size="default"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</JkFormItem>

					<JkFormItem label="资金支付类型" required>
						<el-select clearable v-model="formData.paymentType" placeholder="请选择">
							<el-option value="公司垫付"></el-option>
							<el-option value="代收代付"></el-option>
						</el-select>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="合作方负责人">
						<el-input
							clearable
							v-model="formData.leader"
							:disabled="formData.projectId ? true : false"
							:placeholder="isDisabled ? ' / ' : '选择项目名称后显示'"
						></el-input>
					</JkFormItem>

					<JkFormItem label="部门" :required="!formData.projectId">
						<el-input
							clearable
							v-model="formData.dept"
							:disabled="formData.projectId ? true : false"
							:placeholder="isDisabled ? ' / ' : '选择项目名称后显示'"
						></el-input>
					</JkFormItem>
				</tr>

				<tr v-show="formData.paymentType == '代收代付'">
					<JkFormItem label="代收代付说明" :required="formData.paymentType == '代收代付'">
						<el-input
							type="textarea"
							:autosize="{ minRows: 2 }"
							clearable
							v-model="formData.paymentDesc"
							maxlength="100"
							show-word-limit
							placeholder="例：*年*月*日*转入总公司*元   "
						></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="保函费用说明" required>
						<el-input
							type="textarea"
							:autosize="{ minRows: 2 }"
							clearable
							v-model="formData.guaranteeFeeDesc"
							maxlength="100"
							show-word-limit
							placeholder="例：保证金金额**元，保函期限**日历天"
						></el-input>
					</JkFormItem>
				</tr>
				<tr v-show="formData.applyUnit == '分公司'">
					<JkFormItem label="日常费用流水号" required popTitle="分公司日常费用拨付流水号">
						<el-input clearable v-model="formData.bidSN" placeholder="请填写分公司日常费用拨付流水号"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="附件" required>
						<XnNewUpload
							v-model="formData.attachments"
							placeholder="请提供所支付费用依据（招标文件中有关费用金额截图）、转入总公司截图等附件"
						></XnNewUpload>
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>申请信息（B）</h4>
			<JkForm>
				<tr>
					<JkFormItem label="付款单位" required>
						<el-select
							filterable
							v-model="formData.payDept"
							value-key="value"
							placeholder="请选择付款单位"
							clearable
							@change="
								(val) => {
									formData.payDept = val.label
									formData.payDeptId = val.value
								}
							"
						>
							<el-option v-for="item in paydeptOptions" :key="item.value" :label="item.label" :value="item"></el-option>
						</el-select>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="申请时间">
						<el-input clearable v-model="formData.applyDate" disabled placeholder="流程发起后自动显示"></el-input>
					</JkFormItem>
					<JkFormItem label="流水号">
						<el-input clearable v-model="formData.sn" disabled placeholder="流程发起后自动显示"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="收款单位名称" required>
						<el-input
							clearable
							v-model="formData.payeeName"
							maxlength="100"
							show-word-limit
							placeholder="请输入"
						></el-input>
					</JkFormItem>
					<JkFormItem label="开户行" required>
						<el-input
							clearable
							v-model="formData.bankName"
							maxlength="100"
							show-word-limit
							placeholder="请输入"
						></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="收款账号" required>
						<el-input
							clearable
							v-model="formData.payeeAccount"
							maxlength="100"
							show-word-limit
							placeholder="请输入"
						></el-input>
					</JkFormItem>
					<JkFormItem label="费用类型" required>
						<el-select v-model="formData.feeType" placeholder="请选择或输入" clearable allow-create filterable>
							<el-option value="投标保证金"></el-option>
							<el-option value="代理服务费"></el-option>
							<el-option value="保函保险费"></el-option>
							<el-option value="报名费"></el-option>
							<el-option value="平台使用服务费"></el-option>
						</el-select>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="支付金额（元）" required>
						<!-- <jk-inputmoney v-model="formData.payAmount" @change="changeAmount" /> -->
						<a-input-number
							clearable
							placeholder=""
							:controls="false"
							:bordered="false"
							:disabled="isDisabled"
							v-model:value="formData.payAmount"
							:formatter="formatNumber"
							@change="changeAmount()"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							style="width: 100%"
							addon-after="元"
						/>
					</JkFormItem>

					<JkFormItem label="支付金额（大写）">
						<el-input v-model="formData.payAmountUp" disabled placeholder="自动转换"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="转账备注" required>
						<el-input
							type="textarea"
							:autosize="{ minRows: 2 }"
							clearable
							v-model="formData.paymentRemark"
							maxlength="300"
							show-word-limit
							placeholder="例：保证金金额**元，保函期限**日历天"
						></el-input>
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>冲账记录（C）</h4>
			<JkNewTable ref="tableRef" class="tableArea" size="small" v-model="expList" :columns="Columuns"></JkNewTable>
			<JkForm class="tableArea-footer">
				<tr>
					<JkFormItem label="本单据已冲账金额合计(元)">
						<a-input-number
							:controls="false"
							:bordered="false"
							disabled
							v-model:value="expAmount"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							style="width: 100%"
						/>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="本单据未冲账金额合计(元)">
						<a-input-number
							:controls="false"
							:bordered="false"
							disabled
							v-model:value="noExpAmount"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							style="width: 100%"
						/>
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>纸质单据留存</h4>
			<JkForm>
				<tr>
					<JkFormItem label="打印单据电子版">
						<div style="position: relative; min-height: 35px; height: 100%; margin-left: 15px; margin-top: 4px">
							<el-form :disabled="!isDisabled">
								<el-button type="primary" size="default" @click="printNote()">打印</el-button></el-form
							>
							<div data-v-efd808c5="" class="text-red-500" style="position: absolute; top: 5px; left: 80px">
								流程发起后，可下载打印用电子版单据
							</div>
						</div>
					</JkFormItem>
				</tr>
			</JkForm>
		</JkFormArea>

		<!-- 查看立项 -->
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import { ElMessage } from 'element-plus'
	import { QuestionFilled } from '@element-plus/icons-vue'
	import bidFeeApi from '@/api/finance/bidFeeApi'
	import processApi from '@/api/flw/processApi'
	import downloadUtil from '@/utils/downloadUtil'
	import { moneyToWords } from '@/utils/index'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import _ from 'lodash'
	import moment from 'moment'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { processStatus } from '@/utils/constants'
	import { indexBid } from './index'
	import { processCopy } from '@/utils/index'

	import { useTableColumns } from './useTableColumns'
	const { Columuns } = useTableColumns({ toFlow })
	// 立项主体：1-总部，2-分公司，3-其他

	const formData = ref({})
	const expList = ref([])
	const expAmount = ref(0)
	const noExpAmount = ref(0)

	const userInfo = ref(tool.data.get('USER_INFO'))
	const allUserList = ref(tool.data.get('allUserList'))
	const userDictionary = ref(tool.data.get('userDictionary'))
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	const paydeptOptions = tool.dictList('BIDFEE-PAYDEPT')
	console.log('paydeptOptions', paydeptOptions)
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

	const argList = ref([])
	async function getProjectPage(query) {
		const ret = await bidFeeApi.projectPage({
			current: 1,
			size: 10,
			searchKey: query
		})
		if (ret.code == 200) {
			argList.value = ret.data.records.map((item) => {
				return item
			})
		}
	}
	// 申请单位
	function setUnit(item) {}

	// 部门负责人
	function setDept(item) {
		formData.value.manager = item.name + ' - ' + item.firstOrgName
		formData.value.managerId = item.id
	}

	// 选择项目
	function setItems(item) {
		if (item.id) {
			formData.value.projectId = item.id
			formData.value.projectName = item.name
			formData.value.projectSn = item.sn
			formData.value.projectInstanceId = item.processInstanceId

			formData.value.leader = item.leader
			formData.value.dept = item.dept
			if (item.bidMangerStatus == 'DISABLED') {
				formData.value.bidManger = '/'
				formData.value.bidMangerId = ''
			} else {
				formData.value.bidManger = item.bidManger
				formData.value.bidMangerId = item.bidMangerId
			}

			// 带出部门负责人
			const deptInfo = alldeptDictionary.value.find((item) => item.name === formData.value.dept)
			if (deptInfo?.directorId) {
				formData.value.managerId = deptInfo.directorId
				formData.value.manager =
					userDictionary.value[deptInfo.directorId]?.name +
					' - ' +
					userDictionary.value[deptInfo.directorId]?.firstOrgName
			}
		} else {
			// 未立项项目
			formData.value.projectId = ''
			formData.value.projectName = item
			formData.value.projectSn = ''
			formData.value.projectInstanceId = ''
			formData.value.leader = ''
			formData.value.dept = ''
			formData.value.bidManger = '/'
			formData.value.bidMangerId = ''
		}

		getExpList()
	}

	function changeAmount() {
		formData.value.payAmountUp = moneyToWords(formData.value.payAmount)
	}
	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
		// 科目 id
		formData.value.itemList?.map((ele) => {
			ele.itemId = JSON.parse(ele.itemId)
			return ele
		})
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
					if (!isDisabled.value) {
						formData.value.applyDate = moment().format('YYYY-MM-DD HH:mm:ss')
					}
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
				'projectName',
				'applyUnit',
				'manager',
				{ prop: 'estimatedInvoiceDateTxt', label: '预计开票时间' },
				'paymentType',
				'guaranteeFeeDesc',
				'attachments',
				'payeeName',
				'bankName',
				'payeeAccount',
				'feeType',
				'payAmount',
				'paymentRemark'
			]

			if (!isDisabled.value) checkArrary = checkArrary.concat([{ prop: 'payDept', label: '付款单位' }])
			if (formData.value.paymentType == '代收代付') {
				checkArrary = checkArrary.concat([{ prop: 'paymentDesc', label: '代收代付说明' }])
			} else {
				formData.value.paymentDesc = ''
			}

			if (formData.value.applyUnit == '分公司') {
				// checkArrary = checkArrary.concat([{ prop: 'bidSN', label: '日常费用流水号' }])
			} else {
				formData.value.bidSN = ''
			}

			if (!formData.value.projectId) checkArrary = checkArrary.concat(['dept'])

			console.log('submitAPi', checkArrary, formData.value)
			tool.checkRequired(checkArrary, formData.value)

			formData.value.estimatedInvoiceDate = moment(formData.value.estimatedInvoiceDateTxt).format('YYYY-MM-DD HH:mm:ss')
			formData.value.indexDetailOption = indexBid
			formDataFmt.value = { ...formData.value }

			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			delete formDataFmt.value.status

			const ret = isDisabled.value ? await bidFeeApi.edit(formDataFmt.value) : await bidFeeApi.add(formDataFmt.value)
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

	function formatNumber(value) {
		// 格式化数字为两位小数显示
		if (value) {
			// value = parseFloat(value).toFixed(2)
			return value.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
		}
	}

	const processDetailRef = ref()
	function toFlow(id) {
		console.log('detail', id)
		if (id) {
			processDetailRef.value.onOpen({ id })
		} else {
			ElMessage.warning('暂无该流程详细信息')
		}
	}
	// 打印单据电子版
	function printNote() {
		return new Promise(async (resolve, reject) => {
			formData.value.estimatedInvoiceDate = formData.value.estimatedInvoiceDateTxt

			bidFeeApi.genExcel({ reportType: 'FEE', paramJson: JSON.stringify(formData.value) }).then((resp) => {
				downloadUtil.resultDownload(resp)
			})
			resolve()
		})
	}

	async function getExpList() {
		if (formData.value.id) {
			const ret = await bidFeeApi.getExpList({
				id: formData.value.id
			})
			if (ret.code == 200) {
				expList.value = ret.data[0]?.expList
				expAmount.value = ret.data[0]?.expAmount
				noExpAmount.value = ret.data[0]?.noExpAmount
			} else {
				expList.value = []
				expAmount.value = 0
				noExpAmount.value = 0
				Swall('error', ret.msg)
			}
		} else {
			expList.value = []
		}
	}

	onBeforeMount(async () => {
		await getProjectPage()
		const element = document.querySelector('#btn-print')
		if (element) element.style.display = 'none'

		nextTick(async () => {
			getExpList()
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
	.notice-box div {
		margin-bottom: 6px;
	}

	:deep(.tr-sum td) {
		border: 1px solid #ebeef5 !important;
	}
</style>
