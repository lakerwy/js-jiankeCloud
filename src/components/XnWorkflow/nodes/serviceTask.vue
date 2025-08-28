<template>
	<div class="node-wrap">
		<div class="node-wrap-box" @click="show">
			<div class="title" style="background: #3296fa">
				<send-outlined class="icon" />
				<span>{{ childNode.title }}</span>
				<close-outlined class="close" @click.stop="delNode()" />
			</div>
			<div class="content">
				<span v-if="toText(childNode)">{{ toText(childNode) }}</span>
				<span v-else class="placeholder">请选择人员</span>
			</div>
		</div>
		<add-node v-model="childNode.childNode"></add-node>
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
					<a-tab-pane key="1" tab="抄送配置" force-render>
						<NodeCopyConfig
							ref="copyConfigRef"
							v-model="userTypeForm"
							v-model:modelForm="form"
							v-model:modelType="userSelectionType"
						/>
					</a-tab-pane>
					<a-tab-pane key="2" tab="执行监听" force-render>
						<prop-listener-info
							ref="propExecutionListenerInfoRef"
							:listener-value="form.properties.executionListenerInfo"
							:default-listener-list="executionListenerInfo"
							:listener-value-array="executionListenerArray"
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
	import NodeCopyConfig from '@/components/XnWorkflow/nodes/common/nodeCopyConfig.vue'
	import NodeDrawerTitle from '@/components/XnWorkflow/nodes/common/nodeDrawerTitle.vue'
	import { cloneDeep, isEmpty } from 'lodash-es'
	import config from '@/components/XnWorkflow/nodes/config/config'
	import AddNode from './addNode.vue'
	import PropListenerInfo from './prop/propListenerInfo.vue'
	const props = defineProps({
		modelValue: { type: Object, default: () => {} }
	})
	const executionListenerArray = inject('executionListenerArray')

	const emit = defineEmits(['update:modelValue'])
	const propExecutionListenerInfoRef = ref()
	const childNode = ref({})
	const drawer = ref(false)
	const activeKey = ref('1')
	const form = ref({})
	const userTypeForm = ref({
		selectMode: 'single',
		isRequired: 'YES'
	})
	const executionListenerInfo = cloneDeep(config.listener.serviceTaskExecutionListenerInfo)
	// 用户选择类型
	const userSelectionType = ref('')
	watch(props, (newValue) => {
		if (newValue.modelValue) {
			childNode.value = newValue.modelValue
		}
	})
	onMounted(() => {
		// eslint-disable-next-line vue/no-mutating-props
		childNode.value = props.modelValue
	})
	const show = () => {
		form.value = {}
		form.value = cloneDeep(childNode.value)
		drawer.value = true

		if (!isEmpty(form.value.properties.participateInfo)) {
			userSelectionType.value = form.value.properties.participateInfo[0].key
			// 如果包含表单内的人
			const formUserObj = form.value.properties.participateInfo.find((f) => f.key === 'FORM_USER')
			// 如果包含发起人自选
			const customObj = form.value.properties.participateInfo.find((f) => f.key === 'CUSTOM')
			if (customObj) {
				userTypeForm.value.selectMode = customObj.extJson.selectMode
				userTypeForm.value.isRequired = customObj.extJson.isRequired
			}
			if (formUserObj) {
				userTypeForm.value.formUser = formUserObj.value
			}
		} else {
			userSelectionType.value = 'USER'
			userTypeForm.value = {}
		}

		// console.log('show', userSelectionType.value)
	}
	const copyConfigRef = ref()
	const save = () => {
		if (
			copyConfigRef.value.nodeLegal ||
			userSelectionType.value === 'CUSTOM' ||
			userSelectionType.value === 'INITIATOR'
		) {
			form.value.properties.executionListenerInfo = propExecutionListenerInfoRef.value.selectedListenerList()
			form.value.dataLegal = true
			emit('update:modelValue', form.value)
			drawer.value = false
		}
	}
	const delNode = () => {
		emit('update:modelValue', childNode.value.childNode)
	}
	const toText = (childNode) => {
		if (userSelectionType.value == 'CUSTOM') {
			return '发起人自选'
		}

		if (userSelectionType.value == 'INITIATOR') {
			return '发起人'
		}
		if (!isEmpty(childNode)) {
			const participateInfo = childNode.properties.participateInfo
			if (participateInfo.length > 0) {
				let resultArray = []
				if (participateInfo[0].label.indexOf(',') !== -1) {
					resultArray = participateInfo[0].label.split(',')
				} else {
					resultArray.push(participateInfo[0].label)
				}
				return resultArray.toString()
			} else {
				// return '未选择抄送人';
				return false
			}
		} else {
			return false
		}
	}
</script>
