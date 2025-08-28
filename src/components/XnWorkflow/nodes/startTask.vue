<template>
	<div class="node-wrap">
		<div class="node-wrap-box start-node" @click="show">
			<div class="title" style="background: #576a95">
				<user-outlined class="icon" />
				<span>{{ childNode.title }}</span>
			</div>
			<div class="content">
				<span v-if="toText(childNode)">{{ toText(childNode) }}</span>
				<span v-else class="placeholder">请配置字段与按钮</span>
			</div>
		</div>
		<add-node v-model="childNode.childNode" />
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
					<a-tab-pane key="1" tab="按钮配置" force-render>
						<prop-button-info
							ref="propButtonInfoRef"
							:button-info="selectedButtonInfo"
							:show-button="startTaskDefaultButtonkey"
							:no-checked="startTaskNoCheckedButtonkey"
						/>
					</a-tab-pane>
					<a-tab-pane key="2" tab="字段配置" force-render v-if="recordData.formType === 'DESIGN'">
						<prop-field-info
							ref="propFieldInfoRef"
							:field-info="fieldInfo"
							:form-field-list-value="formFieldListValue"
						/>
					</a-tab-pane>
					<a-tab-pane key="3" tab="表单配置" force-render v-else>
						<NodeFormConfig ref="startTaskFormRef" v-model="formData" />
					</a-tab-pane>
					<a-tab-pane key="4" tab="执行监听" force-render>
						<prop-listener-info
							ref="propExecutionListenerInfoRef"
							:listener-value="form.properties.executionListenerInfo"
							:default-listener-list="executionListenerInfo"
							:listener-value-array="executionListenerArray"
						/>
					</a-tab-pane>
					<a-tab-pane key="5" tab="节点监听" force-render>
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
		<preview-custom-form ref="previewCustomFormRef" />
	</div>
</template>

<script setup>
	import NodeFormConfig from '@/components/XnWorkflow/nodes/common/nodeFormConfig.vue'
	import NodeDrawerTitle from '@/components/XnWorkflow/nodes/common/nodeDrawerTitle.vue'
	import { cloneDeep } from 'lodash-es'
	import config from '@/components/XnWorkflow/nodes/config/config'
	import tool from '@/utils/tool'
	import AddNode from './addNode.vue'
	import PropButtonInfo from './prop/propButtonInfo.vue'
	import PropFieldInfo from './prop/propFieldInfo.vue'
	import PropListenerInfo from './prop/propListenerInfo.vue'
	import PreviewCustomForm from '@/components/XnWorkflow/nodes/common/previewCustomForm.vue'
	import { becomeDeptOption } from '@/views/flw/customform/hrReporting/appraisal'
	const props = defineProps({
		modelValue: { type: Object, default: () => {} }
	})
	const formFieldListValue = inject('formFieldListValue')
	const recordData = inject('recordData')
	const executionListenerArray = inject('executionListenerArray')
	const taskListenerArray = inject('taskListenerArray')

	const emit = defineEmits(['update:modelValue'])
	const propButtonInfoRef = ref()
	const propExecutionListenerInfoRef = ref()
	const propTaskListenerInfoRef = ref()
	const propFieldInfoRef = ref()
	const startTaskFormRef = ref()
	const childNode = ref({})
	const drawer = ref(false)
	const form = ref({})
	const activeKey = ref('1')
	const selectedButtonInfo = ref([])
	const executionListenerInfo = cloneDeep(config.listener.startTaskExecutionListenerInfo)
	const taskListenerInfo = cloneDeep(config.listener.userTaskTaskListenerInfo)
	const startTaskDefaultButtonkey = cloneDeep(config.button.startTaskDefaultButtonkey)
	const startTaskNoCheckedButtonkey = cloneDeep(config.button.startTaskNoCheckedButtonkey)
	const fieldInfo = ref([])
	const formData = ref({})
	watch(props, (newValue) => {
		if (newValue.modelValue) {
			childNode.value = newValue.modelValue
		}
	})
	onMounted(() => {
		childNode.value = props.modelValue
	})
	const show = () => {
		form.value = cloneDeep(childNode.value)
		drawer.value = true
		selectedButtonInfo.value = form.value.properties.buttonInfo
		fieldInfo.value = form.value.properties.fieldInfo
		// 初始化自定义表单字段值
		initFormInfo()
	}
	const processConfigInfo = cloneDeep(inject('processConfigInfo')())
	const initFormInfo = () => {
		if (!form.value.properties.formInfo.find((f) => f.key === 'FORM_URL')) {
			formData.value.FORM_URL = processConfigInfo.processStartTaskFormUrl
		} else {
			formData.value.FORM_URL = form.value.properties.formInfo.find((f) => f.key === 'FORM_URL').value
		}
		if (!form.value.properties.formInfo.find((f) => f.key === 'MOBILE_FORM_URL')) {
			formData.value.MOBILE_FORM_URL = processConfigInfo.processStartTaskMobileFormUrl
		} else {
			formData.value.MOBILE_FORM_URL = form.value.properties.formInfo.find((f) => f.key === 'MOBILE_FORM_URL').value
		}
	}
	const save = () => {
		form.value.id = tool.snowyUuid()
		form.value.properties.buttonInfo = propButtonInfoRef.value.selectedButtonKeyList()
		form.value.properties.executionListenerInfo = propExecutionListenerInfoRef.value.selectedListenerList()
		form.value.properties.taskListenerInfo = propTaskListenerInfoRef.value.selectedListenerList()
		if (recordData.value.formType === 'DESIGN') {
			form.value.properties.fieldInfo = propFieldInfoRef.value.selectedFieldList()
			form.value.dataLegal = true
			emit('update:modelValue', form.value)
			drawer.value = false
		} else {
			startTaskFormRef.value.formValidate()
			startTaskFormRef.value.nodeTaskFormRef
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
	}
	const toText = (childNode) => {
		if (childNode.dataLegal) {
			return '系统自动配置参与人'
		} else {
			return false
		}
	}
</script>
<style scoped>
	.font-span {
		padding-bottom: 8px;
	}
</style>
