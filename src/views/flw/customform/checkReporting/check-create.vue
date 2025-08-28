<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>项目验收用印</h2>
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
								<JkFormItem label="操作类型" required>
									<el-radio-group v-model="formData.htActionType" size="small">
										<el-radio label="竣工"> </el-radio>
										<el-radio label="非竣工"> </el-radio>
									</el-radio-group>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="申请人单位" required>
									<el-radio-group v-model="formData.htMainType" size="small">
										<el-radio label="总部"> </el-radio>
										<el-radio label="分公司"> </el-radio>
										<el-radio label="零星"> </el-radio>
									</el-radio-group>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="专业总工" required>
									<el-select
										value-key="id"
										filterable
										v-model="formData.mainLeaderList"
										placeholder="请选择一个或多个专业总工审批"
										clearable
										multiple
										@change="setMainLeaderItem"
									>
										<el-option
											v-for="item in mainLeaderOptions"
											:key="item.id"
											:label="item.name"
											:value="item"
										></el-option>
									</el-select>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="申请人" required>
									<el-input placeholder="请填写实际操作人姓名" v-model="formData.actionOwner"></el-input>
								</JkFormItem>
							</tr>
						</tbody>
					</table>
				</div>

				<h4>主合同信息 Source Contract Information</h4>

				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<jk-form-item label="主合同名称" required>
									<el-select
										value-key="id"
										placeholder=""
										clearable
										style="width: 100%"
										filterable
										remote
										:filter-method="queryLazy"
										v-model="formData.mainContractName"
										@change="setItems"
									>
										<el-option
											v-for="(item, index) in selsetList"
											:key="index"
											:label="item.label"
											:value="item.value"
										></el-option>
									</el-select>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="主合同编号">
									<!-- {{ formData.mainContractNo }} -->
									<!-- <el-input
										placeholder="自动带出"
										readonly
										type="text"
										clearable
										v-model="formData.mainContractNo"
										style="cursor: pointer; color: #60a5fa"
										@click="toDetail(formData.htProcessInstanceId)"
									></el-input> -->
									<div
										class="text-blue-400 cursor-pointer text-center"
										@click="toDetail(formData.htProcessInstanceId)"
										style="width: 200px"
									>
										{{ formData.mainContractNo }}
									</div>
								</jk-form-item>
								<jk-form-item label="建科所占金额">
									<el-input
										placeholder="自动带出"
										disabled
										type="text"
										clearable
										v-model="formData.mainContractAmount"
									></el-input
								></jk-form-item>
								<jk-form-item label="项目类型">
									<el-input
										placeholder="自动带出"
										clearable
										disabled
										resize="none"
										v-model="formData.bizProjectType"
									></el-input>
								</jk-form-item>
								<!--
								<td colspan="2">
									<el-input
										placeholder="自动带出"
										disabled
										type="text"
										clearable
										v-model="formData.mainContractNo"
										@click="toDetail(formData.htProcessInstanceId)"
									></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">建科所占金额</div>
								</td>
								<td colspan="2">
									<el-input
										placeholder="自动带出"
										disabled
										type="text"
										clearable
										v-model="formData.mainContractAmount"
									></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">项目类型</div>
								</td>
								<td colspan="2">
									<el-input
										placeholder="自动带出"
										clearable
										disabled
										resize="none"
										v-model="formData.bizProjectType"
									></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">备注</div>
								</td>

								<td colspan="7">
									<el-input type="textarea" rows="3" placeholder="" v-model="formData.contractMemo"></el-input>
								</td> -->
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
									<JkFormItem label="本次验收内容" required>
										<el-input type="textarea" rows="3" placeholder="" v-model="formData.basicMemo"></el-input>
									</JkFormItem>
								</tr>
								<tr>
									<td class="table-cell">
										<div class="static-content-item">附件</div>
									</td>

									<td colspan="7" style="position: relative">
										<XnNewUpload v-model="formData.compleData"></XnNewUpload>
										<div
											class="mt-1 mb-1 text-red-500"
											v-if="!formData.compleData"
											style="position: absolute; top: 5px; left: 80px"
										>
											请上传所有需要用印的竣工资料，竣工验收报告，请必提供批复、图审合格书、施工许可证扫描件。
										</div>
									</td>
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
								<tr>
									<td class="table-cell requiredFixed">
										<div class="static-content-item">责任部门</div>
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
									<td class="table-cell requiredFixed">
										<div class="static-content-item">责任人</div>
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
									<td class="table-cell requiredFixed">
										<div class="static-content-item">用印份数</div>
									</td>
									<td colspan="2">
										<el-input type="text" clearable v-model="formData.printNum"></el-input>
									</td>
									<td class="table-cell requiredFixed">
										<div class="static-content-item">印章类别</div>
									</td>
									<td colspan="2">
										<el-select v-model="formData.printType" placeholder="" multiple>
											<el-option value="公章"></el-option>
											<el-option value="合同章"></el-option>

											<el-option value="其他(请备注)"></el-option>
										</el-select>
									</td>
									<td class="table-cell requiredFixed">
										<div class="static-content-item">印章主体</div>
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
									<td class="table-cell requiredFixed">
										<div class="static-content-item">用印要求</div>
									</td>
									<td colspan="7">
										<el-input type="text" clearable v-model="formData.printAsk"></el-input>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>

				<h4>物流信息 Logistics information</h4>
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

		<!-- 查看合同 -->
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup name="levelStartTaskForm">
	import tool from '@/utils/tool'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { processStatus } from '@/utils/constants'
	import hetongApi from '@/api/crm/hetongApi'
	import processApi from '@/api/flw/processApi'
	import { Swall } from '@/utils/common'
	import { ElMessage } from 'element-plus'
	import moment from 'moment'
	import partnerApi from '@/api/info/partnerApi'
	import { indexDetailOption } from './index'
	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	const mainLeaderOptions = ref(tool.data.get('allUserList'))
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

	function setItems(item) {
		nextTick(() => {
			console.log('item', item)
			formData.value.mainContractNo = item.contractNo
			formData.value.mainContractName = item.projectName
			formData.value.mainContractAmount = item.contractAmount
			formData.value.mainContractSecondLevel = item.secondLevel
			formData.value.bizProjectType = item.bizProjectType
			formData.value.heTongId = item.id

			formData.value.htProcessInstanceId = item.processInstanceId
		})
	}

	const processDetailRef = ref()
	function toDetail(id) {
		console.log('detail', id)
		if (id) {
			processDetailRef.value.onOpen({ id })
		} else {
			ElMessage.warning('暂无该合同详细信息')
		}
	}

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
		})
	}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	// const isDisabledObj = computed(() => {
	// 	return tool.getButtonPermissionObj(props.buttonInfo)
	// })
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = { ...newVal }
					formData.value.printType = formData.value.printType ? formData.value.printType.split(',') : []
				})
			}
		},
		{ deep: true, immediate: true }
	)
	async function handelBusiness(value) {}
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
	function setMainLeaderItem(item) {
		nextTick(() => {
			formData.value.mainLeaderId = item.map((v) => v.id).join(',')
			formData.value.mainLeader = item.map((v) => v.name).join(',')
		})
	}
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			let checkArrary = [
				'htActionType',
				'htMainType',
				'actionOwner',
				'mainLeader',
				'mainContractName',
				'companyOrDepartment',
				'owner',
				'printNum',
				'printType',
				'printMain',
				'printAsk'
			]

			tool.checkRequired(checkArrary, formData.value)
			formDataFmt.value = { ...formData.value }
			formDataFmt.value.printType = formData.value?.printType?.length > 0 ? formData.value.printType.join(',') : null
			formDataFmt.value.mainLeaderList =
				formData.value?.mainLeaderList?.length > 0 ? JSON.stringify(formData.value.mainLeaderList) : null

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
	onBeforeMount(() => {
		nextTick(async () => {
			formData.value.indexDetailOption = indexDetailOption
			await getPartnerList()
			queryLazy()
			formData.value.printDate = formData.value.printDate ?? moment().format('YYYY-MM-DD')
			formData.value.secondLevel = formData.value.secondLevel ?? ''
			formData.value.logisticsType = formData.value.logisticsType ?? '到付至分公司'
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
