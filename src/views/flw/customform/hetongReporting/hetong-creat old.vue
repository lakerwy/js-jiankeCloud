<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>项目合同审批单</h2>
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
								<td class="table-cell required">
									<div class="static-content-item">操作类型</div>
								</td>
								<td>
									<el-radio-group v-model="formData.htActionType" size="small">
										<el-radio label="新增"> </el-radio>
										<el-radio label="修订"> </el-radio>
										<el-radio label="合同号预定"> </el-radio>
									</el-radio-group>
								</td>
							</tr>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item pl-2">申请人单位</div>
								</td>
								<td>
									<el-radio-group v-model="formData.htMainType" size="small">
										<el-radio label="总部"> </el-radio>
										<el-radio label="分公司"> </el-radio>
										<el-radio label="零星"> </el-radio>
									</el-radio-group>
								</td>
							</tr>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item">申请人</div>
								</td>
								<td>
									<el-input placeholder="请填写实际操作人姓名" v-model="formData.actionOwner"></el-input>
								</td>
							</tr>
							<template v-if="formData.htActionType == '修订'">
								<tr>
									<td class="table-cell required">
										<div class="static-content-item pl-2">源合同编号</div>
									</td>
									<td>
										<el-input placeholder="请输入需要修订的源合同流水号" v-model="formData.sourceSn"></el-input>
									</td>
								</tr>
								<tr>
									<td class="table-cell required">
										<div class="static-content-item">修订备注</div>
									</td>
									<td>
										<el-input
											type="textarea"
											rows="3"
											placeholder="请输入修订内容和原因"
											v-model="formData.htEditMemo"
										></el-input>
									</td>
								</tr>
							</template>
						</tbody>
					</table>
				</div>

				<h4>关联立项信息 Related Project Information</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item">立项名称</div>
								</td>
								<td colspan="5" style="width: 60%">
									<el-select
										remote
										filterable
										:remote-method="remoteMethod"
										v-model="formData.bizProjectName"
										placeholder=""
										value-key="id"
										@change="setItems"
									>
										<el-option
											v-for="item in selsetList"
											:key="item.value.id"
											:label="item.label"
											:value="item.value"
										></el-option>
									</el-select>
								</td>
								<td class="table-cell">
									<div class="static-content-item">项目编号</div>
								</td>
								<td colspan="1">
									<el-input disabled type="text" clearable v-model="formData.bizSn"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">立项主体</div>
								</td>
								<td colspan="5">
									<el-input disabled type="text" clearable v-model="formData.isHead"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">项目来源</div>
								</td>
								<td colspan="2">
									<el-input disabled type="text" clearable v-model="formData.head"></el-input>
								</td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">行业分类</div>
								</td>
								<td colspan="7">
									<el-input disabled type="text" clearable v-model="formData.industryClassification"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">项目类型</div>
								</td>
								<td colspan="7">
									<el-input disabled type="text" clearable v-model="formData.type"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item" :class="formData.head != '直接委托' ? 'required' : ''">相关附件</div>
								</td>
								<td colspan="7">
									<XnNewUpload :disabled="true" v-model="formData.attachment" ref="XnNewUploadRef"></XnNewUpload>
								</td>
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
									<td class="table-cell required">
										<div class="static-content-item">电子合同</div>
									</td>
									<td colspan="7" style="position: relative">
										<el-radio-group v-model="formData.isOnline" size="small">
											<el-radio label="否"> </el-radio>
											<el-radio label="是"> </el-radio>
										</el-radio-group>
										<div class="text-red-500" style="position: absolute; top: 7.5px; left: 110px">
											电子合同仅用于各类电子合同签订平台，无须纸质盖章
										</div>
									</td>
								</tr>
								<tr>
									<td class="table-cell required">
										<div class="static-content-item">合同名称</div>
									</td>
									<td colspan="7">
										<el-input type="text" clearable v-model="formData.projectName"></el-input>
									</td>
								</tr>
								<tr>
									<td class="table-cell required">
										<div class="static-content-item">项目类型</div>
									</td>
									<td colspan="7">
										<el-select v-model="formData.secondLevel" placeholder="">
											<el-option
												v-for="item in projectOptions"
												:key="item.value"
												:label="item.label"
												:value="item.label"
											></el-option>
										</el-select>
									</td>
								</tr>
								<template v-if="formData.htActionType != '合同号预定'">
									<tr>
										<td class="table-cell required">
											<div class="static-content-item">甲方名称</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="formData.counterparty"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell required">
											<div class="static-content-item">乙方名称</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="formData.secondparty"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">丙方名称</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="formData.partyc"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell required">
											<div class="static-content-item pl-2">合同总金额</div>
										</td>
										<td colspan="7">
											<a-input-number
												:controls="false"
												clearable
												addon-after="元"
												:bordered="false"
												:disabled="isDisabled"
												v-model:value="formData.sumAmount"
											/>
										</td>
									</tr>
									<tr>
										<td class="table-cell required">
											<div class="static-content-item pl-2">建科所占额</div>
										</td>
										<td colspan="7">
											<a-input-number
												clearable
												placeholder="请输入建科所占合同金额，如果是费率合同，请填写预估合同额"
												:controls="false"
												addon-after="元"
												:bordered="false"
												:disabled="isDisabled"
												v-model:value="formData.contractAmount"
											/>
										</td>
									</tr>
									<tr>
										<td class="table-cell required">
											<div class="static-content-item">项目概况</div>
										</td>
										<td colspan="7">
											<el-input
												type="textarea"
												placeholder="请填写项目概况（投资额、建设规模等）"
												rows="3"
												clearable
												v-model="formData.note"
											></el-input>
										</td>
									</tr>
								</template>
								<tr>
									<td class="table-cell required">
										<div class="static-content-item">附件</div>
									</td>

									<td colspan="7">
										<XnNewUpload v-model="formData.bidAttaches"></XnNewUpload>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
					<h3 class="text-red-500">
						一：合同号预定：需上传其中之一：1.中标通知书或中标公示；2.项目委托书（甲方开具）；3.负责人承诺函（负责人签字盖章）<br />
						二：合同新增：需上传合同附件，中标通知书及联合体协议（如果有）<br />
						三：合同修订：需上传合同附件
					</h3>
				</div>

				<div>
					<h4>用印信息 Printing information</h4>
					<div class="table-container">
						<table class="table-layout">
							<tbody>
								<tr>
									<td class="table-cell required">
										<div class="static-content-item">责任部门</div>
									</td>
									<td colspan="2">
										<!-- <el-input type="text" clearable v-model="formData.companyOrDepartment"></el-input> -->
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
									<td class="table-cell required">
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
									<td class="table-cell required">
										<div class="static-content-item">用印份数</div>
									</td>
									<td colspan="2">
										<el-input type="text" clearable v-model="formData.printNum"></el-input>
									</td>
									<td class="table-cell required">
										<div class="static-content-item">印章类别</div>
									</td>
									<td colspan="2">
										<el-select v-model="formData.printType" placeholder="" multiple>
											<el-option value="公章"></el-option>
											<el-option value="合同章"></el-option>
											<el-option value="法人章"></el-option>
											<el-option value="其他(请备注)"></el-option>
										</el-select>
									</td>
									<td class="table-cell required">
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
									<td class="table-cell required">
										<div class="static-content-item">用印要求</div>
									</td>
									<td colspan="7">
										<el-input type="text" clearable v-model="formData.printAsk"></el-input>
									</td>
								</tr>
								<tr>
									<td class="table-cell" :class="formData.htMainType == '总部' ? 'required' : ''">
										<div class="static-content-item">用印备注</div>
									</td>
									<td colspan="7">
										<el-input
											type="textarea"
											rows="3"
											placeholder="总部各设计院及各部门零星合作项目，需注明零星合作方的姓名。不注明则统一视为自营项目"
											clearable
											v-model="formData.printMemo"
										></el-input>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
				<div v-if="formData.htActionType != '合同号预定'">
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
											<el-radio label="到付至分公司">到付至分公司</el-radio>
											<el-radio label="到付至其他地址">到付至其他地址</el-radio>
											<el-radio label="寄付至其他地址">寄付至其他地址</el-radio>
										</el-radio-group>
										<div class="text-red-500" style="position: absolute; top: 7.5px; right: 10px">
											{{ messageFmt(formData.logisticsType) }}
										</div>
									</td>
								</tr>
								<tr>
									<td class="table-cell">
										<div class="static-content-item">寄件人信息</div>
									</td>
									<td colspan="7">
										<el-input type="text" clearable v-model="formData.senderInfo"></el-input>
									</td>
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
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup name="levelStartTaskForm">
	import tool from '@/utils/tool'
	import projectApi from '@/api/info/projectApi'
	import { projectOptions } from '@/utils/argConstants'
	import hetongApi from '@/api/crm/hetongApi'
	import processApi from '@/api/flw/processApi'
	import { processStatus } from '@/utils/constants'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import partnerApi from '@/api/info/partnerApi'
	import { processCopy } from '@/utils/index'

	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({
		sn: ''
	})
	let formDataFmt = ref({})
	const selsetList = ref()
	async function remoteMethod(query) {
		const ret = await projectApi.page({
			searchKey: query,
			size: 20,
			current: 1
		})
		if (ret.code == 200) {
			nextTick(() => {
				selsetList.value = ret.data.records
					.filter((v) => v.status == processStatus.COMPLETED)
					.map((item) => ({
						label: item.name,
						value: item
					}))
			})
		}
	}
	const XnNewUploadRef = ref()
	function setItems(item) {
		nextTick(() => {
			XnNewUploadRef.value.firstWatchFlag = true
			formData.value.bizProjectName = item.name
			formData.value.bizProjectId = item.id
			formData.value.bizSn = item.sn
			formData.value.isHead = item.isHead == 1 ? '总部' : item.isHead == 2 ? '分公司' : '其他'
			formData.value.head = item.head
			formData.value.industryClassification = item.industryClassification
			formData.value.type = item.type
			formData.value.attachment = item.attachment
			formData.value.areaLeaderId = item.areaLeaderId
		})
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
					formData.value.printType =
						formData.value.printType && formData.value.printType.length > 0 ? formData.value.printType.split(',') : []
				})
			}
		},
		{ deep: true, immediate: true }
	)
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			if (formDataFmt.value.htActionType != '修订') {
				formDataFmt.value.processInstanceId = value
				const ret = isDisabled.value ? await hetongApi.edit(formDataFmt.value) : await hetongApi.add(formDataFmt.value)
				if (ret.code == 200) {
					resolve()
				} else {
					// await processApi.processEnd([{ id: value }])
					await processCopy(isDisabled.value, value)
				}
			} else {
				resolve()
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
	//合同查找是否有重复的
	function handleCheck() {
		return new Promise(async (resolve, reject) => {
			try {
				if (!isDisabled.value && formData.value.projectName) {
					const ret = await hetongApi.checkName({ projectName: formData.value.projectName })
					if (ret.code == 200 && ret.data) {
						Swall('error', '该合同名称已经存在！')
						reject()
					}
				}
				resolve()
			} catch (error) {
				reject(error)
			}
		})
	}
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			// 这里调用自己的api接口，完了成功后记得resolve()
			let checkArrary = [
				'bidAttaches',
				'bizProjectName',
				'htMainType',
				'projectName',
				'companyOrDepartment',
				'owner',
				'printNum',
				'printType',
				'printMain',
				'secondLevel',
				'printAsk',
				'actionOwner'
			]
			if (formData.value.htActionType != '合同号预定') {
				checkArrary.push(
					'isOnline',
					'counterparty',
					'secondparty',
					'htActionType',
					'note',
					'contractAmount',
					'sumAmount'
				)
			}
			if (formData.value.head != '直接委托') {
				checkArrary.push('attachment')
			}
			if (formData.value.htActionType == '修订') {
				checkArrary.push('htEditMemo', 'sourceSn')
			}
			if (formData.value.htMainType == '总部') {
				checkArrary.push('printMemo')
			}
			if (formData.value.htActionType != '修订') {
				await handleCheck()
			}
			tool.checkRequired(checkArrary, formData.value)
			formData.value.htstatus = '进行中'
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
	onBeforeMount(() => {
		nextTick(async () => {
			await getPartnerList()
			remoteMethod()
			formData.value.printDate = formData.value.printDate ?? moment().format('YYYY-MM-DD')
			formData.value.secondLevel = formData.value.secondLevel ?? ''
			formData.value.logisticsType = formData.value.logisticsType ?? '到付至分公司'
			// formData.value.htActionType = formData.value.htActionType ?? '新增'
			formData.value.isOnline = formData.value.isOnline ?? '否'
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
