<template>
	<div class="jiaoshenForm">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>工程设计校审单</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">发起人: {{ bizAuditLists.applyUser || '--' }}</div>
						<div class="top-area">发起日期: {{ bizAuditLists.applyTime || '--' }}</div>
						<div class="top-area">SN:{{ bizAuditLists.sn || '--' }}</div>
					</div>
				</div>
			</div>
			<div class="pra-line"></div>
			<h4>基本信息 Basic Information</h4>
			<el-form ref="vForm" label-position="top" label-width="80px" size="large" :disabled="isDisabled">
				<!-- rowspan="1" colspan="1" -->
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">项目名称</div>
								</td>
								<td colspan="5">
									<el-input type="text" clearable v-model="bizAuditLists.projectName"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">图审受理号</div>
								</td>
								<td colspan="2">
									<el-input type="text" clearable v-model="bizAuditLists.crNo"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">项目来源</div>
								</td>
								<td colspan="2">
									<el-input type="text" clearable v-model="bizAuditLists.companyOrDepartment"></el-input>
								</td>

								<td class="table-cell">
									<div class="static-content-item">设计阶段</div>
								</td>
								<td colspan="2">
									<el-input type="text" clearable v-model="bizAuditLists.designStage"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">设计人</div>
								</td>
								<td colspan="2">
									<el-input type="text" clearable v-model="bizAuditLists.applyUser"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">校审专业</div>
								</td>
								<td colspan="2">
									<el-input type="text" clearable v-model="bizAuditLists.profession"></el-input>
								</td>

								<td class="table-cell">
									<div class="static-content-item">校审人</div>
								</td>
								<td colspan="2">
									<el-input type="text" clearable v-model="bizAuditLists.reader"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">校审等级</div>
								</td>
								<td colspan="2">
									<el-input type="text" clearable v-model="bizAuditLists.grade"></el-input>
								</td>
							</tr>
							<tr class="reviewAttachmentsBox">
								<td class="table-cell">
									<div class="static-content-item">送审图</div>
								</td>

								<td colspan="7">
									<XnNewUpload v-model="bizChartReviews.reviewAttachments"></XnNewUpload>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">备注</div>
								</td>

								<td colspan="7">
									<el-input type="textarea" clearable v-model="bizChartReviews.note" rows="5"></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>

			<el-form ref="auditRef" label-position="top" label-width="80px">
				<h4>
					校审记录 Tender Information <plus-outlined v-if="editNewIcon" @click="chiefNew" style="margin-left: 22px" />
				</h4>
				<div class="table-container">
					<a-table size="small" :dataSource="bizAuditListsDetailsList" :pagination="false" bordered>
						<a-table-column title="序号" width="6%">
							<template #default="{ index }">{{ index + 1 }}</template>
						</a-table-column>
						<a-table-column title="校审意见(总工)" width="46%">
							<template #default="{ record, index }">
								<!-- 内容 -->
								<div v-if="editType === 'chief' && editIndex === index">
									<el-input
										type="textarea"
										:autosize="{ minRows: 3, maxRows: 30 }"
										clearable
										v-model="formAudit.content"
									></el-input>
								</div>
								<div v-else class="content chiefContent" @dblclick="dbClickCell(record, 'chief', index)">
									{{ record.opinion }}
								</div>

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
										{{ item.name }}<download-outlined style="margin-left: 8px" /><el-tag
											type="info"
											style="margin-left: 4px"
											>{{ item.sizeInfo }}</el-tag
										>
									</div>
								</div>

								<div v-if="record.opinionTime">
									<el-tag>{{ record.opinionTime }}</el-tag>
								</div>
							</template>
						</a-table-column>

						<a-table-column title="处理情况（设计师）" width="46%">
							<template #default="{ record, index }">
								<!-- 内容 -->
								<div v-if="editType === 'designer' && editIndex === index">
									<el-input
										type="textarea"
										:autosize="{ minRows: 3, maxRows: 30 }"
										clearable
										v-model="formAudit.content"
										placeholder="请输入内容"
									></el-input>
								</div>
								<div v-else class="content designerContent" @dblclick="dbClickCell(record, 'designer', index)">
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
										{{ item.name }}<download-outlined style="margin-left: 8px" /><el-tag
											type="info"
											style="margin-left: 4px"
											>{{ item.sizeInfo }}</el-tag
										>
									</div>
								</div>
								<div v-if="record.reviseDate">
									<el-tag>{{ record.reviseDate }}</el-tag>
								</div>
							</template>
						</a-table-column>
					</a-table>

					<div v-show="editStatus" class="editStatus">
						<el-button type="primary" @click="auditEdit">保存 </el-button>
						<el-button @click="auditCancel" style="margin-left: 16px">取消</el-button>
					</div>
				</div>
			</el-form>

			<!-- 表单内容填写 -->
			<!-- new start -->
			<div v-show="false">
				<h4>{{ inputText.title }}</h4>
				<el-form ref="replyFormRef" :model="formAdd" label-position="top" label-width="80px" size="large">
					<div class="table-container">
						<table class="table-layout">
							<tbody>
								<tr>
									<td class="table-cell requiredFixed">
										<div class="static-content-item">{{ inputText.desc }}</div>
									</td>
									<td>
										<el-input
											type="textarea"
											:autosize="{ minRows: 5, maxRows: 30 }"
											:placeholder="inputText.placeholder"
											clearable
											v-model="formAdd.content"
										></el-input>
									</td>
								</tr>

								<tr>
									<td class="table-cell">
										<div class="static-content-item">相关附件</div>
									</td>
									<td>
										<XnNewUpload v-model="formAdd.auditAttachments"></XnNewUpload>
									</td>
								</tr>
							</tbody>
						</table>

						<div class="submitBtn">
							<el-button type="primary" @click="submitAdd">提交</el-button>

							<el-button @click="submitReset" style="margin-left: 16px">重置</el-button>
						</div>
					</div>
				</el-form>
			</div>
			<!-- new end -->
			<div style="height: 22px; margin-bottom: 66px"></div>
		</div>

		<!-- 流程在图审助理待办，分公司才能回复 -->
		<el-dialog
			center
			v-model="dialogVisible"
			:show-close="closeClick"
			:close-on-click-modal="closeClick"
			:close-on-press-escape="closeClick"
		>
			<template #header><h2 style="color: red">等待总工填写完意见后，即可回复</h2></template>
		</el-dialog>
	</div>
</template>

<script setup name="jiaoshen">
	import { useRoute } from 'vue-router'
	import {
		getAuditInfo,
		addAuditListsDetails,
		updateAuditListsDetails,
		updateAuditListsDetailsNotoken,
		getInstance
	} from '@/api/yun/jiaoshen'
	import { getFileById } from '@/api/upload'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	// provide('childDisabled', 'see')
	const route = useRoute()

	// 表单内容填写
	const inputText = ref({
		title: '处理情况填写',
		placeholder: '处理情况',
		desc: '处理情况'
	})

	// 用户信息
	const processInstanceId = ref('')
	const dialogVisible = ref(false)
	const closeClick = ref(false)
	const userInfo = ref(tool.data.get('USER_INFO'))
	const usercategory = ref('PARTNER')
	if (userInfo.value && userInfo.value.category) {
		usercategory.value = userInfo.value.category
	}

	const editNewIcon = ref(false)
	const editNew = ref(false)
	const disabledReply = ref(true)
	// 图审助理可以编辑设计师内容
	// chief  assistant  designer
	const userRole = ref('designer')
	const getUserRole = async () => {
		// 有的分公司也有账号
		if (userInfo.value && userInfo.value.orgName && usercategory.value === 'DEPT') {
			if (
				userInfo.value.orgName === '技术质量中心' &&
				(userInfo.value.positionName === '助理' || userInfo.value.positionName === '集团管培生')
			) {
				userRole.value = 'assistant'
			} else if (bizAuditLists.value.reader && bizAuditLists.value.reader.includes(userInfo.value.name)) {
				userRole.value = 'chief'
			}

			if (userInfo.value.name === '冷磊') {
				userRole.value = 'assistant'
			}

			// 新增按钮
			editNewIcon.value = true
		} else {
			// 设计师不能新增
			disabledReply.value = true
		}

		if (userRole.value === 'chief') {
			inputText.value = {
				title: '校审意见填写',
				placeholder: '校审意见(请校审人填写)',
				desc: '校审意见'
			}
		}
	}

	// 获取校审记录
	const auditId = ref(route.query?.auditId)
	const code = ref(route.query?.code)

	// 图审
	const bizChartReviews = ref({})
	// 校审专业
	const bizAuditLists = ref({})
	// 校审记录
	const bizAuditListsDetailsList = ref([])
	const auditListLength = ref(0)
	// 编辑
	const formAudit = ref({
		content: '',
		auditAttachments: '',
		reviseAttachments: ''
	})

	const formAdd = ref({
		content: '',
		auditAttachments: '',
		reviseAttachments: ''
	})
	const formData = ref({
		id: '',
		applyUser: '',
		applyTime: '',
		reviewAttachments: null,
		companyOrDepartment: '',
		counts: 0,
		crNo: ''
	})

	const recordLast = ref({})

	// 校审信息获取
	const getJiaoshen = async () => {
		let params = {
			id: auditId.value,
			code: code.value,
			userType: userInfo.value ? 0 : 1
		}
		const ret = await getAuditInfo(params)

		if (ret.code === 200) {
			// 新增隐藏
			bizChartReviews.value = { ...ret.data.bizChartReviews }
			bizAuditLists.value = { ...ret.data.bizAuditLists }
			if (ret.data.bizAuditLists && ret.data.bizAuditLists.processInstanceId) {
				processInstanceId.value = ret.data.bizAuditLists.processInstanceId
			}

			let tempBizList = ret.data.bizAuditListsDetailsList.map(async (item) => {
				// 登录用户
				let attachmentsArr = []
				let reviseAttachmentsArr = []

				// 获取附件信息
				// 总工
				if (item.auditAttachments) {
					const resp = await getFileById({ ids: item.auditAttachments })
					if (resp.code === 200) {
						if (resp.data.length) {
							attachmentsArr = resp.data
						}
					}
				}

				// 分公司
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
			bizAuditListsDetailsList.value = await Promise.all(tempBizList)
			auditListLength.value = bizAuditListsDetailsList.value.length

			// 单页是否可以输入
			if (ret.data.bizAuditListsDetailsList && ret.data.bizAuditListsDetailsList.length) {
				recordLast.value = ret.data.bizAuditListsDetailsList[ret.data.bizAuditListsDetailsList.length - 1]

				if (userRole.value === 'designer' && !recordLast.value.condition) {
					disabledReply.value = false

					// 设计师最后一条未回复，默认可编辑
					dbClickCell(recordLast.value, 'designer', ret.data.bizAuditListsDetailsList.length - 1)
				}
			} else {
				if (userRole.value === 'chief') {
				}
			}
			nextTick(() => {
				// 内容高度
				document.querySelector('.aminui').style.height = 'auto'
				document.querySelector('.aminui').style.background = 'white'
				let rowList = document.querySelectorAll('.ant-table-row')
				for (let i = 0; i < rowList.length; i++) {
					let el = rowList[i]
					let height = el.querySelector('.chiefContent')?.offsetHeight
					let designerHeight = el.querySelector('.designerContent')?.offsetHeight
					if (height > designerHeight && height > 100) {
						el.querySelector('.designerContent').style.height = height + 'px'
					}
				}
			})
		} else {
			Swall('error', ret.msg)
		}
	}

	// 流程在图审助理待办，分公司才能回复
	async function fenEditableCheck() {
		const ret = await getInstance({ processInstanceId: processInstanceId.value })
		if (ret && ret.code === 200) {
			if (userRole.value === 'designer' && processInstanceId.value && !ret.data) {
				dialogVisible.value = true
			}
		}
	}

	// 总工新增校审处理
	const chiefNew = async () => {
		auditCancel()
		console.log('userRole.value', userRole.value)
		// editNew.value = true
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
			nextTick(() => {
				// formAudit.value.auditAttachments && uploadActive.value.getFileById(formAudit.value.auditAttachments)
			})
		}
	}

	function handleDowLoad(fileId) {
		const baseUrl = import.meta.env.VITE_API_BASEURL
		window.open(`${baseUrl}/api/webapp/dev/file/download?id=${fileId}`)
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
		modelId: {
			type: String,
			default: () => ''
		}
	})

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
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

	// 助理双击单元格
	const opinionRevise = ref('')
	const editType = ref('')
	const editStatus = ref(false)
	const editIndex = ref(null)

	function dbClickCell(record, type, index) {
		editType.value = type
		// 先初始化
		editIndex.value = null
		editStatus.value = false

		// 助理
		if (userRole.value === 'assistant') {
			editIndex.value = index
			editStatus.value = true

			opinionRevise.value = type
			disabledReply.value = false

			if (type === 'chief') {
				formAudit.value = {
					id: record.id,
					content: record.opinion,
					auditAttachments: record.auditAttachments
				}

				nextTick(() => {
					// uploadActive.value.getFileById(formAudit.value.auditAttachments)
				})
			} else if (type === 'designer') {
				formAudit.value = {
					id: record.id,
					content: record.condition,
					reviseAttachments: record.reviseAttachments
				}

				nextTick(() => {
					// uploadRelate.value.getFileById(formAudit.value.reviseAttachments)
				})
			}
		}

		// 总工
		if (userRole.value === 'chief') {
			if (type === 'chief') {
				editIndex.value = index
				editStatus.value = true

				formAudit.value = {
					id: record.id,
					content: record.opinion,
					auditAttachments: record.auditAttachments
				}

				nextTick(() => {
					// uploadActive.value.getFileById(formAudit.value.auditAttachments)
				})
			}
		}

		// 设计师
		if (userRole.value === 'designer') {
			if (type === 'designer') {
				editIndex.value = index
				editStatus.value = true

				formAudit.value = {
					id: record.id,
					content: record.condition,
					reviseAttachments: record.reviseAttachments
				}

				nextTick(() => {
					// uploadRelate.value.getFileById(formAudit.value.reviseAttachments)
				})
			}
		}
	}
	// 操作校审动态表单
	const auditEdit = async () => {
		submitApi()
	}

	const auditCancel = async () => {
		editStatus.value = false
		editIndex.value = null
	}

	// 自定义数据去除
	const replyFormRef = ref()
	const submitApi = async () => {
		console.log('userrole', userRole.value, editType.value)
		// 总工填写
		if (userRole.value === 'chief') {
			let data = {
				id: formAudit.value.id,
				auditId: auditId.value,
				opinion: formAudit.value.content,
				auditAttachments: formAudit.value.auditAttachments
			}
			let ret
			// 编辑 or 新增
			if (formAudit.value.id) {
				ret = await updateAuditListsDetailsNotoken(data)
			} else {
				ret = await addAuditListsDetails(data)
			}

			if (ret && ret.code === 200) {
				Swall('success', '操作成功')
				disabledReply.value = true
				auditCancel()
			} else {
				Swall('error', ret.msg)
			}
		}

		// 设计师回复
		if (userRole.value === 'designer') {
			let data = {
				auditId: auditId.value,
				id: formAudit.value.id,
				condition: formAudit.value.content,
				reviseAttachments: formAudit.value.reviseAttachments
			}

			const ret = await updateAuditListsDetailsNotoken(data)
			if (ret.code === 200) {
				Swall('success', '提交处理情况成功')
				disabledReply.value = true
				auditCancel()
			} else {
				Swall('error', ret.msg)
			}
		}

		// 助理编辑
		if (userRole.value === 'assistant') {
			let data = {
				auditId: auditId.value,
				id: formAudit.value.id,
				auditId: auditId.value
			}
			// 判断编辑的是总工还是设计师
			if (editType.value === 'chief') {
				data.opinion = formAudit.value.content
				data.auditAttachments = formAudit.value.auditAttachments
			} else if (editType.value === 'designer') {
				data.condition = formAudit.value.content
				data.reviseAttachments = formAudit.value.reviseAttachments
			}
			// 编辑 or 新增
			let ret
			if (formAudit.value.id) {
				ret = await updateAuditListsDetails(data)
			} else {
				ret = await addAuditListsDetails(data)
			}
			// const ret = await updateAuditListsDetails(data)
			if (ret.code === 200) {
				Swall('success', '提交校审意见成功')
				disabledReply.value = true
				auditCancel()
			} else {
				Swall('error', ret.msg)
			}
		}

		// 提交后获取新记录列表
		await getJiaoshen()
		formAudit.value.content = ''
	}

	// 新增
	const submitAdd = async () => {
		let data = {
			auditId: auditId.value,
			opinion: formAdd.value.content,
			attachments: formAdd.value.auditAttachments
		}
		const ret = await addAuditListsDetails(data)
		if (ret.code === 200) {
			Swall('success', '操作成功')
			submitReset()
		} else {
			Swall('error', ret.msg)
		}
	}
	const submitReset = async () => {
		formAdd.value = {}
	}
	onMounted(async () => {
		if (!auditId.value) {
			Swall('error', '校审单信息错误')
			return
		}
		await getJiaoshen()
		await getUserRole()
	})
	onBeforeMount(() => {})
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	// :deep(.aminui) {
	// 	height: auto !important;
	// 	background: white;
	// }
	:deep(.upload-itemFile) {
		display: flex;
		flex-wrap: wrap;
	}

	:deep(.reviewAttachmentsBox .upload-Area) {
		height: 120px;
	}

	.top-area {
		margin-right: 100px;
		margin-top: 20px;
	}

	.jiaoshenForm {
		margin-top: 16px;
		display: flex;
		justify-content: center;
		.table-container {
			.content {
				min-height: 66px;
				white-space: pre-line;
			}
		}

		.editStatus {
			margin: 12px auto;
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
		.el-textarea__inner {
			border-radius: 0px;
		}
		.submitBtn {
			margin-top: 12px;
			text-align: left;
		}
	}
</style>
