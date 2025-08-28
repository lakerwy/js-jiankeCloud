<template>
	<div class="jiaoshenForm">
		<JkFormArea type="flow" title="工程设计校审单" :formData="bizAuditLists">
			<h4>基本信息 Basic Information</h4>
			<el-form :disabled="isDisabled">
				<JkForm>
					<tr>
						<JkFormItem label="项目名称" required colspan="5">
							<el-input type="text" clearable v-model="bizAuditLists.projectName"></el-input>
						</JkFormItem>
						<JkFormItem label="图审受理号">
							<el-input type="text" clearable v-model="bizAuditLists.crNo"></el-input>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="项目来源">
							<el-input type="text" clearable v-model="bizAuditLists.companyOrDepartment"></el-input>
						</JkFormItem>
						<JkFormItem label="设计阶段">
							<el-input type="text" clearable v-model="bizAuditLists.designStage"></el-input>
						</JkFormItem>
						<JkFormItem label="设计人">
							<el-input type="text" clearable v-model="bizAuditLists.applyUser"></el-input>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="校审专业">
							<el-input type="text" clearable v-model="bizAuditLists.profession"></el-input>
						</JkFormItem>
						<JkFormItem label="校审人">
							<el-input type="text" clearable v-model="bizAuditLists.reader"></el-input>
						</JkFormItem>
						<JkFormItem label="校审等级">
							<el-input type="text" clearable v-model="bizAuditLists.grade"></el-input>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="送审图">
							<XnNewUpload v-model="bizChartReviews.reviewAttachments"></XnNewUpload>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="备注">
							<el-input type="textarea" clearable v-model="bizChartReviews.note" rows="3"></el-input>
						</JkFormItem>
					</tr>
				</JkForm>
			</el-form>
			<h4>
				校审记录 Tender Information <plus-outlined v-if="editNewIcon" @click="chiefNew" style="margin-left: 22px" />
			</h4>
			<JkNewTable
				class="tableArea mb-4"
				size="default"
				v-model="bizAuditListsDetailsList"
				:columns="Columns"
			></JkNewTable>
			<div v-show="editStatus" class="editStatus">
				<el-button type="primary" @click="auditEdit">保存 </el-button>
				<el-button @click="auditCancel" style="margin-left: 16px">取消</el-button>
			</div>
			<!--			<TalkItem :messageList="bizAuditListsDetailsList"></TalkItem>-->
		</JkFormArea>
	</div>
</template>

<script setup name="jiaoshen">
	import TalkItem from './component/TalkItem.vue'
	import { useRoute } from 'vue-router'
	import {
		getAuditInfo,
		addAuditListsDetails,
		updateAuditListsDetails,
		updateAuditListsDetailsNotoken
	} from '@/api/yun/jiaoshen'
	import { getFileById } from '@/api/upload'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import { useAuditColumn } from '@/views/mapAudit/useAuditColumn'
	const route = useRoute()
	// 用户信息
	const processInstanceId = ref('')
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
	const editType = ref('')
	const editIndex = ref(null)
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
	const formData = ref({
		id: '',
		applyUser: '',
		applyTime: '',
		reviewAttachments: null,
		companyOrDepartment: '',
		counts: 0,
		crNo: ''
	})
	const { Columns } = useAuditColumn({ editType, editIndex, formAudit, dbClickCell })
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
			await getUserRole()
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
		}
	}
	function handleDowLoad(fileId) {
		const baseUrl = import.meta.env.VITE_API_BASEURL
		window.open(`${baseUrl}/api/webapp/dev/file/download?id=${fileId}`)
	}
	// 助理双击单元格
	const opinionRevise = ref('')
	const editStatus = ref(false)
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
			} else if (type === 'designer') {
				formAudit.value = {
					id: record.id,
					content: record.condition,
					reviseAttachments: record.reviseAttachments
				}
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
			// 编辑 or 新增
			let ret
			if (formAudit.value.id) {
				ret = await updateAuditListsDetails(data)
			} else {
				ret = await addAuditListsDetails(data)
			}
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
	onMounted(async () => {
		if (!auditId.value) {
			Swall('error', '校审单信息错误')
			return
		}
		await getUserRole()
		await getJiaoshen()
	})
	onBeforeMount(() => {})
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.jiaoshenForm {
		margin-top: 16px;
		display: flex;
		justify-content: center;
		.editStatus {
			margin: 12px auto;
		}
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
	}
	:deep(.el-input__inner) {
		height: 39px;
	}
</style>
