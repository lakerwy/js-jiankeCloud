<template>
	<div>
		<div class="mb-2">
			<span class="left-span-label">预设全局需要的表单</span>
		</div>
		<a-form-item
			label="开始节点表单"
			name="processStartTaskFormUrl"
			:rules="[{ required: true, message: '请输入开始节点表单' }]"
		>
			<a-input
				v-model:value="form.properties.configInfo.processStartTaskFormUrl"
				addon-before="src/views/flw/customform/"
				addon-after=".vue"
				placeholder="请输入开始节点表单组件"
				allow-clear
			>
				<template #suffix>
					<a-button
						v-if="form.properties.configInfo.processStartTaskFormUrl"
						type="primary"
						size="small"
						@click="$refs.previewCustomFormRef.onOpen(form.properties.configInfo.processStartTaskFormUrl)"
					>
						预览
					</a-button>
				</template>
			</a-input>
		</a-form-item>
		<a-form-item
			label="移动端开始节点表单"
			name="processStartTaskMobileFormUrl"
			:rules="[{ required: true, message: '请输入移动端开始节点表单' }]"
		>
			<a-input
				v-model:value="form.properties.configInfo.processStartTaskMobileFormUrl"
				addon-before="pages/flw/customform/"
				addon-after=".vue"
				placeholder="请输入移动端开始节点表单组件"
				allow-clear
			/>
		</a-form-item>
		<a-form-item
			label="人员节点表单"
			name="processUserTaskFormUrl"
			:rules="[{ required: true, message: '请输入人员节点表单' }]"
		>
			<a-input
				v-model:value="form.properties.configInfo.processUserTaskFormUrl"
				addon-before="src/views/flw/customform/"
				addon-after=".vue"
				placeholder="请输入人员节点表单组件"
				allow-clear
			>
				<template #suffix>
					<a-button
						v-if="form.properties.configInfo.processUserTaskFormUrl"
						type="primary"
						size="small"
						@click="$refs.previewCustomFormRef.onOpen(form.properties.configInfo.processUserTaskFormUrl)"
					>
						预览
					</a-button>
				</template>
			</a-input>
		</a-form-item>
		<a-form-item
			label="移动端人员节点表单"
			name="processUserTaskMobileFormUrl"
			:rules="[{ required: true, message: '请输入移动端人员节点表单' }]"
		>
			<a-input
				v-model:value="form.properties.configInfo.processUserTaskMobileFormUrl"
				addon-before="pages/flw/customform/"
				addon-after=".vue"
				placeholder="请输入移动端人员节点表单组件"
				allow-clear
			/>
		</a-form-item>
	</div>
	<preview-custom-form ref="previewCustomFormRef" />
</template>

<script setup name="formPresets">
	import PreviewCustomForm from '@/components/XnWorkflow/nodes/common/previewCustomForm.vue'
	import tool from '@/utils/tool'
	const props = defineProps({
		modelValue: Object
	})
	const emits = defineEmits(['update:modelValue'])
	const form = computed({
		get() {
			return props.modelValue
		},
		set(value) {
			emits('update:modelValue', value)
		}
	})
	function formValidate() {
		let rules = [
			{ label: '表单预设-开始节点表单', prop: 'processStartTaskFormUrl' },
			{ label: '表单预设-移动端开始节点表单', prop: 'processStartTaskMobileFormUrl' },
			{ label: '表单预设-人员节点表单', prop: 'processUserTaskFormUrl' },
			{ label: '表单预设-移动端人员节点表单', prop: 'processUserTaskMobileFormUrl' }
		]
		try {
			tool.checkRequired(rules, form.value.properties.configInfo)
		} catch (error) {
			return false
		}
	}
	defineExpose({
		formValidate
	})
</script>

<style scoped lang="scss"></style>
