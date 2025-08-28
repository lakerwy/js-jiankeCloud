<template>
	<xn-form-container
		title="审批流程"
		:width="drawerWidth"
		:visible="visible"
		:destroy-on-close="true"
		:bodyStyle="{ 'padding-top': '0px' }"
		@close="onClose"
		:maskClosable="isLoding ? !isLoding : userInfo.maskClosable"
		:push="false"
	>
		<div style="position: absolute; top: 15px; right: 15px" flex="">
			<FlowCopy :processInstanceId="processInstanceId" />
			<el-button id="btn-print" type="primary" class="el-icon-printer btn-print" v-print="'#printForm'">
				打印
			</el-button>
		</div>
		<a-spin :spinning="spinning">
			<a-tabs v-model:activeKey="activeKey">
				<a-tab-pane key="flowForm" tab="表单">
					<snowy-form-build
						v-if="formType === 'DESIGN'"
						ref="formBuild"
						:value="initiatorFormJson"
						:outputString="false"
						:config="formConfig"
					/>
					<component
						v-else-if="formType === 'DEFINE'"
						ref="customFormRef"
						:is="customFormsLayouts"
						:value="initiatorDataJson"
						:buttonInfo="buttonInfo"
						v-bind="$attrs"
					/>
					<InitiatorTags :data="initiatorSelectData"></InitiatorTags>
					<ProcessTable
						v-if="formType === 'DEFINE'"
						:commentList="commentList"
						@deleteComment="visible = false"
					></ProcessTable>
					<div v-else>
						<a-empty :image="Empty.PRESENTED_IMAGE_SIMPLE" description="流程表单类型不正确，请联系管理员重置流程。" />
					</div>
				</a-tab-pane>
				<a-tab-pane key="flowChart" tab="流程图">
					<flow-chart v-model="initiatorModelJson" :currentActivityId="recordData.currentActivityId" />
				</a-tab-pane>
				<!-- <a-tab-pane key="flowTrunRecord" tab="流转记录">
					<timeline-form :commentList="commentList" />
				</a-tab-pane> -->
				<a-tab-pane key="addComment" tab="添加评论">
					<processComment :recordData="recordData"></processComment>
				</a-tab-pane>
			</a-tabs>
		</a-spin>

		<template #footer v-if="activeKey === 'flowForm' || buttonInfo.length === 0">
			<a-spin :spinning="buttonSpinning">
				<span v-for="button in buttonInfo" :key="button.key">
					<a-button
						style="margin-left: 8px"
						:type="button.type"
						:danger="button.type === 'danger'"
						@click="buttonClick(button.key)"
						v-if="button.value === 'SHOW'"
					>
						<template #icon>
							<component :is="button.icon" />
						</template>
						{{ button.label }}
					</a-button>
				</span>
			</a-spin>
		</template>
		<pass-reject-form ref="passRejectFormRef" @ok="passRejectFormOk" />
		<task-twice-form ref="taskTwiceFormRef" @successful="onClose()" />
		<task-assigned-form ref="taskAssignedFormRef" @successful="onClose()" />
		<task-turn-form ref="taskTurnFormRef" @successful="onClose()" />
		<task-back-form ref="taskBackFormRef" @successful="onClose()" />
		<task-jump-form ref="taskJumpFormRef" @successful="onClose()" />
		<task-add-sign-form ref="taskAddSignFormRef" @successful="onClose()" />
	</xn-form-container>
</template>

<script setup name="todoProcess">
	import processComment from '../../process/processComment.vue'
	import { message, Empty } from 'ant-design-vue'
	import { nextTick } from 'vue'
	import processApi from '@/api/flw/processApi'
	import taskApi from '@/api/flw/taskApi'
	import FlowChart from '@/components/XnWorkflow/chart/index.vue'
	import workFlowUtils from '@/components/XnWorkflow/nodes/utils/index'
	import TimelineForm from '../../process/timelineForm.vue'
	import PassRejectForm from './passRejectForm.vue'
	import TaskTurnForm from './taskTurnForm.vue'
	import TaskBackForm from './taskBackForm.vue'
	import TaskJumpForm from './taskJumpForm.vue'
	import TaskAddSignForm from './taskAddSignForm.vue'
	import taskTwiceForm from './taskTwiceForm.vue'
	import taskAssignedForm from './taskAssignedForm.vue'
	import { loadComponent } from '@/components/XnWorkflow/customForm'
	import tool from '@/utils/tool'
	import { useGlobalStore } from '@/store'
	import ProcessTable from '../../customform/components/processTable.vue'
	import { isArray } from 'lodash'
	const globalStore = useGlobalStore()
	const userInfo = ref(tool.data.get('USER_INFO'))
	const isLoding = ref(null)
	const customFormRef = ref()
	const customFormsLayouts = ref()
	// 选中的tab
	const activeKey = ref('flowForm')
	// 整体界面loading
	const spinning = ref(false)
	// 这个界面三个标签界面的值
	const initiatorModelJson = ref({})
	const initiatorFormJson = ref([])
	const initiatorDataJson = ref()
	const commentList = ref([])
	const formBuild = ref()
	// 默认是关闭状态
	const visible = ref(false)
	const emit = defineEmits({ successful: null })
	const recordData = ref({})
	const formData = ref({})
	const formType = ref()
	const buttonInfo = ref()
	const buttonSpinning = ref(false)
	const passRejectFormRef = ref()
	const taskTurnFormRef = ref()
	const taskBackFormRef = ref()
	const taskJumpFormRef = ref()
	const taskAddSignFormRef = ref()
	const initiatorSelectData = ref()
	// 再审
	const taskTwiceFormRef = ref()
	// 指派
	const taskAssignedFormRef = ref()
	// 自动获取宽度，默认获取浏览器的宽度的90%
	let drawerWidth = '1100'
	const apiUrl = tool.data.get('SNOWY_SYS_BASE_CONFIG').SNOWY_SYS_API_URL + '/dev/file/uploadDynamicReturnUrl'
	const token = tool.data.get('TOKEN')
	const formConfig = ref({
		uploadFile: apiUrl, // 上传文件地址
		uploadImage: apiUrl, // 上传图片地址
		uploadFileName: '', // 上传文件name
		uploadImageName: '', // 上传图片name
		uploadFileData: { data: 223 }, // 上传文件额外参数
		uploadImageData: { data: 223 }, // 上传图片额外参数
		uploadFileHeaders: { token: token }, // 上传文件请求头部
		uploadImageHeaders: { token: token }, // 上传图片请求头部
		getOrgTree: (param) => {
			return taskApi.taskOrgTreeSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		},
		getUserPage: (param) => {
			return taskApi.taskUserSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		}
	})
	// 打开抽屉
	let processInstanceId = ref()
	// 判断当前节点是否是表单审批节点
	const currentActivityName = ref('')
	const isCurrentActivityName = (name) => {
		if (isArray(name)) {
			return name.includes(currentActivityName.value)
		} else {
			return name === currentActivityName.value
		}
	}
	provide('isCurrentActivityName', isCurrentActivityName)
	const onOpen = (record) => {
		// 缓存一条记录
		recordData.value = record
		currentActivityName.value = record.currentActivityName
		// currentActivityId
		// 获取此界面的值
		const param = {
			id: record.processInstanceId
		}
		spinning.value = true
		processApi
			.processDetail(param)
			.then((data) => {
				formType.value = data.formType
				processInstanceId.value = data.processInstanceId
				commentList.value = data.commentList
				if (!data.initiatorDataJson) {
					message.warning('此流程表单无任何数据，无法办理，请联系管理员！')
					return
				}
				// 设置模型，等上面这个方法走完，再执行这个
				initiatorModelJson.value = workFlowUtils.coalesceDataListChildNode(
					JSON.parse(data.initiatorModelJson),
					data.commentList
				)
				// 取节点（用到按钮权限跟字段），并且给节点set一个json，也就是我们的审批记录
				const childNode = workFlowUtils.getChildNode(
					initiatorModelJson.value,
					record.currentActivityId,
					data.commentList
				)
				// 给按钮赋值，这里就不管按钮了，界面上循环展示就行
				buttonInfo.value = childNode.properties.buttonInfo
				formData.value = data.initiatorDataJson
				initiatorSelectData.value = data.initiatorSelectData ? JSON.parse(data.initiatorSelectData) : []
				if (data.formType === 'DESIGN') {
					// 设置表单 并且 处理显示字段
					initiatorFormJson.value = workFlowUtils.convSettingsField(
						JSON.parse(data.initiatorFormJson),
						childNode.properties.fieldInfo
					)
					const formBuildData = Object.values(JSON.parse(data.initiatorDataJson))[0]
					nextTick(() => {
						// 设置表单参数
						formBuild.value.setData(formBuildData)
					})
				} else if (data.formType === 'DEFINE') {
					if (!childNode.properties.formInfo) {
						message.warning('该节点未配置表单，请联系管理员')
						return
					}
					const userTaskForm = childNode.properties.formInfo.find((f) => f.key === 'FORM_URL').value
					customFormsLayouts.value = loadComponent(userTaskForm)
					let tempValue = JSON.parse(data.initiatorDataJson)
					initiatorDataJson.value = tool.serializeOrDeserialize({ ...tempValue }, false)
				}
			})
			.finally(() => {
				spinning.value = false
			})
		visible.value = true
	}
	// 关闭抽屉
	const onClose = () => {
		emit('successful')
		activeKey.value = 'flowForm'
		formData.value = {}
		initiatorFormJson.value = []
		visible.value = false
		isLoding.value = null

		// 财务报销不显示打印按钮
		document.querySelector('#btn-print').style.display = 'block'
	}
	provide('onClose', onClose)
	const buttonType = ref()
	// 点击按钮
	const buttonClick = (key) => {
		buttonType.value = key
		if (key === 'PASS' || key === 'SUBMIT' || key === 'REJECT' || key === 'SAVE') {
			getDataValue(key)
		} else if (key === 'BACK') {
			// 退回
			const childNode = workFlowUtils.getChildNode(
				initiatorModelJson.value,
				recordData.value.currentActivityId,
				commentList.value
			)
			taskBackFormRef.value.onOpen(
				recordData.value,
				formData.value,
				initiatorModelJson.value.properties.configInfo.processEnableCommentRequired,
				childNode
			)
		} else if (key === 'TWICE') {
			// 再审
			const childNode = workFlowUtils.getChildNode(
				initiatorModelJson.value,
				recordData.value.currentActivityId,
				commentList.value
			)
			taskTwiceFormRef.value.onOpen(
				recordData.value,
				formData.value,
				initiatorModelJson.value.properties.configInfo.processEnableCommentRequired,
				childNode
			)
		} else if (key === 'ASSIGNED') {
			// 指派
			const childNode = workFlowUtils.getChildNode(
				initiatorModelJson.value,
				recordData.value.currentActivityId,
				commentList.value
			)
			taskAssignedFormRef.value.onOpen(
				recordData.value,
				formData.value,
				initiatorModelJson.value.properties.configInfo.processEnableCommentRequired,
				childNode
			)
		} else if (key === 'ADD_SIGN') {
			taskAddSignFormRef.value.onOpen(
				recordData.value,
				initiatorModelJson.value.properties.configInfo.processEnableCommentRequired
			)
		} else if (key === 'PRINT') {
			message.info('开发中')
		} else if (key === 'JUMP') {
			taskJumpFormRef.value.onOpen(
				recordData.value,
				formData.value,
				initiatorModelJson.value.properties.configInfo.processEnableCommentRequired
			)
		} else if (key === 'TURN') {
			taskTurnFormRef.value.onOpen(
				recordData.value,
				initiatorModelJson.value.properties.configInfo.processEnableCommentRequired
			)
		}
	}
	// 同意或拒绝
	const getDataValue = (key) => {
		if (formType.value === 'DESIGN') {
			formBuild.value.getData().then((values) => {
				let temp = tool.serializeOrDeserialize({ ...values })
				submitCommon(temp)
			})
		} else {
			if (key === 'REJECT') {
				submitCommon({})
			} else {
				customFormRef.value.getData().then((values) => {
					let temp = tool.serializeOrDeserialize({ ...values })
					submitCommon(temp)
				})
			}
		}
	}

	// 格式化流程设计的节点
	const extractData = (obj) => {
		let result = []

		if (obj.hasOwnProperty('id') && obj.hasOwnProperty('title')) {
			// 只要任务节点
			if (obj.type == 'userTask') {
				result.push({
					value: obj.id,
					label: obj.title,
					type: obj.type,
					userTaskPassAppointApprove: obj.properties.configInfo?.userTaskPassAppointApprove
				})
			}
		}
		// 子节点
		if (obj.hasOwnProperty('childNode') && typeof obj.childNode === 'object') {
			result = result.concat(extractData(obj.childNode))
		}
		// 条件分支
		if (obj.hasOwnProperty('conditionNodeList')) {
			for (let i = 0; i < obj.conditionNodeList.length; i++) {
				result = result.concat(extractData(obj.conditionNodeList[i]))
			}
		}
		return result
	}

	// 共用提交中转
	const submitCommon = (values) => {
		formData.value = values
		// 如果是重新提交，不弹框
		if (buttonType.value === 'SUBMIT') {
			const params = {
				id: recordData.value.id,
				dataJson: JSON.stringify(values)
			}
			buttonSpinning.value = true
			taskApi
				.taskAdjust(params)
				.then(() => {
					onClose()
				})
				.finally(() => {
					buttonSpinning.value = false
				})
		} else if (buttonType.value === 'SAVE') {
			const params = {
				id: recordData.value.id,
				dataJson: JSON.stringify(values)
			}
			buttonSpinning.value = true
			taskApi
				.taskSave(params)
				.then((data) => {
					message.success('操作成功')
					onClose()
				})
				.finally(() => {
					buttonSpinning.value = false
				})
		} else {
			const childNodeData = extractData(initiatorModelJson.value.childNode)

			// 当前节点
			const currentNode = childNodeData.find((item) => item.value === recordData.value.currentActivityId)

			recordData.value.userTaskPassAppointApprove = currentNode?.userTaskPassAppointApprove
			// 剩下就是保存、拒绝 弹出底部抽屉，进行填写同意意见
			passRejectFormRef.value.onOpen(
				buttonType.value,
				initiatorModelJson.value.properties.configInfo.processEnableCommentRequired,
				recordData.value
			)
		}
	}
	// 意见框返回，并调用接口，返回数据
	const passRejectFormOk = async (value) => {
		value.id = recordData.value.id
		value.dataJson = JSON.stringify(formData.value)
		buttonSpinning.value = true
		isLoding.value = true
		// 同意
		if (buttonType.value === 'PASS') {
			taskApi
				.taskPass(value)
				.then(async () => {
					// 获取待办数量
					globalStore.getTodoCount()
					if (customFormRef.value.hasOwnProperty('handelBusiness')) {
						await customFormRef.value.handelBusiness(processInstanceId.value)
					}
					onClose()
				})
				.finally(() => {
					buttonSpinning.value = false
					isLoding.value = null
				})
		}
		// 拒绝
		if (buttonType.value === 'REJECT') {
			taskApi
				.taskReject(value)
				.then(() => {
					// 获取待办数量
					globalStore.getTodoCount()
					onClose()
				})
				.finally(() => {
					buttonSpinning.value = false
				})
		}
	}

	provide('tableList', commentList)
	// 调用这个函数将子组件的一些数据和方法暴露出去
	defineExpose({
		onOpen
	})
</script>
