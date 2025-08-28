<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>分包合同审批单</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">发起人: {{ formData.applyUser || '--' }}</div>
						<div class="top-area">发起日期: {{ formData.applyTime || '--' }}</div>
						<div class="top-area">流水号:{{ formData.sn || '--' }}</div>
					</div>
				</div>
			</div>
			<div class="pra-line"></div>
			<el-form ref="formRef" size="large" :disabled="isDisabled">
				<h4>本次操作类型 ActionType</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<JkFormItem label="操作类型" required>
									<el-radio-group v-model="formData.htActionType" size="small">
										<el-radio label="新增"> </el-radio>
										<el-radio label="修订"> </el-radio>
										<el-radio label="终止"> </el-radio>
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

							<tr v-if="formData.htMainType == '总部'">
								<JkFormItem label="总部审批人" required>
									<el-select
										value-key="id"
										filterable
										v-model="formData.mainLeader"
										placeholder=""
										clearable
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
							<tr v-if="formData.htActionType == '修订' || formData.htActionType == '终止'">
								<JkFormItem label="备注" required>
									<el-input
										type="textarea"
										rows="3"
										placeholder="请输入修订/终止内容和原因"
										v-model="formData.htEditMemo"
									></el-input>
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
								<JkFormItem label="主合同名称" required>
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
								</JkFormItem>
							</tr>
							<tr>
								<jk-form-item label="主合同编号" colspan="3">
									<el-input
										placeholder="自动带出"
										disabled
										type="text"
										clearable
										v-model="formData.mainContractNo"
									></el-input
								></jk-form-item>
								<jk-form-item label="建科所占金额" colspan="3">
									<el-input
										placeholder="自动带出"
										clearable
										disabled
										resize="none"
										v-model="formData.mainContractAmount"
										><template #append> 元 </template></el-input
									>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="行业分类" colspan="3">
									<el-input
										placeholder="自动带出"
										clearable
										disabled
										resize="none"
										v-model="formData.industryClassification"
									></el-input
								></jk-form-item>
								<jk-form-item label="项目类型" colspan="3">
									<el-input
										placeholder="自动带出"
										clearable
										disabled
										resize="none"
										v-model="formData.bizProjectType"
									></el-input>
								</jk-form-item>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">备注</div>
								</td>

								<td colspan="7">
									<el-input type="textarea" rows="3" placeholder="" v-model="formData.contractMemo"></el-input>
								</td>
							</tr>
							<tr>
								<jk-form-item label="项目承接备忘录审批信息" colspan="7">
									<div class="h-[40px] leading-10 text-blue-400 cursor-pointer">
										<template v-for="(item, index) in prjMouList" :key="index">
											<span class="ml-3" v-if="item.sn" @click="toFlow({ processInstanceId: item.processInstanceId })">
												{{ item.sn }}
											</span>
										</template>
									</div>
								</jk-form-item>
							</tr>
						</tbody>
					</table>
				</div>

				<h4>已有分包信息 PastProject Information</h4>
				<JkNewTable class="tableArea" size="small" v-model="formData.subList" :columns="subColumns"></JkNewTable>
				<JkForm class="tableArea-footer">
					<tr>
						<JkFormItem label="合计">
							<jk-inputmoney v-model="formData.subTotalAmount" numberDisabled />
						</JkFormItem>
					</tr>
				</JkForm>

				<div v-show="formData.htActionType == '修订' || formData.htActionType == '终止'">
					<div flex="">
						<h4>源分包信息 SubProject Information</h4>
						<div class="mt-1 mb-1 text-red-500 ml-3">修订请勾选相应的分包合同，双击可查看详情</div>
					</div>
					<div class="table-container">
						<subView ref="subViewRef" :isShowSelected="true"></subView>
					</div>
				</div>
				<div>
					<h4>基本信息 Basic Information</h4>
					<div class="table-container">
						<table class="table-layout">
							<tbody>
								<tr>
									<JkFormItem label="合同名称" required>
										<el-input type="text" clearable v-model="formData.projectName"></el-input>
									</JkFormItem>
								</tr>
								<tr>
									<JkFormItem label="分包类型" required>
										<el-select v-model="formData.secondLevel" placeholder="">
											<el-option
												v-for="item in projectOptions"
												:key="item.value"
												:label="item.label + '分包'"
												:value="item.label + '分包'"
											></el-option>
										</el-select>
									</JkFormItem>
								</tr>

								<tr>
									<JkFormItem label="甲方名称" required>
										<el-input type="text" clearable v-model="formData.firstparty"></el-input>
									</JkFormItem>
								</tr>
								<tr>
									<JkFormItem label="乙方名称" required>
										<template v-if="formData.secondLevel == '施工分包'">
											<el-select
												value-key="id"
												placeholder=""
												clearable
												style="width: 100%"
												filterable
												v-model="formData.counterparty"
											>
												<el-option
													v-for="(item, index) in subOptions"
													:key="index"
													:label="item.companyName"
													:value="item.companyName"
												></el-option>
											</el-select>
										</template>
										<template v-else>
											<el-input type="text" clearable v-model="formData.counterparty"></el-input>
										</template>
									</JkFormItem>
								</tr>
								<tr>
									<JkFormItem label="丙方名称">
										<el-input type="text" clearable v-model="formData.partyc"></el-input>
									</JkFormItem>
								</tr>
								<tr>
									<JkFormItem label="合同金额" required>
										<a-input-number
											clearable
											placeholder=""
											:controls="false"
											addon-after="元"
											:bordered="false"
											:disabled="isDisabled"
											v-model:value="formData.contractAmount"
										/>
									</JkFormItem>
								</tr>

								<tr>
									<JkFormItem label="费用性质" required>
										<el-radio-group v-model="formData.expenseNature" size="small">
											<el-radio label="1">经营费 </el-radio>
											<el-radio label="2">分包费 </el-radio>
											<el-radio label="3">居间费</el-radio>
											<el-radio label="4">其他 </el-radio>
										</el-radio-group>
									</JkFormItem>
								</tr>

								<tr v-show="formData.expenseNature == 4">
									<JkFormItem label="其他">
										<el-input placeholder="请填写费用性质、用途" v-model="formData.expenseNatureMemo"></el-input>
									</JkFormItem>
								</tr>

								<tr>
									<JkFormItem label="备注">
										<el-input type="textarea" rows="3" placeholder="" v-model="formData.basicMemo"></el-input>
									</JkFormItem>
								</tr>
								<tr>
									<JkFormItem label="附件" required>
										<XnNewUpload v-model="formData.attachments" placeholder="上传分包合同电子档"></XnNewUpload>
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
								<tr>
									<td class="table-cell required">
										<div class="static-content-item required">责任部门</div>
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
									<td class="table-cell">
										<div class="static-content-item" :class="formData.htMainType != '总部' ? 'required' : ''">
											大区经理
										</div>
									</td>
									<td colspan="7">
										<el-select
											value-key=""
											placeholder="分公司选择部门后自动带出，零星可自行更改，总部无需填写"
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
									<td class="table-cell required">
										<div class="static-content-item required">用印份数</div>
									</td>
									<td colspan="2">
										<el-input type="text" clearable v-model="formData.printNum"></el-input>
									</td>
									<td class="table-cell required">
										<div class="static-content-item required">印章类别</div>
									</td>
									<td colspan="2">
										<el-select v-model="formData.printType" placeholder="" multiple>
											<el-option value="公章"></el-option>
											<el-option value="合同章"></el-option>

											<el-option value="其他(请备注)"></el-option>
										</el-select>
									</td>
									<td class="table-cell required">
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
									<td class="table-cell required">
										<div class="static-content-item required">用印要求</div>
									</td>
									<td colspan="7">
										<el-input type="text" clearable v-model="formData.printAsk"></el-input>
									</td>
								</tr>
								<tr>
									<jk-form-item label="用印备注" :required="formData.htMainType == '总部'">
										<el-input
											type="textarea"
											rows="3"
											placeholder="总部各设计院及各部门零星合作项目，需注明零星合作方的姓名。不注明则统一视为自营项目"
											clearable
											v-model="formData.printMemo"
										></el-input
									></jk-form-item>
									<!-- <td class="table-cell" :class="formData.htMainType == '总部' ? 'required' : ''">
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
									</td> -->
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
								<JkFormItem label="代发快递">
									<div style="position: relative">
										<el-radio-group v-model="formData.logisticsType" size="small">
											<el-radio label="到付至分公司"> </el-radio>
											<el-radio label="到付至其他地址"> </el-radio>
											<el-radio label="寄付至其他地址"> </el-radio>
										</el-radio-group>
										<div class="text-red-500" style="position: absolute; top: 7.5px; right: 10px">
											{{ messageFmt(formData.logisticsType) }}
										</div>
									</div>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="寄件人信息">
									<el-input type="text" clearable v-model="formData.senderInfo"></el-input>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="收件人信息">
									<el-input type="text" clearable v-model="formData.recipientInfo"></el-input>
								</JkFormItem>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>
		</div>

		<!-- style="z-index: 9999" -->
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup name="levelStartTaskForm">
	import tool from '@/utils/tool'
	import subcontractApi from '@/api/crm/subcontractApi'
	import { processStatus } from '@/utils/constants'
	import { subNatureOptions } from '@/utils/argConstants'
	import hetongApi from '@/api/crm/hetongApi'
	import processApi from '@/api/flw/processApi'

	import partnerApi from '@/api/info/partnerApi'
	import { useTableColumns } from './useTableColumns'
	import subView from '@/views/agreement/argList/subView.vue'
	import { indexDetailOption } from './index'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import _ from 'lodash'
	import { processCopy } from '@/utils/index'

	const { subColumns } = useTableColumns({ toFlow })

	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	const regionalManagerOptions = tool.dictList('REGIONALLEADER')
	const mainLeaderOptions = ref(tool.data.get('allUserList'))
	const projectOptions = tool.dictList('PROJECTTYPE')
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
	// 已有分包信息
	async function getSubList() {
		const ret = await subcontractApi.page({
			mainContractNo: formData.value.mainContractNo
		})
		if (ret.code == 200) {
			formData.value.subList = ret.data.records
				?.filter((v) => v.status == processStatus.COMPLETED)
				?.map((v) => {
					v.sealDate = v.sealDate && moment(v.sealDate).format('YYYY-MM-DD')
					v.filingDate = v.filingDate && moment(v.filingDate).format('YYYY-MM-DD')
					return v
				})

			formData.value.subTotalAmount = _.sumBy(formData.value.subList, 'contractAmount')
		}
	}

	function setItems(item) {
		nextTick(() => {
			console.log('setitems', item)
			subViewRef.value.getViewTable(item.contractNo)
			formData.value.mainContractNo = item.contractNo
			formData.value.mainContractName = item.projectName
			formData.value.mainContractAmount = item.contractAmount
			formData.value.industryClassification = item.industryClassification
			formData.value.bizProjectType = item.bizProjectType
			formData.value.hetongId = item.id

			formData.value.projectName = item.projectName
			getSubList()
			setPrjMouSn(item.id)
		})
	}

	function changeNature(item) {
		console.log('change', item)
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
			formData.value.regionalManager = item.regionalManager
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
					let tempArr = ['expenseNature']
					tempArr.forEach((item) => {
						if (formData.value[item]) formData.value[item] = String(formData.value[item])
					})
					console.log(formData.value, 'formData.value')
				})
			}
		},
		{ deep: true, immediate: true }
	)
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			if (formDataFmt.value.htActionType != '修订' && formDataFmt.value.htActionType != '终止') {
				formDataFmt.value.processInstanceId = value
				const ret = isDisabled.value
					? await subcontractApi.edit(formDataFmt.value)
					: await subcontractApi.add(formDataFmt.value)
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
	function setMainLeaderItem(item) {
		nextTick(() => {
			formData.value.mainLeaderId = item.id
			formData.value.mainLeader = item.name
		})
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
			let checkArrary = [
				'htActionType',
				'htMainType',
				'actionOwner',
				'projectName',
				'mainContractName',
				'secondLevel',
				'firstparty',
				'counterparty',
				'contractAmount',
				'attachments',
				'companyOrDepartment',
				'owner',
				'printNum',
				'printType',
				'printMain',
				'printAsk'
			]
			if (formData.value.htActionType == '修订' || formData.value.htActionType == '终止') {
				formData.value.selectRow = subViewRef.value.multipleSelection
				checkArrary.push('htEditMemo', 'selectRow')
			}
			if (formData.value.htMainType == '总部') {
				checkArrary.push('mainLeader', 'printMemo')
			} else {
				checkArrary.push('regionalManager')
			}
			// 兼容审批中的流程
			// 先只判断新增时，检查费用性质
			if (!isDisabled.value) {
				checkArrary.push('expenseNature')
			}
			if (formData.value.expenseNature == '4') {
				checkArrary.push('expenseNatureMemo')
			} else {
				formData.value.expenseNatureMemo = ''
			}
			tool.checkRequired(checkArrary, formData.value)
			if (formData.value.secondLevel == '施工分包' && !isDisabled.value) {
				const ret = await subcontractApi.checkSecondName({
					counterparty: formData.value.counterparty,
					hetongId: formData.value.hetongId
				})
				if (ret.code == 200 && ret.data.isExist) {
					let res = await ElMessageBox.alert(
						`分包中疑似已存在相似或完全重复的乙方：${formData.value.counterparty}<br />请与负责分包的人员确认后再申请分包！`,
						'分包疑似重复',
						{
							confirmButtonText: '确定',
							type: 'warning',
							dangerouslyUseHTMLString: true,
							customStyle: {
								'--el-messagebox-width': '550px'
							}
						}
					)
						.then(async () => {
							return true
						})
						.catch(() => {
							return false
						})
					// 验证通过
					if (!res) return
				}
			}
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
	// 施工分包乙方名称
	const subOptions = ref([])
	async function getSubName() {
		let res = await subcontractApi.pageSupplier({
			status: '1'
		})
		if (res.code == 200) {
			subOptions.value = res.data.records
		}
	}

	// 分包信息
	const subViewRef = ref()
	const processDetailRef = ref()
	async function toFlow(row) {
		console.log('toflow', row)
		if (row?.processInstanceId) {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		} else {
			Swall('error', '流程不存在')
		}
	}

	onBeforeMount(() => {
		nextTick(async () => {
			formData.value.indexDetailOption = indexDetailOption
			await getPartnerList()

			queryLazy()
			getSubName()
			if (
				(formData.value.htActionType == '修订' || formData.value.htActionType == '终止') &&
				formData.value.mainContractNo
			) {
				// 回显勾选的分包
				nextTick(async () => {
					await subViewRef.value?.getViewTable(formData.value.mainContractNo)

					if (formData.value.selectRow && formData.value.selectRow.length > 0) {
						if (!Array.isArray(formData.value.selectRow)) {
							formData.value.selectRow = JSON.parse(formData.value.selectRow)
						}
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
			formData.value.printDate = formData.value.printDate ?? moment().format('YYYY-MM-DD')
			formData.value.secondLevel = formData.value.secondLevel ?? ''
			formData.value.logisticsType = formData.value.logisticsType ?? '到付至分公司'

			if (!isDisabled.value) {
				formData.value.subTotalAmount = null
				if (formData.value.mainContractNo) getSubList()
			}
		})
	})
	import prjMouApi from '@/api/info/prjMouApi'
	const prjMouList = ref([])
	async function setPrjMouSn(id) {
		let res = await prjMouApi.getListById({
			hetongId: id
		})
		if (res.code == 200 && res.data.length) {
			prjMouList.value = res.data
		} else {
			prjMouList.value = []
		}
	}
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
