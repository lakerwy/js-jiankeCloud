<!--
 * @Descripttion: 仿钉钉流程设计器
 * @version: 1.2
 * @Author: sakuya
 * @Date: 2021年9月14日08:38:35
 * @LastEditors: kaiming lu
 * @LastEditTime: 2024-02-27 15:08:07
-->
<template>
	<div class="workflow-design">
		<!-- 配置流程全局属性 -->
		<div style="float: right; padding-right: 10px">
			<span v-if="!toDataLegal(childNode)" style="padding-right: 5px">
				<exclamation-circle-outlined style="color: red; font-size: 18px" />
			</span>
			<a-tooltip>
				<template #title>配置流程全局属性</template>
				<a-button @click="processRef.showDrawer()">
					<template #icon>
						<setting-outlined />
					</template>
					全局配置
				</a-button>
			</a-tooltip>
		</div>
		<div class="box-scale" ref="boxRef">
			<node-wrap v-if="childNode" v-model="childNode.childNode" />
			<div class="end-node">
				<div class="end-node-circle"></div>
				<div class="end-node-text">流程结束</div>
			</div>
		</div>
		<process ref="processRef" v-model="childNode" />
	</div>
</template>

<script setup>
	import NodeWrap from './nodeWrap.vue'
	import Process from './process.vue'
	const props = defineProps({
		modelValue: { type: Object, default: () => ({}) },
		formFieldListValue: { type: Array, default: () => [] },
		recordData: { type: Object, default: () => ({}) },
		snTemplateArray: { type: Array, default: () => [] },
		printTemplateArray: { type: Array, default: () => [] },
		executionListenerArray: { type: Array, default: () => [] },
		executionListenerSelectorForCustomEventArray: { type: Array, default: () => [] },
		listenerType: { type: String, default: 'default' },
		taskListenerArray: { type: Array, default: () => [] },
		selectorApiFunction: { type: Object, default: () => ({}) }
	})
	const processRef = ref()
	const boxRef = ref()
	const emit = defineEmits(['update:modelValue'])
	const childNode = ref()
	const childFormFieldListValue = ref()
	const childRecordData = ref()

	watch(props, (newValue) => {
		if (props.modelValue) {
			childNode.value = newValue.modelValue
		}
		if (props.recordData) {
			childRecordData.value = newValue.recordData
		}
		if (props.formFieldListValue) {
			childFormFieldListValue.value = newValue.formFieldListValue
		}
	})
	watch(childNode, (newValue) => {
		emit('update:modelValue', newValue)
	})

	const {
		snTemplateArray,
		printTemplateArray,
		executionListenerArray,
		executionListenerSelectorForCustomEventArray,
		taskListenerArray,
		selectorApiFunction
	} = toRefs(props)
	// 所有流程节点
	provide('childNodeObj', () => childNode.value)
	provide('processConfigInfo', () => childNode.value.properties.configInfo)
	provide('formFieldListValue', childFormFieldListValue)
	provide('recordData', childRecordData)
	provide('snTemplateArray', snTemplateArray)
	provide('printTemplateArray', printTemplateArray)
	provide('executionListenerArray', executionListenerArray)
	provide('executionListenerSelectorForCustomEventArray', executionListenerSelectorForCustomEventArray)
	provide('taskListenerArray', taskListenerArray)
	provide('selectorApiFunction', selectorApiFunction)

	const toDataLegal = (childNode) => {
		if (childNode === undefined) {
			return false
		} else {
			return childNode.dataLegal
		}
	}
	defineExpose({
		boxRef
	})
</script>
<style lang="less">
	@import './flowIndex.less';
</style>
