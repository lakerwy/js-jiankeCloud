<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>购销合同审批单</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">发起人: {{ formData.applyUser || '--' }}</div>
						<div class="top-area">发起日期: {{ formData.applyTime || '--' }}</div>
						<div class="top-area">流水号:{{ formData.sn || '--' }}</div>
					</div>
				</div>
			</div>
			<div class="pra-line"></div>
			<el-form
				ref="formRef"
				label-position="top"
				label-width="80px"
				size="large"
				:model="formData"
				:disabled="isDisabled"
			>
				<h4>本次操作类型 ActionType</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<JkFormItem label="申请人单位" required>
									<el-radio-group v-model="formData.htActionType" size="small">
										<el-radio label="总部"> </el-radio>
										<el-radio label="分公司"> </el-radio>
										<el-radio label="零星"> </el-radio>
									</el-radio-group>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="申请人" required>
									<el-input placeholder="" v-model="formData.actionOwner"></el-input>
								</JkFormItem>
							</tr>
						</tbody>
					</table>
				</div>
				<div>
					<h4>基本信息 Basic Information</h4>
					<div class="table-container">
						<table class="table-layout">
							<tbody>
								<tr>
									<JkFormItem label="合同名称" required>
										<el-input type="text" clearable v-model="formData.contractName"></el-input>
									</JkFormItem>
								</tr>

								<tr>
									<JkFormItem label="甲方名称" required>
										<el-input type="text" clearable v-model="formData.partyA"></el-input>
									</JkFormItem>
								</tr>
								<tr>
									<JkFormItem label="乙方名称" required>
										<el-input type="text" clearable v-model="formData.partyB"></el-input>
									</JkFormItem>
								</tr>

								<tr>
									<td class="table-cell">
										<div class="static-content-item required">合同金额</div>
									</td>
									<td colspan="7">
										<a-input-number
											clearable
											placeholder=""
											:controls="false"
											addon-after="元"
											:bordered="false"
											:disabled="isDisabled"
											v-model:value="formData.amount"
										/>
									</td>
								</tr>
								<!-- <tr>
									<td class="static-content-item required pl-5">
										<div class="static-content-item">合同摘要</div>
									</td>
									<td colspan="7">
										<el-input rows="3" type="textarea" clearable v-model="formData.memo"></el-input>
									</td>
								</tr> -->
								<tr>
									<JkFormItem label="附件" required>
										<XnNewUpload v-model="formData.attachments"></XnNewUpload>
									</JkFormItem>
								</tr>
							</tbody>
						</table>
					</div>
				</div>

				<div>
					<h4>用印信息 Printing information</h4>
					<div class="table-container">
						<table class="table-layout">
							<tbody>
								<!-- <tr>
									<jk-form-item label="印章名称" required>
										<el-select v-model="formData.sealName" placeholder="" value-key="uuid" @change="changeSeal">
											<el-option v-for="item in sealList" :key="item.id" :label="item.name" :value="item"></el-option>
										</el-select>
									</jk-form-item>
								</tr>
								<tr>
									<jk-form-item label="用印次数" required>
										<el-input-number
											min="1"
											:controls="false"
											placeholder="请填写合理的用印次数，如若次数不够，需要重新补发加印流程"
											v-model="formData.sealCount"
										></el-input-number>
									</jk-form-item>
								</tr>
								<tr>
									<jk-form-item label="授权码">
										<el-input disabled placeholder="审批通过后自动显示" v-model="formData.safeCode"></el-input>
									</jk-form-item>
								</tr> -->
								<tr>
									<td class="table-cell">
										<div class="static-content-item required">责任部门</div>
									</td>
									<td colspan="2">
										<el-autocomplete
											style="width: 100%"
											value-key="id"
											placeholder=""
											:fetch-suggestions="fetchSuggestions"
											clearable
											v-model="formData.companyOrDepartment"
											@select="setDepartmentItems"
										>
											<template #default="{ item }">
												<div>{{ item.name }}</div>
											</template>
										</el-autocomplete>
									</td>
									<td class="table-cell">
										<div class="static-content-item required">责任人</div>
									</td>
									<td colspan="2">
										<el-input type="text" clearable v-model="formData.owner"></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">用印日期</div>
									</td>
									<td colspan="2">
										<el-input type="text" clearable v-model="formData.printDate"></el-input>
									</td>
								</tr>
								<tr>
									<td class="table-cell" :class="formData.htActionType != '总部' ? 'required' : ''">
										<div class="static-content-item">大区经理</div>
									</td>
									<td colspan="7">
										<el-select
											value-key=""
											placeholder="请选择"
											clearable
											filterable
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
									<td class="table-cell">
										<div class="static-content-item required">用印份数</div>
									</td>
									<td colspan="2">
										<el-input-number :controls="false" placeholder="" v-model="formData.printNum"></el-input-number>
									</td>
									<td class="table-cell">
										<div class="static-content-item required">印章类别</div>
									</td>
									<td colspan="2">
										<el-select v-model="formData.printType" placeholder="" multiple>
											<el-option value="公章"></el-option>
											<el-option value="合同章"></el-option>

											<el-option value="其他(请备注)"></el-option>
										</el-select>
									</td>
									<td class="table-cell">
										<div class="static-content-item required">印章主体</div>
									</td>
									<td colspan="2">
										<el-select v-model="formData.printMain" placeholder="">
											<el-option value="建科国际"></el-option>
											<el-option value="归属分公司"></el-option>
											<el-option value="个人"></el-option>
											<el-option value="其他请备注"></el-option>
										</el-select>
									</td>
								</tr>
								<tr>
									<JkFormItem label="用印原因和要求" required>
										<el-input type="textarea" clearable v-model="formData.printAsk"></el-input>
									</JkFormItem>
								</tr>
							</tbody>
						</table>
					</div>
				</div>

				<h4>
					物流信息 Logistics information<span class="text-red-500 ml-2"> 请分公司负责人先签字后再寄总公司用印。</span>
				</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">代发快递</div>
								</td>
								<td colspan="7" style="position: relative">
									<el-radio-group v-model="formData.logisticsType" size="small">
										<el-radio label="到付至分公司"> </el-radio>
										<el-radio label="到付至其他地址"> </el-radio>
										<el-radio label="寄付至其他地址"> </el-radio>
									</el-radio-group>
									<div class="text-red-500" style="position: absolute; top: 7.5px; right: 10px">
										{{ messageFmt(formData.logisticsType) }}
									</div>
								</td>
							</tr>
							<tr>
								<JkFormItem label="寄件人信息">
									<el-input type="text" clearable v-model="formData.senderInfo"></el-input>
								</JkFormItem>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">收件人信息</div>
								</td>
								<td colspan="7">
									<el-input type="text" clearable v-model="formData.recipientInfo"></el-input>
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
	import { message, Empty } from 'ant-design-vue'
	import tool from '@/utils/tool'
	import pursalecontractApi from '@/api/crm/pursalecontractApi'
	import { processStatus } from '@/utils/constants'
	import hetongApi from '@/api/crm/hetongApi'
	import processApi from '@/api/flw/processApi'
	import moment from 'moment'
	import partnerApi from '@/api/info/partnerApi'
	import { indexDetailOption } from './index'
	import { processCopy } from '@/utils/index'

	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	const regionalManagerOptions = tool.dictList('REGIONALLEADER')
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({
		sn: ''
	})
	let formDataFmt = ref({})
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
	const subViewRef = ref()
	// ------------------------------------------------------业务固定模板结束-------------------------------------------------------
	// ------------------------------------------------------流程固定模板开始-------------------------------------------------------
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
	const parList = ref([])
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records
		}
	}
	function fetchSuggestions(queryString, callback) {
		let filteredList = parList.value.filter((item) => {
			return item.name.toLowerCase().indexOf(queryString.toLowerCase()) > -1
		})
		callback(filteredList)
	}
	function setDepartmentItems(item) {
		nextTick(() => {
			formData.value.companyOrDepartment = item.name
			formData.value.partnerType = item.partnerType
			formData.value.partnerId = item.id
			formData.value.owner = item.contact
			formData.value.regionalManager = item.regionalManager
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
					formData.value.printType =
						formData.value.printType && formData.value.printType.length > 0 ? formData.value.printType.split(',') : []
				})
			}
		},
		{ deep: true, immediate: true }
	)
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			const ret = isDisabled.value
				? await pursalecontractApi.edit(formDataFmt.value)
				: await pursalecontractApi.add(formDataFmt.value)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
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
			let checkArrary = [
				'actionOwner',
				'contractName',
				'partyA',
				'partyB',
				'amount',
				'companyOrDepartment',
				'owner',
				'printNum',
				'printType',
				'printMain',
				'printAsk',
				'attachments'
			]

			if (formData.value.htActionType == '修订') {
				checkArrary.push('htEditMemo')
			}
			if (formData.value.htActionType != '总部') {
				checkArrary.push('regionalManager')
			}
			tool.checkRequired(checkArrary, formData.value)
			formDataFmt.value = { ...formData.value }
			formDataFmt.value.printType = formData.value?.printType?.length > 0 ? formData.value.printType.join(',') : null
			resolve(formDataFmt.value)
		})
	}
	function messageFmt(value) {
		switch (value) {
			case '到付至分公司':
				return '提示：无需填写寄件信息'
			case '到付至其他地址':
				return '提示：仅需填写收件信息'
			case '寄付至其他地址':
				return '提示：QQ联系市场部提供快递单号扫描下单'
			default:
				return ''
		}
	}
	const sealList = ref([])
	import sealApi from '@/api/info/sealApi'
	async function getSealList(value) {
		const ret = await sealApi.getSealApplyList()
		if (ret.code == 200) {
			sealList.value = ret.data
		}
	}
	function changeSeal(item) {
		formData.value.sealName = item.name
		formData.value.sealId = item.uuid
	}
	onBeforeMount(() => {
		nextTick(async () => {
			formData.value.indexDetailOption = indexDetailOption
			await getPartnerList()
			await getSealList()
			queryLazy()
			formData.value.printDate = formData.value.printDate ?? moment().format('YYYY-MM-DD')
			formData.value.logisticsType = formData.value.logisticsType ?? ''
		})
	})
	defineExpose({
		initData,
		getData,
		resetForm,
		isDisabled,
		handelBusiness
	})
	// ------------------------------------------------------流程固定模板结束-------------------------------------------------------
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
