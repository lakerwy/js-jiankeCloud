<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>工程设计校审单</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">发起人: {{ formData.applyUser || '--' }}</div>
						<div class="top-area">发起日期: {{ formData.applyTime || '--' }}</div>
						<div class="top-area">SN:{{ formData.sn || '--' }}</div>
					</div>
				</div>
			</div>
			<div class="pra-line"></div>
			<h4>本次操作类型 ActionType</h4>

			<div class="table-container">
				<table class="table-layout">
					<tbody>
						<tr>
							<td class="table-cell" :class="{ required: isDisabledObj.submit }" style="width: 140px">
								<div class="static-content-item pl-2">本专业意见</div>
							</td>
							<td>
								<el-radio-group
									v-model="formData.isChutu"
									:disabled="isDisabledObj.approve || userRole != 'chief'"
									size="small"
								>
									<el-radio label="是">通过 </el-radio>
									<el-radio label="否">设计师修改</el-radio>
								</el-radio-group>
							</td>
						</tr>

						<tr>
							<td class="table-cell required">
								<div class="static-content-item pl-2">申请人单位</div>
							</td>
							<td colspan="7">
								<el-radio-group v-model="formData.htMainType" size="small" :disabled="isDisabled">
									<el-radio label="总部"> </el-radio>
									<el-radio label="分公司"> </el-radio>
									<el-radio label="零星"> </el-radio>
								</el-radio-group>
							</td>
						</tr>
					</tbody>
				</table>
			</div>

			<h4>基本信息 Basic Information</h4>
			<el-form
				ref="vForm"
				label-position="top"
				v-model="formData"
				label-width="80px"
				size="large"
				:disabled="isDisabled"
			>
				<!-- rowspan="1" colspan="1" -->
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item">项目名称</div>
								</td>
								<td colspan="5">
									<el-input type="text" disabled clearable v-model="formData.projectName"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">图审受理号</div>
								</td>
								<td colspan="2">
									<el-input type="text" disabled clearable v-model="formData.crNo"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">项目来源</div>
								</td>
								<td colspan="2">
									<el-input type="text" disabled clearable v-model="formData.companyOrDepartment"></el-input>
								</td>

								<td class="table-cell">
									<div class="static-content-item">设计阶段</div>
								</td>
								<td colspan="2">
									<el-input type="text" disabled clearable v-model="formData.designStage"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item" :class="formData.htMainType != '零星' ? 'required' : ''">设计人</div>
								</td>
								<td colspan="2">
									<!-- <el-input type="text" disabled clearable v-model="formData.designer"></el-input> -->
									<el-select
										v-model="formData.designer"
										disabled
										clearable
										filterable
										value-key="id"
										style="width: 100%"
									>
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
								</td>
							</tr>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item">校审专业</div>
								</td>
								<td colspan="2">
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
								</td>

								<td class="table-cell required">
									<div class="static-content-item">校审人</div>
								</td>
								<td colspan="2">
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
								</td>
								<td class="table-cell">
									<div class="static-content-item">校审等级</div>
								</td>
								<td colspan="2">
									<el-form>
										<el-select v-model="formData.grade" :disabled="isDisabledObj.both" placeholder="">
											<el-option value="校审"></el-option>
											<el-option value="审核"></el-option>
											<el-option value="审定"></el-option>
										</el-select>
									</el-form>
								</td>
							</tr>

							<tr class="reviewAttachmentsBox">
								<td class="table-cell">
									<div class="static-content-item">送审图</div>
								</td>

								<td colspan="7">
									<XnNewUpload v-model="formData.reviewAttachments"></XnNewUpload>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">备注</div>
								</td>
								<td colspan="7">
									<el-input type="textarea" clearable v-model="formData.remark" rows="3"></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>

			<!-- 校审记录 start -->
			<div flex="main:justify">
				<h4>
					校审记录 Tender Information
					<el-tag v-if="formData.businessKey" style="cursor: pointer; margin-left: 10px" @click="doPaste"
						>复制链接</el-tag
					>
				</h4>
				<p>
					<el-button v-if="userRole == 'chief'" type="primary" size="default" @click="chiefNew"> 添加 </el-button>
				</p>
			</div>
			<el-form ref="auditRef" class="audifForm" label-position="top" label-width="80px">
				<div v-show="formData.businessKey" class="table-container jiaoshen-table">
					<!-- 提交，取消 button -->
					<div v-show="false" class="editStatus">
						<el-button type="primary" @click="auditEdit">保存</el-button>
						<el-button @click="auditCancel" style="margin-left: 16px">取消</el-button>
					</div>

					<a-table size="small" :dataSource="bizAuditListsDetailsList" :pagination="false" bordered>
						<a-table-column title="序号" width="6%">
							<template #default="{ index }">{{ index + 1 }}</template>
						</a-table-column>

						<!-- 总工内容 -->
						<a-table-column title="校审意见(总工)" width="46%">
							<template #default="{ record, index }">
								<div v-if="editType === 'chief' && editIndex === index">
									<el-input
										type="textarea"
										:autosize="{ minRows: 3, maxRows: 20 }"
										clearable
										@blur="auditBlur"
										v-model="formAudit.content"
										placeholder="请输入内容"
									></el-input>
								</div>
								<div v-else class="content" @dblclick="dbClickCell(record, 'chief', index)">{{ record.opinion }}</div>

								<!-- 附件 -->
								<div v-if="editType === 'chief' && editIndex === index">
									<XnNewUpload v-model="formAudit.auditAttachments"></XnNewUpload>
								</div>
								<div v-else>
									<div
										class="attach"
										v-for="item in record.attachmentsArr"
										:key="item.fileId"
										@click="handleDowLoad(item.fileId)"
									>
										{{ item.name }}<download-outlined style="margin-left: 8px" />
									</div>
								</div>

								<div v-if="record.opinion && record.opinionTime">
									<el-tag>{{ record.opinionTime }}</el-tag>
								</div>
							</template>
						</a-table-column>

						<!-- 设计师 -->
						<a-table-column title="处理情况（设计师）" width="46%">
							<template #default="{ record, index }">
								<!-- 内容 -->
								<div v-if="editType === 'designer' && editIndex === index">
									<el-input
										type="textarea"
										:autosize="{ minRows: 3, maxRows: 20 }"
										clearable
										@blur="auditBlur"
										v-model="formAudit.content"
										placeholder="请输入内容"
									></el-input>
								</div>
								<div v-else class="content" @dblclick="dbClickCell(record, 'designer', index)">
									{{ record.condition }}
								</div>

								<!-- 附件 -->
								<div v-if="editType === 'designer' && editIndex === index">
									<XnNewUpload v-model="formAudit.reviseAttachments"></XnNewUpload>
								</div>
								<div v-else>
									<div
										class="attach"
										v-for="item in record.reviseAttachmentsArr"
										:key="item.fileId"
										@click="handleDowLoad(item.fileId)"
									>
										{{ item.name }}<download-outlined style="margin-left: 8px" />
									</div>
								</div>

								<div v-if="record.condition && record.reviseDate">
									<el-tag>{{ record.reviseDate }}</el-tag>
								</div>
							</template>
						</a-table-column>
					</a-table>
				</div>
			</el-form>

			<!-- 表单内容填写 -->
			<el-form
				v-show="false"
				ref="replyFormRef"
				:model="formAudit"
				:disabled="disabledReply"
				label-position="top"
				label-width="80px"
				size="large"
			>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item">{{ inputText.desc }}</div>
								</td>
								<td>
									<el-input
										type="textarea"
										:rows="5"
										:placeholder="inputText.placeholder"
										clearable
										v-model="formAudit.content"
									></el-input>
								</td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">相关附件</div>
								</td>
								<td>
									<XnNewUpload v-model="formAudit.reviseAttachments"></XnNewUpload>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>
			<!-- 校审记录 end -->
		</div>
	</div>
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
	const areaLeaderOptions = ref(tool.dictList('REGIONALLEADER'))
	// provide('childDisabled', 'see')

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

	const inputText = ref({
		title: '校审意见填写',
		placeholder: '校审意见(请校审人逐条填写)',
		desc: '校审意见'
	})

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

				// 校审备注
				// if (!isDisabled.value && ret.data.bizChartReviews && ret.data.bizChartReviews.note) {
				// 	formData.value.remark = ret.data.bizChartReviews.note
				// }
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

			// 总工
			if (userInfo.value.id === formData.value.reader || userInfo.value.name === formData.value.reader) {
				userRole.value = 'chief'
			}

			// 分公司
			if (userInfo.value.category == 'PARTNER') {
				userRole.value = 'designer'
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
	const editType = ref('')
	const editStatus = ref(false)
	const editIndex = ref(null)
	function dbClickCell(record, type, index) {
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
	// const editNewIcon = ref(false)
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

	const auditBlur = async () => {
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

	function handleDowLoad(fileId) {
		window.open(`https://y2.hbjkjt.com/api/webapp/dev/file/download?id=${fileId}`)
	}
	// ------------- 校审记录 end -------------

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
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})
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
	:deep() .upload-itemFile {
		display: flex;
		flex-wrap: wrap;
	}

	:deep() .reviewAttachmentsBox .upload-Area {
		height: 120px;
	}

	.jiaoshen-table {
		.ant-table-cell > tr > td {
			padding-top: 6px;
			padding-left: 6px;
		}

		.editStatus {
			margin: 12px auto;
		}
		.content {
			min-height: 66px;
			white-space: pre-line;
		}
		.attach {
			margin-top: 4px;
			padding-bottom: 4px;
			cursor: pointer;
			color: var(--el-color-primary);
		}
		.attach:hover {
			text-decoration: underline;
			color: var(--gold-7);
		}
	}
</style>
