<!--
 * @Descripttion: 节点表单配置
 * @Author: 付柏磊
 * @Date: 2024-10-17 15:09:29
 * @LastEditors: 付柏磊
 * @LastEditTime: 2024-10-17 15:09:29
-->
<template>
	<div>
		<div class="mb-2">
			<span class="left-span-label">参与者可以填写的表单</span>
		</div>
		<a-form ref="nodeTaskFormRef" :model="formData" layout="vertical">
			<a-form-item label="节点表单" name="FORM_URL" :rules="[{ required: true, message: '请输入节点表单组件地址' }]">
				<a-input
					v-model:value="formData.FORM_URL"
					addon-before="src/views/flw/customform/"
					addon-after=".vue"
					placeholder="请输入节点表单组件地址"
					allow-clear
				>
					<template #suffix>
						<a-button
							v-if="formData.FORM_URL"
							type="primary"
							size="small"
							@click="$refs.previewCustomFormRef.onOpen(formData.FORM_URL)"
						>
							预览
						</a-button>
					</template>
				</a-input>
			</a-form-item>
			<a-form-item
				label="移动端节点表单"
				name="MOBILE_FORM_URL"
				:rules="[{ required: true, message: '请输入移动端节点表单组件地址' }]"
			>
				<a-input
					v-model:value="formData.MOBILE_FORM_URL"
					addon-before="pages/flw/customform/"
					addon-after=".vue"
					placeholder="请输入移动端节点表单组件地址"
					allow-clear
				/>
			</a-form-item>
		</a-form>
	</div>
	<preview-custom-form ref="previewCustomFormRef" />
</template>

<script setup name="nodeFormConfig">
	import tool from '@/utils/tool'
	import PreviewCustomForm from '@/components/XnWorkflow/nodes/common/previewCustomForm.vue'

	const props = defineProps({
		modelValue: Object
	})
	const emits = defineEmits(['update:modelValue'])
	const formData = computed({
		get() {
			return props.modelValue
		},
		set(value) {
			emits('update:modelValue', value)
		}
	})
	const nodeTaskFormRef = ref()
	function formValidate() {
		let rules = [
			{ label: '表单配置-节点表单', prop: 'FORM_URL' },
			{ label: '表单配置-移动端节点表单', prop: 'MOBILE_FORM_URL' }
		]
		try {
			tool.checkRequired(rules, formData.value)
		} catch (error) {
			return false
		}
	}
	defineExpose({
		nodeTaskFormRef,
		formValidate
	})
</script>

<style scoped lang="scss"></style>
