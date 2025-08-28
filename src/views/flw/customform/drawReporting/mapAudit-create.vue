<template>
	<JkFormArea type="flow" title="工程设计校审单" :formData="formData">
		<h4>本次操作类型 ActionType</h4>
		<JkForm>
			<tr>
				<JkFormItem label="本专业意见" :required="isDisabledObj.submit">
					<el-radio-group
						v-model="formData.isChutu"
						:disabled="isDisabledObj.approve || userRole != 'chief'"
						size="small"
					>
						<el-radio label="是">通过 </el-radio>
						<el-radio label="否">设计师修改</el-radio>
					</el-radio-group>
				</JkFormItem>
				<JkFormItem label="申请人单位" required>
					<el-radio-group v-model="formData.htMainType" size="small" :disabled="isDisabled">
						<el-radio label="总部"> </el-radio>
						<el-radio label="分公司"> </el-radio>
						<el-radio label="零星"> </el-radio>
					</el-radio-group>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>基本信息 Basic Information</h4>
		<el-form :disabled="isDisabled">
			<JkForm>
				<tr>
					<JkFormItem label="项目名称" required colspan="5">
						<el-input type="text" disabled clearable v-model="formData.projectName"></el-input>
					</JkFormItem>
					<JkFormItem label="图审受理号">
						<el-input type="text" disabled clearable v-model="formData.crNo"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="项目来源">
						<el-input type="text" disabled clearable v-model="formData.companyOrDepartment"></el-input>
					</JkFormItem>
					<JkFormItem label="设计阶段">
						<el-input type="text" disabled clearable v-model="formData.designStage"></el-input>
					</JkFormItem>
					<JkFormItem label="设计人" :required="formData.htMainType != '零星'">
						<el-select v-model="formData.designer" disabled clearable filterable value-key="id" style="width: 100%">
							<el-option
								v-for="item in allUserList"
								filterable
								value-key="id"
								:key="item.id"
								:label="`${item.name} - ${item.positionName}`"
								:value="item.id"
							>
							</el-option>
						</el-select>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="校审专业" required>
						<el-select
							placeholder=""
							value-key="id"
							clearable
							filterable
							v-model="formData.majorName"
							@change="setLeaderOptions"
							style="width: 100%"
						>
							<el-option
								v-for="(item, index) in majorOptions"
								:key="index"
								:label="item.majorName"
								:value="item"
							></el-option>
						</el-select>
					</JkFormItem>
					<JkFormItem label="校审人" required>
						<el-select
							placeholder="请先选择校审专业"
							value-key="id"
							clearable
							filterable
							v-model="formData.readerName"
							@change="setReaderItem"
							style="width: 100%"
						>
							<el-option
								v-for="(item, index) in leaderOptions"
								:key="index"
								:label="item.userName"
								:value="item"
							></el-option>
						</el-select>
					</JkFormItem>
					<JkFormItem label="校审等级">
						<el-select v-model="formData.grade" :disabled="isDisabledObj.both" placeholder="">
							<el-option value="校审"></el-option>
							<el-option value="审核"></el-option>
							<el-option value="审定"></el-option>
						</el-select>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="送审图">
						<XnNewUpload v-model="formData.reviewAttachments"></XnNewUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="备注">
						<el-input type="textarea" clearable v-model="formData.remark" rows="3"></el-input>
					</JkFormItem>
				</tr>
			</JkForm>
		</el-form>
		<!-- 校审记录 start -->
		<div flex="main:justify">
			<h4>
				校审记录 Tender Information
				<el-tag v-if="formData.businessKey" style="cursor: pointer; margin-left: 10px" @click="doPaste">
					复制链接
				</el-tag>
			</h4>
			<p>
				<el-button v-if="userRole == 'chief' && !isMonitor" type="primary" size="default" @click="chiefNew">
					添加
				</el-button>
			</p>
		</div>
		<div v-show="formData.businessKey">
			<JkNewTable
				class="tableArea mb-4"
				size="default"
				v-model="bizAuditListsDetailsList"
				:columns="Columns"
			></JkNewTable>
		</div>
	</JkFormArea>
</template>

<script setup name="levelStartTaskForm">
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import drawingApi from '@/api/info/drawingApi'
	import auditApi from '@/api/info/auditApi'
	import processApi from '@/api/flw/processApi'
	import {
		addAuditListsDetails,
		getAuditInfo,
		getMajorListPage,
		updateAuditListsDetails,
		getAuditCode
	} from '@/api/yun/jiaoshen'
	import { getFileById } from '@/api/upload'
	import _ from 'lodash'
	import useClipboard from 'vue-clipboard3'
	import { useAuditColumn } from '@/views/mapAudit/useAuditColumn'
	import { processCopy } from '@/utils/index'

	// 所有用户
	const allUserList = ref(tool.data.get('allUserList'))
	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({
		sn: '',
		originator: '', // 发起人
		isChutu: ''
	})
	async function getDrawingDetail(id) {
		const ret = await drawingApi.detail({
			id
		})
		console.log('ret', ret)
		if (ret.code == 200) {
			nextTick(() => {
				formData.value.projectName = ret.data.projectName
				formData.value.crNo = ret.data.sn
				// 项目来源
				formData.value.partnerType = ret.data.partnerType
				formData.value.companyOrDepartment = ret.data.companyOrDepartment

				formData.value.designStage = ret.data.designStage
				formData.value.designer = ret.data.designer
				formData.value.reviewId = ret.data.id

				formData.value.reviewAttachments = ret.data.reviewAttachments
				if (!isDisabled.value) {
					formData.value.remark = ret.data.remark
				}
			})
		}
	}
	function resetType() {
		nextTick(() => {
			formData.value.type = []
		})
	}
	// ------------- 校审记录 start -------------
	// 复制链接
	const code = ref('')
	const { toClipboard } = useClipboard()
	const doPaste = async () => {
		const ret = await getAuditCode({ id: formData.value.businessKey })
		if (ret.code === 200) {
			code.value = ret.data
			const text = tool.getHost() + '/mapAudit?auditId=' + formData.value.businessKey + '&code=' + code.value
			try {
				await toClipboard(text)
				Swall('success', '复制成功')
			} catch (e) {
				Swall('error', '复制失败')
			}
		} else {
			Swall('error', '复制链接失败')
		}
	}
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
	// 判断是否禁用
	const isDisabled = ref()
	console.log(props.buttonInfo, 'props.buttonInfo')
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})
	const isMonitor = !props.buttonInfo.length
	// 图审
	const bizChartReviews = ref({})
	// 校审专业
	const bizAuditLists = ref({})
	const bizAuditListsDetailsList = ref([])
	const auditListLength = ref(0)
	const formAudit = ref({
		id: '',
		content: '',
		auditAttachments: '',
		reviseAttachments: ''
	})
	const editType = ref('')
	const editIndex = ref(null)
	const { Columns } = useAuditColumn({ editType, editIndex, formAudit, dbClickCell, auditBlur })
	// 获取校审记录
	const getJiaoshen = async () => {
		if (formData.value.businessKey) {
			let params = {
				id: formData.value.businessKey,
				userType: 0
			}
			const ret = await getAuditInfo(params)
			if (ret.code === 200) {
				bizChartReviews.value = { ...ret.data.bizChartReviews }
				bizAuditLists.value = { ...ret.data.bizAuditLists }
				bizAuditListsDetailsList.value = ret.data.bizAuditListsDetailsList.map(async (item) => {
					// 登录用户
					let attachmentsArr = []
					let reviseAttachmentsArr = []

					// 获取附件信息
					if (item.auditAttachments) {
						const resp = await getFileById({ ids: item.auditAttachments })
						if (resp.code === 200) {
							if (resp.data.length) {
								attachmentsArr = resp.data
							}
						}
					}
					if (item.reviseAttachments) {
						const resp = await getFileById({ ids: item.reviseAttachments })
						if (resp.code === 200) {
							if (resp.data.length) {
								reviseAttachmentsArr = resp.data
							}
						}
					}
					item.attachmentsArr = attachmentsArr
					item.reviseAttachmentsArr = reviseAttachmentsArr
					return item
				})
				bizAuditListsDetailsList.value = await Promise.all(bizAuditListsDetailsList.value)
				auditListLength.value = bizAuditListsDetailsList.value.length
			} else {
				Swall('error', ret.msg)
			}
		}
	}
	const userRole = ref('')
	const recordLast = ref({})
	const disabledReply = ref(true)
	const getUserRole = async () => {
		if (userInfo.value && userInfo.value.orgName) {
			// 助理
			if (
				userInfo.value.orgName === '技术质量中心' &&
				(userInfo.value.positionName === '助理' || userInfo.value.positionName === '集团管培生')
			) {
				userRole.value = 'assistant'
			}
			// 分公司
			if (userInfo.value.category == 'PARTNER') {
				userRole.value = 'designer'
			}

			// 总工
			if (userInfo.value.id === formData.value.reader || userInfo.value.name === formData.value.reader) {
				userRole.value = 'chief'
			}

			// 生产院
			if (
				userInfo.value.category == 'DEPT' &&
				userInfo.value.orgName != '技术质量中心' &&
				userInfo.value.id != formData.value.reader
			) {
				userRole.value = 'designer'
			}
			if (userInfo.value.name === '冷磊') {
				// userRole.value = 'assistant'
			}
			// 单页是否可以输入
			if (bizAuditListsDetailsList.value && bizAuditListsDetailsList.value.length) {
				recordLast.value = bizAuditListsDetailsList.value[bizAuditListsDetailsList.value.length - 1]

				if (userRole.value === 'chief' && recordLast.value.condition) {
					disabledReply.value = false
				}
			} else {
				if (userRole.value === 'chief') {
					disabledReply.value = false
				}
			}
		}
	}
	function setReaderItem(item) {
		formData.value.reader = item.userId
		formData.value.readerName = item.userName
	}
	// 助理,总工双击单元格
	const editStatus = ref(false)
	function dbClickCell(record, type, index) {
		if (isMonitor) return
		console.log('dbc', [userRole.value, type, index])
		editType.value = ''
		// 初始化 editIndex
		editIndex.value = null
		editStatus.value = false
		if (userRole.value === 'assistant') {
			editIndex.value = index
			editStatus.value = true
			disabledReply.value = false
			if (type === 'chief') {
				formAudit.value = {
					id: record.id,
					content: record.opinion,
					auditAttachments: record.auditAttachments
				}
			} else if (type === 'designer') {
				formAudit.value = {
					id: record.id,
					content: record.condition,
					reviseAttachments: record.reviseAttachments
				}
			}
		}
		if (userRole.value === 'chief') {
			if (type === 'chief') {
				editType.value = type
				editIndex.value = index
				editStatus.value = true

				formAudit.value = {
					id: record.id,
					content: record.opinion,
					auditAttachments: record.auditAttachments
				}
			}
		}

		if (userRole.value === 'designer') {
			if (type === 'designer') {
				editType.value = type
				editIndex.value = index
				editStatus.value = true

				formAudit.value = {
					id: record.id,
					content: record.condition,
					auditAttachments: record.reviseAttachments
				}
			}
		}
	}
	// 总工新增校审处理
	const editNew = ref(false)
	const chiefNew = async () => {
		if (Object.keys(recordLast.value).length && !recordLast.value.condition && !recordLast.value.reviseAttachments) {
			Swall('error', '需要设计师回复后，才能填写新的意见')
			return
		}
		if (userRole.value === 'chief' || userRole.value === 'assistant') {
			if (auditListLength.value === bizAuditListsDetailsList.value.length) {
				bizAuditListsDetailsList.value.push({})
			}
			editNew.value = true
			editStatus.value = true
			editType.value = 'chief'
			editIndex.value = auditListLength.value
			formAudit.value = {
				id: '',
				content: '',
				auditAttachments: '',
				reviseAttachments: ''
			}
		}
	}
	// 操作校审动态表单
	const auditEdit = async () => {
		submitAudit()
	}
	const auditCancel = async () => {
		editStatus.value = false
		editIndex.value = null
	}
	function auditBlur() {
		submitAudit()
	}
	// 提交校审记录
	const submitAudit = async () => {
		// 总工填写
		if (userRole.value === 'chief') {
			// 总共内容非空

			let data = {
				auditId: formData.value.businessKey,
				opinion: formAudit.value.content,
				auditAttachments: formAudit.value.auditAttachments
			}
			let ret
			if (formAudit.value.id) {
				data.id = formAudit.value.id
				ret = await updateAuditListsDetails(data)
			} else {
				// 新增时不能填空内容
				if (formAudit.value.content || formAudit.value.auditAttachments) {
					ret = await addAuditListsDetails(data)
				}
			}
			if (ret && ret.code === 200) {
				// Swall('success', '提交校审意见成功')
				disabledReply.value = true
			} else {
				// Swall('error', ret.msg)
				return
			}
		}

		// 设计师编辑
		if (userRole.value === 'designer') {
			let data = {
				auditId: formData.value.businessKey,
				id: formAudit.value.id,
				condition: formAudit.value.content,
				reviseAttachments: formAudit.value.reviseAttachments
			}

			const ret = await updateAuditListsDetails(data)
			if (ret && ret.code === 200) {
				// Swall('success', '提交校审意见成功')
				disabledReply.value = true
				editIndex.value = null
			} else {
				// Swall('error', ret.msg)
				return
			}
		}

		// 助理编辑
		if (userRole.value === 'assistant') {
			let data = {
				auditId: formData.value.businessKey,
				id: formAudit.value.id
			}
			// 判断编辑的是总工还是设计师
			if (editType.value === 'chief') {
				data.opinion = formAudit.value.content
				data.auditAttachments = formAudit.value.auditAttachments
			} else if (editType.value === 'designer') {
				data.condition = formAudit.value.content
				data.reviseAttachments = formAudit.value.reviseAttachments
			}

			let resp
			if (formAudit.value.id) {
				resp = await updateAuditListsDetails(data)
			} else {
				// 新增时不能填空内容
				if (formAudit.value.content || formAudit.value.auditAttachments) {
					resp = await addAuditListsDetails(data)
				}
			}
			if (resp && resp.code === 200) {
				// Swall('success', '提交校审意见成功')
				disabledReply.value = true
			} else {
				// Swall('error', resp.msg)
				return
			}
		}

		// 提交后获取新记录列表
		auditCancel()
		await getJiaoshen()
		formAudit.value.content = ''
	}
	// ------------- 校审记录 end -------------
	// ------------------------------------------------------业务固定模板结束-------------------------------------------------------
	// ------------------------------------------------------流程固定模板开始-------------------------------------------------------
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
	//增加或者修改业务表:新增时为isDisabled：false，修改时isDisabled：true
	async function handelBusiness(value) {
		// 校审记录编辑状态
		if (editStatus.value) {
			submitAudit()
			editStatus.value = false
		}
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			const ret = isDisabled.value ? await auditApi.edit(formData.value) : await auditApi.add(formData.value)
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
		console.log('init', formData.value)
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
			// 这里调用自己的api接口，完了成功后记得resolve()
			if (!formData.value.profession || !formData.value.reader) {
				Swall('error', '请补全校审专业和校审人')
				return
			}
			// 本专业意见，只能总工选择
			// 助理发起时，该值为空
			if (userRole.value == 'chief' && !formData.value.isChutu) {
				Swall('error', '请选择本专业意见')
				return
			}
			// 是否需要设计师审核
			if (!formData.value.htMainType) {
				Swall('error', '请选择申请人单位')
				return
			} else {
				if (formData.value.htMainType != '零星') {
					if (!formData.value.designer) {
						Swall('error', '设计师不能为空')
						return
					}
				}
			}
			// submitAudit()
			// 实际情况下这里会被统一网络请求给过滤，能到这肯定是能行的
			resolve(formData.value)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}
	const majorOptions = ref([])
	const leaderOptions = ref([])
	const getMajorOptions = async () => {
		const ret = await getMajorListPage()
		if (ret.code == 200) {
			majorOptions.value = ret.data.records
		}
	}
	function setLeaderOptions(item) {
		formData.value.reader = ''
		formData.value.majorName = item.majorName
		formData.value.profession = item.id
		leaderOptions.value = _.keyBy(majorOptions.value, 'id')[formData.value.profession]?.majorleaders
	}
	onBeforeMount(async () => {
		nextTick(async () => {
			await getMajorOptions()

			if (formData.value.profession) {
				leaderOptions.value = _.keyBy(majorOptions.value, 'id')[formData.value.profession].majorleaders
			}
			formData.value.auditUrl = tool.getHost() + '/mapAudit?auditId=' + formData.value.businessKey

			props.rowData && getDrawingDetail(props.rowData.id)
			if (formData.value.businessKey) {
				await getJiaoshen()
				await getUserRole()
			}
		})
	})
	defineExpose({
		initData,
		getData,
		resetForm,
		handelBusiness
	})
	// ------------------------------------------------------流程固定模板结束-------------------------------------------------------
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(.content) {
		min-height: 66px;
		white-space: pre-line;
	}
	:deep(.attach) {
		margin-top: 4px;
		padding-bottom: 4px;
		cursor: pointer;
		color: var(--el-color-primary);
		&:hover {
			text-decoration: underline;
			color: var(--gold-7);
		}
	}
	:deep(.el-input__inner) {
		height: 39px;
	}
</style>
