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
				<jk-form>
					<tr>
						<jk-form-item label="操作类型" required>
							<el-radio-group v-model="formData.htActionType" size="small">
								<el-radio label="新增"> </el-radio>
								<el-radio label="修订"> </el-radio>
								<el-radio label="终止"> </el-radio>
								<el-radio label="合同号预定"> </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="申请人单位" required>
							<el-radio-group v-model="formData.htMainType" size="small">
								<el-radio label="总部"> </el-radio>
								<el-radio label="分公司"> </el-radio>
								<el-radio label="零星"> </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="申请人" required>
							<el-input placeholder="请填写实际操作人姓名" v-model="formData.actionOwner"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="合同签订人" :required="formData.htMainType == '总部' || formData.htMainType == '零星'">
							<template v-if="formData.register && !Array.isArray(formData.register)">
								<el-input
									placeholder="该项目的首次引进人，如有请填写姓名，如无则填写无。"
									v-model="formData.register"
								></el-input>
							</template>
							<template v-else>
								<JkUserSelect v-model="formData.register"></JkUserSelect>
							</template>
						</jk-form-item>
					</tr>
					<template v-if="formData.htActionType == '修订' || formData.htActionType == '终止'">
						<tr>
							<jk-form-item label="源合同编号" required>
								<el-input placeholder="请输入需要修订/终止的源合同流水号" v-model="formData.sourceSn"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="备注" required>
								<el-input
									type="textarea"
									rows="3"
									placeholder="请输入修订/终止内容和原因"
									v-model="formData.htEditMemo"
								></el-input>
							</jk-form-item>
						</tr>
					</template>
				</jk-form>

				<h4>关联立项信息 Related Project Information(若旧项目选择未立项，请在基本信息中附件补充原合同附件信息)</h4>
				<jk-form>
					<tr>
						<jk-form-item label="是否立项" required>
							<el-radio-group v-model="formData.timeType" size="small">
								<el-radio label="已立项"> </el-radio>
								<el-radio label="未立项"> </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="立项名称" :required="formData.timeType == '已立项'" colspan="5">
							<el-select
								remote
								filterable
								clearable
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
						</jk-form-item>
						<jk-form-item label="项目编号" colspan="1">
							<el-input disabled type="text" clearable v-model="formData.bizSn"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="立项主体" colspan="5">
							<el-input disabled type="text" clearable v-model="formData.isHead"></el-input>
						</jk-form-item>
						<jk-form-item label="项目来源" colspan="2">
							<el-input disabled type="text" clearable v-model="formData.head"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="行业分类" colspan="7">
							<el-input disabled type="text" clearable v-model="formData.industryClassification"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="项目类型" colspan="7">
							<el-input disabled type="text" clearable v-model="formData.type"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="项目开拓部门" colspan="7">
							<el-input disabled type="text" clearable v-model="formData.manageDept"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="是否联合体">
							<el-input disabled type="text" clearable v-model="formData.isConsortium"></el-input>
						</jk-form-item>
						<jk-form-item label="是否EPC">
							<el-input disabled type="text" clearable v-model="formData.isEpc"></el-input>
						</jk-form-item>
						<jk-form-item label="是否牵头">
							<el-input disabled type="text" clearable v-model="formData.isLead"></el-input>
						</jk-form-item>
						<jk-form-item label="是否EPC+F">
							<el-input disabled type="text" clearable v-model="formData.isEpcf"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="建设地点" colspan="7">
							<el-input disabled type="text" clearable v-model="formData.location"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="所属大区" colspan="7">
							<el-input disabled type="text" clearable v-model="formData.region"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item
							label="相关附件"
							:required="formData.head != '直接委托' && formData.timeType == '已立项'"
							colspan="7"
						>
							<XnNewUpload :disabled="true" v-model="formData.attachment" ref="XnNewUploadRef"></XnNewUpload>
						</jk-form-item>
					</tr>
				</jk-form>

				<div>
					<h4>基本信息 Basic Information</h4>
					<jk-form>
						<tr>
							<jk-form-item label="电子合同" required colspan="7">
								<div style="position: relative">
									<el-radio-group v-model="formData.isOnline" size="small">
										<el-radio label="否"> </el-radio>
										<el-radio label="是"> </el-radio>
									</el-radio-group>
									<div class="text-red-500" style="position: absolute; top: 7.5px; left: 110px">
										电子合同仅用于各类电子合同签订平台，无须纸质盖章
									</div>
								</div>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="合同名称" required colspan="7">
								<el-input type="text" clearable v-model="formData.projectName"></el-input>
							</jk-form-item>
						</tr>
						<!-- <tr>
							<jk-form-item label="项目类型" required colspan="7">
								<el-select v-model="formData.secondLevel" placeholder="" multiple>
									<el-option
										v-for="item in projectOptions"
										:key="item.value"
										:label="item.label"
										:value="item.label"
									></el-option>
								</el-select>
							</jk-form-item>
						</tr> -->
						<template v-if="formData.htActionType != '合同号预定'">
							<tr>
								<jk-form-item label="甲方名称" required colspan="7">
									<el-input type="text" clearable v-model="formData.counterparty"></el-input>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="乙方名称" required colspan="7">
									<el-input type="text" clearable v-model="formData.secondparty"></el-input>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="丙方名称" colspan="7">
									<el-input type="text" clearable v-model="formData.partyc"></el-input>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="合同总金额" required>
									<a-input-number
										:controls="false"
										clearable
										addon-after="元"
										:bordered="false"
										:disabled="isDisabled"
										v-model:value="formData.sumAmount"
									/>
								</jk-form-item>
								<jk-form-item label="合同类型" :required="formData.htActionType != '合同号预定'">
									<el-select v-model="formData.contractType" placeholder="请选择">
										<el-option value="固定总价合同"></el-option>
										<el-option value="固定单价合同"></el-option>
									</el-select>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="建科所占额" required colspan="7">
									<a-input-number
										clearable
										placeholder="请输入建科所占合同金额，如果是费率合同，请填写预估合同额"
										:controls="false"
										addon-after="元"
										:bordered="false"
										:disabled="isDisabled"
										v-model:value="formData.contractAmount"
									/>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="质量保证金" colspan="7">
									<a-input-number
										clearable
										placeholder="请输入"
										:controls="false"
										addon-after="元"
										:bordered="false"
										:disabled="isDisabled"
										v-model:value="formData.qualityBondAmount"
									/>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="项目概况" required colspan="7">
									<el-input
										type="textarea"
										placeholder="请填写项目概况（投资额、建设规模等）"
										rows="3"
										clearable
										v-model="formData.note"
									></el-input>
								</jk-form-item>
							</tr>
						</template>
						<tr>
							<jk-form-item label="附件" required colspan="7">
								<XnNewUpload v-model="formData.attachments"></XnNewUpload>
							</jk-form-item>
						</tr>
					</jk-form>

					<h3 class="text-red-500">
						一：合同新增：需上传合同附件，中标通知书及联合体协议（如果有）<br />
						二：合同修订：需上传合同附件<br />
						三：合同终止：若合同乙方盖章，甲方未盖章，需上传甲方说明（盖章）以及负责人情况说明（签字）；若双方已盖章，需上传终止协议。<br />
						四：合同号预定：需上传其中之一：1.中标通知书或中标公示；2.项目委托书（甲方开具）；3.负责人承诺函（负责人签字盖章）
					</h3>
				</div>

				<div>
					<h4>用印信息 Printing information</h4>
					<jk-form>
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
							<jk-form-item label="责任部门" required colspan="2">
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
							</jk-form-item>
							<jk-form-item label="责任人" required colspan="2">
								<el-input type="text" clearable v-model="formData.owner"></el-input>
							</jk-form-item>
							<jk-form-item label="用印日期" required colspan="2">
								<el-input type="text" clearable v-model="formData.printDate"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="用印份数" required colspan="2">
								<el-input-number :controls="false" placeholder="" v-model="formData.printNum"></el-input-number>
							</jk-form-item>
							<jk-form-item label="印章类别" required colspan="2">
								<el-select v-model="formData.printType" placeholder="" multiple>
									<el-option value="公章"></el-option>
									<el-option value="合同章"></el-option>
									<el-option value="法人章"></el-option>
									<el-option value="其他(请备注)"></el-option>
								</el-select>
							</jk-form-item>
							<jk-form-item label="印章主体" required colspan="2">
								<el-select v-model="formData.printMain" placeholder="">
									<el-option value="建科国际"></el-option>
									<el-option value="归属分公司"></el-option>
									<el-option value="个人"></el-option>
									<el-option value="其他请备注"></el-option>
								</el-select>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="用印要求" required colspan="7">
								<el-input type="text" clearable v-model="formData.printAsk"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="用印备注" :required="formData.htMainType == '总部'" colspan="7">
								<el-input
									type="textarea"
									rows="3"
									placeholder="总部各设计院及各部门零星合作项目，需注明零星合作方的姓名。不注明则统一视为自营项目"
									clearable
									v-model="formData.printMemo"
								></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
				</div>
				<div v-if="formData.htActionType != '合同号预定'">
					<h4>物流信息 Logistics information</h4>
					<jk-form>
						<tr>
							<jk-form-item label="代发快递" colspan="7">
								<div style="position: relative">
									<el-radio-group v-model="formData.logisticsType" size="small">
										<el-radio label="到付至分公司">到付至分公司</el-radio>
										<el-radio label="到付至其他地址">到付至其他地址</el-radio>
										<el-radio label="寄付至其他地址">寄付至其他地址</el-radio>
									</el-radio-group>
									<div class="text-red-500" style="position: absolute; top: 7.5px; right: 10px">
										{{ messageFmt(formData.logisticsType) }}
									</div>
								</div>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="寄件人信息" colspan="7">
								<el-input type="text" clearable v-model="formData.senderInfo"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="收件人信息" colspan="7">
								<el-input type="text" clearable v-model="formData.recipientInfo"></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
				</div>
				<h4>自选审批人</h4>
				<jk-form>
					<tr>
						<jk-form-item
							:label="
								formData.htMainType == '分公司'
									? '所辖区域经理'
									: formData.htMainType == '零星'
									? '所辖区域经理或者直属主管'
									: '直属主管'
							"
							required
						>
							<JkUserSelect v-model="formData.auditor"></JkUserSelect>
						</jk-form-item>
					</tr>
				</jk-form>
			</el-form>
		</div>
	</div>
</template>

<script setup name="levelStartTaskForm">
	import tool from '@/utils/tool'
	import projectApi from '@/api/info/projectApi'
	import hetongApi from '@/api/crm/hetongApi'
	import processApi from '@/api/flw/processApi'
	import { processStatus } from '@/utils/constants'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import partnerApi from '@/api/info/partnerApi'
	import { indexDetailOption } from './index'
	import { processCopy } from '@/utils/index'

	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	const projectOptions = tool.dictList('PROJECTTYPE')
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
			formData.value.isEpc = item.isEpc == 1 ? '是' : '否'
			formData.value.isLead = item.isLead == 1 ? '是' : '否'
			formData.value.isEpcf = item.isEpcf == 1 ? '是' : '否'
			formData.value.isConsortium = item.isConsortium == 1 ? '是' : '否'
			formData.value.location = item.location
			formData.value.manageDept = item.manageDept
			formData.value.region = item.region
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
					// formData.value.auditor = formData.value.auditor ? JSON.parse(formData.value.auditor) : []
				})
			}
		},
		{ deep: true, immediate: true }
	)
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			if (formDataFmt.value.htActionType != '修订' && formDataFmt.value.htActionType != '终止') {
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
				'htMainType',
				'timeType',
				'projectName',
				'companyOrDepartment',
				'owner',
				'printNum',
				'printType',
				'printMain',
				'printAsk',
				// 'sealName',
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

			if (formData.value.timeType == '已立项') {
				if (formData.value.head != '直接委托') {
					checkArrary.push('attachment')
				}
				checkArrary.push('bizProjectName')
			}
			if (formData.value.htActionType == '修订' || formData.value.htActionType == '终止') {
				checkArrary.push('htEditMemo', 'sourceSn')
			}
			if (formData.value.htMainType == '总部') {
				checkArrary.push('printMemo')
			}
			if (formData.value.htActionType != '修订' && formData.value.htActionType != '终止') {
				await handleCheck()
			}

			if (
				(formData.value.htMainType == '总部' || formData.value.htMainType == '零星') &&
				!isDisabled.value
			) {
				checkArrary.push('register')
			}

			// 发起时校验合同类型，不影响审批中的流程
			if (!isDisabled.value && formData.value.htActionType != '合同号预定') checkArrary.push('contractType')

			tool.checkRequired(checkArrary, formData.value)
			if (!isDisabled.value) {
				tool.checkRequired(['auditor'], formData.value)
			}
			formData.value.htstatus = '进行中'
			formDataFmt.value = { ...formData.value }
			formDataFmt.value.printType = formData.value?.printType?.length > 0 ? formData.value.printType.join(',') : null

			if (!formDataFmt.value.type) formDataFmt.value.type = ' '
			if (Array.isArray(formData.value.auditor) && formDataFmt.value.auditor.length > 0) {
				formDataFmt.value.auditorIds = formData.value.auditor.map((v) => v.id).join(',')
				formDataFmt.value.auditor = JSON.stringify(formData.value.auditor)
			}
			if (Array.isArray(formData.value.register) && formDataFmt.value.register.length > 0) {
				formDataFmt.value.registerIds = formData.value.register.map((v) => v.id).join(',')
				formDataFmt.value.register = JSON.stringify(formData.value.register)
			}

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
			if (!formData.value.timeType) {
				formData.value.timeType = '已立项'
			}
			formData.value.indexDetailOption = indexDetailOption
			await getPartnerList()
			await getSealList()
			remoteMethod()
			formData.value.printDate = formData.value.printDate ?? moment().format('YYYY-MM-DD')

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
