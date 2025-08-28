<template>
	<div class="node-wrap">
		<div class="node-wrap-box" @click="show">
			<div class="title" style="background: #ff943e">
				<user-outlined class="icon" />
				<span>{{ childNode.title }}</span>
				<close-outlined class="close" @click.stop="delNode()" />
			</div>
			<div class="content">
				<span v-if="toText(childNode)">{{ toText(childNode) }}</span>
				<span v-else class="placeholder">请选择</span>
			</div>
		</div>
		<add-node v-model="childNode.childNode" />

		<!-- 抽屉 -->
		<xn-form-container
			v-model:visible="drawer"
			:destroy-on-close="true"
			:width="700"
			:body-style="{ 'padding-top': '0px' }"
		>
			<template #title>
				<NodeDrawerTitle v-model="form" />
			</template>
			<a-layout-content>
				<a-tabs v-model:activeKey="activeKey">
					<a-tab-pane key="1" tab="人员配置" force-render>
						<NodeUserConfig
							ref="userConfigRef"
							v-model="userTypeForm"
							v-model:modelForm="form"
							v-model:modelType="userSelectionType"
						/>
					</a-tab-pane>
					<a-tab-pane key="2" tab="审批配置" force-render>
						<NodeAuditConfig v-model="form" :treeDataTwice="treeDataTwice" />
					</a-tab-pane>
					<a-tab-pane key="3" tab="按钮配置" force-render>
						<prop-button-info
							ref="propButtonInfoRef"
							:button-info="selectedButtonInfo"
							:show-button="defaultButtonkey"
							:no-checked="userTaskNoCheckedButtonkey"
						/>
					</a-tab-pane>
					<a-tab-pane key="4" tab="字段配置" force-render v-if="recordData.formType === 'DESIGN'">
						<prop-field-info
							ref="propFieldInfoRef"
							:field-info="fieldInfo"
							:default-field-model="defaultFieldModel"
							:form-field-list-value="formFieldListValue"
						/>
					</a-tab-pane>
					<a-tab-pane key="5" tab="表单配置" force-render v-else>
						<NodeFormConfig ref="userTaskFormRef" v-model="formData" />
					</a-tab-pane>
					<a-tab-pane key="6" tab="执行监听" force-render>
						<prop-listener-info
							ref="propExecutionListenerInfoRef"
							:listener-value="form.properties.executionListenerInfo"
							:default-listener-list="executionListenerInfo"
							:listener-value-array="executionListenerArray"
						/>
					</a-tab-pane>
					<a-tab-pane key="7" tab="节点监听" force-render>
						<prop-listener-info
							ref="propTaskListenerInfoRef"
							:listener-value="form.properties.taskListenerInfo"
							:default-listener-list="taskListenerInfo"
							:listener-value-array="taskListenerArray"
						/>
					</a-tab-pane>
				</a-tabs>
			</a-layout-content>
			<template #footer>
				<a-button type="primary" style="margin-right: 8px" @click="save">保存</a-button>
				<a-button @click="drawer = false">取消</a-button>
			</template>
		</xn-form-container>
	</div>
</template>

<script setup>
	import NodeAuditConfig from '@/components/XnWorkflow/nodes/common/nodeAuditConfig.vue'
	import NodeUserConfig from '@/components/XnWorkflow/nodes/common/nodeUserConfig.vue'
	import NodeFormConfig from '@/components/XnWorkflow/nodes/common/nodeFormConfig.vue'
	import NodeDrawerTitle from '@/components/XnWorkflow/nodes/common/nodeDrawerTitle.vue'
	import { cloneDeep, isEmpty } from 'lodash-es'
	import config from '@/components/XnWorkflow/nodes/config/config'
	import tool from '@/utils/tool'
	import AddNode from './addNode.vue'
	import PropButtonInfo from './prop/propButtonInfo.vue'
	import PropFieldInfo from './prop/propFieldInfo.vue'
	import PropListenerInfo from './prop/propListenerInfo.vue'
	import { Swall } from '@/utils/common'
	const props = defineProps({
		modelValue: { type: Object, default: () => {} }
	})
	const formFieldListValue = inject('formFieldListValue')
	const recordData = inject('recordData')
	const executionListenerArray = inject('executionListenerArray')
	const taskListenerArray = inject('taskListenerArray')

	const emit = defineEmits(['update:modelValue', 'deleteParalle'])
	const propButtonInfoRef = ref()
	const propFieldInfoRef = ref()
	const propExecutionListenerInfoRef = ref()
	const propTaskListenerInfoRef = ref()
	const userTaskFormRef = ref()

	const childNode = ref({})
	const drawer = ref(false)
	const form = ref({})
	const selectedButtonInfo = ref([])
	const executionListenerInfo = cloneDeep(config.listener.userTaskExecutionListenerInfo)
	const taskListenerInfo = cloneDeep(config.listener.userTaskTaskListenerInfo)
	const activeKey = ref('1')
	const defaultButtonkey = cloneDeep(config.button.userTaskDefaultButtonkey)
	const userTaskNoCheckedButtonkey = cloneDeep(config.button.userTaskNoCheckedButtonkey)
	const defaultFieldModel = cloneDeep(config.field.userTaskFieldModel)
	const fieldInfo = ref([])
	const seleType = ref(false)
	const treeDataTwice = ref([])

	// 新配置
	// 用户选择类型
	const userSelectionType = ref('')
	// 审批人为空时转交人
	const userTaskEmptyApproveUser = ref('')
	const formData = ref({})
	const userTypeForm = ref({
		levelSupervisor: '1',
		selectMode: 'single',
		isRequired: 'YES',
		userType: ''
	})
	watch(props, (newValue) => {
		if (props.modelValue) {
			childNode.value = newValue.modelValue
		}
	})
	const childNodeObj = inject('childNodeObj')
	onMounted(() => {
		childNode.value = props.modelValue

		let childNodeData = childNodeObj()
		// treeDataTwice.value = extractData(childNode.value)
		treeDataTwice.value = extractData(childNodeData)
	})
	const userConfigRef = ref()
	const show = () => {
		form.value = {}
		form.value = cloneDeep(childNode.value)
		selectedButtonInfo.value = form.value.properties.buttonInfo
		fieldInfo.value = form.value.properties.fieldInfo
		drawer.value = true

		// 设置默认选中的用户类型单选 userSelectionType
		if (form.value.properties.participateInfo.length > 0) {
			userSelectionType.value = form.value.properties.participateInfo[0].key
			// 如果包含表单内的人
			const formUserObj = form.value.properties.participateInfo.find((f) => f.key === 'FORM_USER')
			if (formUserObj) {
				userTypeForm.value.formUser = formUserObj.value
			}
			// 如果是直属主管或者连续多级审批的
			form.value.properties.participateInfo.forEach((item) => {
				// 如果只是普通的主管以及级别
				if (item.key === 'SUPERVISOR' || item.key === 'MUL_LEVEL_SUPERVISOR') {
					userTypeForm.value.levelSupervisor = item.value
				}
				// 如果是表单内的人的主管以及级别
				if (item.key === 'FORM_USER_SUPERVISOR' || item.key === 'FORM_USER_MUL_LEVEL_SUPERVISOR') {
					userTypeForm.value.levelSupervisor = item.value
					userTypeForm.value.formUser = JSON.parse(item.extJson).value
				}
				if (item.key === 'CUSTOM') {
					if (item.extJson && typeof item.extJson === 'string') {
						item.extJson = JSON.parse(item.extJson)
					}
					userTypeForm.value.selectMode = item.extJson.selectMode
					userTypeForm.value.isRequired = item.extJson.isRequired
					userTypeForm.value.userType = item.extJson.userType || ''
					// userTypeForm.value = { ...item.extJson }
				}
			})
		} else {
			// 设置发起人
			userSelectionType.value = 'INITIATOR'
			form.value.properties.participateInfo = [{ key: 'INITIATOR', label: '发起人', value: '发起人:${INITIATOR}' }]
		}
		// 校验状态
		nextTick(() => {
			userConfigRef.value.isNodeLegal()
			// 设置第一个选项卡打开选择器的按钮是否展示
			if (
				userSelectionType.value === 'USER' ||
				userSelectionType.value === 'ROLE' ||
				userSelectionType.value === 'ORG' ||
				userSelectionType.value === 'POSITION' ||
				userSelectionType.value === 'FORM_USER' ||
				userSelectionType.value === 'FORM_USER_SUPERVISOR' ||
				userSelectionType.value === 'FORM_USER_MUL_LEVEL_SUPERVISOR'
			) {
				userConfigRef.value.seleType = true
			}
		})
		// 初始化自定义表单字段值
		initFormInfo()
	}
	const processConfigInfo = cloneDeep(inject('processConfigInfo')())
	const initFormInfo = () => {
		if (!form.value.properties.formInfo.find((f) => f.key === 'FORM_URL')) {
			formData.value.FORM_URL = processConfigInfo.processUserTaskFormUrl
		} else {
			formData.value.FORM_URL = form.value.properties.formInfo.find((f) => f.key === 'FORM_URL').value
		}
		if (!form.value.properties.formInfo.find((f) => f.key === 'MOBILE_FORM_URL')) {
			formData.value.MOBILE_FORM_URL = processConfigInfo.processUserTaskMobileFormUrl
		} else {
			formData.value.MOBILE_FORM_URL = form.value.properties.formInfo.find((f) => f.key === 'MOBILE_FORM_URL').value
		}
	}
	const save = () => {
		if (isEmpty(form.value.id)) {
			form.value.id = tool.snowyUuid()
		}
		form.value.properties.buttonInfo = propButtonInfoRef.value.selectedButtonKeyList()
		if (recordData.value.formType === 'DESIGN') {
			form.value.properties.fieldInfo = propFieldInfoRef.value.selectedFieldList()
		}
		if (userConfigRef.value.isNodeLegal()) {
			form.value.properties.executionListenerInfo = propExecutionListenerInfoRef.value.selectedListenerList()
			form.value.properties.taskListenerInfo = propTaskListenerInfoRef.value.selectedListenerList()
			if (recordData.value.formType === 'DESIGN') {
				form.value.dataLegal = true
				emit('update:modelValue', form.value)
				drawer.value = false
			} else {
				userTaskFormRef.value.formValidate()
				userTaskFormRef.value.nodeTaskFormRef
					.validate()
					.then((values) => {
						form.value.dataLegal = true
						form.value.properties.formInfo = cloneDeep(config.nodeModel.formInfo)
						form.value.properties.formInfo.find((f) => f.key === 'FORM_URL').value = values.FORM_URL
						form.value.properties.formInfo.find((f) => f.key === 'MOBILE_FORM_URL').value = values.MOBILE_FORM_URL
						emit('update:modelValue', form.value)
						drawer.value = false
					})
					.catch((err) => {})
			}
		} else {
			Swall('error', `请补全人员配置信息`)
		}
	}
	const delNode = () => {
		emit('update:modelValue', childNode.value.childNode)
		emit('deleteParalle')
	}
	const delUser = (index) => {
		form.value.nodeUserList.splice(index, 1)
	}
	const toText = (childNode) => {
		if (!isEmpty(childNode)) {
			const strArray = toTag(childNode.properties.participateInfo[0])
			if (strArray.length > 0) {
				let value = ''
				for (let i = 0; i < strArray.length; i++) {
					if (strArray.length === i + 1) {
						value = value + strArray[i]
					} else {
						value = value + strArray[i] + '，'
					}
				}
				return value
			} else {
				return false
			}
		} else {
			return false
		}
	}
	const toTag = (participateInfo) => {
		if (participateInfo === undefined) {
			return []
		}
		if (isEmpty(participateInfo.label)) {
			return []
		} else {
			let resultArray = []
			if (participateInfo.label.indexOf(',') !== -1) {
				resultArray = participateInfo.label.split(',')
			} else {
				resultArray.push(participateInfo.label)
			}
			return resultArray
		}
	}
	const extractData = (obj) => {
		let result = []

		if (obj.hasOwnProperty('id') && obj.hasOwnProperty('title')) {
			// 只要任务节点
			if (obj.type == 'userTask') {
				result.push({ value: obj.id, label: obj.title, type: obj.type })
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
</script>
