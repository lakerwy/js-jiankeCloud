<template>
	<div class="mb-2">
		<span class="left-span-label">配置通知事项</span>
	</div>
	<a-form-item label="开启退回通知" name="processEnableBackNotice">
		<a-switch v-model:checked="formData.processEnableBackNotice" />
	</a-form-item>
	<a-form-item
		label="退回通知方式"
		v-show="formData.processEnableBackNotice"
		name="processBackNoticeChannel"
		:rules="[{ required: formData.processEnableBackNotice, message: '请选择通知方式' }]"
	>
		<a-checkbox-group v-model:value="formData.processBackNoticeChannel" :options="noticeInfoList" />
	</a-form-item>
	<a-form-item
		label="退回通知模板"
		v-show="formData.processEnableBackNotice"
		name="processBackNoticeTemplate"
		:rules="[{ required: formData.processEnableBackNotice, message: '请创造通知模板' }]"
	>
		<template-generator
			ref="enableBackNoticeRef"
			v-model:inputValue="formData.processBackNoticeTemplate"
			:fieldInfoLis="fieldInfoLis"
		/>
	</a-form-item>

	<a-form-item label="开启待办通知" name="processEnableTodoNotice">
		<a-switch v-model:checked="form.properties.configInfo.processEnableTodoNotice" />
	</a-form-item>
	<a-form-item
		label="待办通知方式"
		v-show="form.properties.configInfo.processEnableTodoNotice"
		name="processTodoNoticeChannel"
		:rules="[{ required: formData.processEnableTodoNotice, message: '请选择通知方式' }]"
	>
		<a-checkbox-group v-model:value="form.properties.configInfo.processTodoNoticeChannel" :options="noticeInfoList" />
	</a-form-item>
	<a-form-item
		label="待办通知模板"
		v-show="form.properties.configInfo.processEnableTodoNotice"
		name="processTodoNoticeTemplate"
		:rules="[{ required: formData.processEnableTodoNotice, message: '请创造通知模板' }]"
	>
		<template-generator
			ref="todoNoticeChannelRef"
			:fieldInfoLis="fieldInfoLis"
			v-model:inputValue="form.properties.configInfo.processTodoNoticeTemplate"
		/>
	</a-form-item>

	<a-form-item label="开启抄送通知" name="processEnableCopyNotice">
		<a-switch v-model:checked="form.properties.configInfo.processEnableCopyNotice" />
	</a-form-item>
	<a-form-item
		label="抄送通知方式"
		v-show="form.properties.configInfo.processEnableCopyNotice"
		name="processCopyNoticeChannel"
		:rules="[{ required: formData.processEnableCopyNotice, message: '请选择通知方式' }]"
	>
		<a-checkbox-group v-model:value="form.properties.configInfo.processCopyNoticeChannel" :options="noticeInfoList" />
	</a-form-item>
	<a-form-item
		label="抄送通知模板"
		v-show="form.properties.configInfo.processEnableCopyNotice"
		name="processCopyNoticeTemplate"
		:rules="[{ required: formData.processEnableCopyNotice, message: '请创造通知模板' }]"
	>
		<template-generator
			ref="enableCopyNoticeRef"
			:fieldInfoLis="fieldInfoLis"
			v-model:inputValue="form.properties.configInfo.processCopyNoticeTemplate"
		/>
	</a-form-item>

	<a-form-item label="开启完成通知" name="processEnableCompleteNotice">
		<a-switch v-model:checked="form.properties.configInfo.processEnableCompleteNotice" />
	</a-form-item>
	<a-form-item
		label="完成通知方式"
		v-show="form.properties.configInfo.processEnableCompleteNotice"
		name="processCompleteNoticeChannel"
		:rules="[{ required: formData.processEnableCompleteNotice, message: '请选择通知方式' }]"
	>
		<a-checkbox-group
			v-model:value="form.properties.configInfo.processCompleteNoticeChannel"
			:options="noticeInfoList"
		/>
	</a-form-item>
	<a-form-item
		label="完成通知模板"
		v-show="form.properties.configInfo.processEnableCompleteNotice"
		name="processCompleteNoticeTemplate"
		:rules="[{ required: formData.processEnableCompleteNotice, message: '请创造通知模板' }]"
	>
		<template-generator
			ref="enableCompleteNoticeRef"
			:fieldInfoLis="fieldInfoLis"
			v-model:inputValue="form.properties.configInfo.processCompleteNoticeTemplate"
		/>
	</a-form-item>

	<!-- 拒绝通知 -->
	<a-form-item label="开启拒绝通知" name="processEnableRejectNotice">
		<a-switch v-model:checked="form.properties.configInfo.processEnableRejectNotice" />
	</a-form-item>
	<a-form-item
		label="拒绝通知方式"
		v-show="form.properties.configInfo.processEnableRejectNotice"
		name="processRejectNoticeChannel"
		:rules="[{ required: formData.processEnableRejectNotice, message: '请选择通知方式' }]"
	>
		<a-checkbox-group v-model:value="form.properties.configInfo.processRejectNoticeChannel" :options="noticeInfoList" />
	</a-form-item>

	<a-form-item
		label="拒绝通知范围 "
		v-show="form.properties.configInfo.processEnableRejectNotice"
		name="processRejectNoticeScope"
		:rules="[{ required: formData.processEnableRejectNotice, message: '请选择通知范围' }]"
	>
		<a-radio-group v-model:value="form.properties.configInfo.processRejectNoticeScope" :options="noticeScopeList"
	/></a-form-item>

	<a-form-item
		label="完成拒绝模板"
		v-show="form.properties.configInfo.processEnableRejectNotice"
		name="processRejectNoticeTemplate"
		:rules="[{ required: formData.processEnableRejectNotice, message: '请创造拒绝模板' }]"
	>
		<template-generator
			ref="disEnableCompleteNoticeRef"
			:fieldInfoLis="fieldInfoLis"
			v-model:inputValue="form.properties.configInfo.processRejectNoticeTemplate"
		/>
	</a-form-item>
</template>

<script setup name="informConfig">
	import { cloneDeep } from 'lodash-es'
	import config from '@/components/XnWorkflow/nodes/config/config'

	const noticeInfoList = ref(cloneDeep(config.noticeInfoList))
	const noticeScopeList = ref(cloneDeep(config.noticeScopeList))
	const props = defineProps({
		modelValue: Object,
		modelFormValue: Object,
		fieldInfoLis: {
			type: Array,
			default: () => []
		}
	})
	const emits = defineEmits(['update:modelValue', 'update:modelFormValue'])
	const form = computed({
		get() {
			return props.modelValue
		},
		set(value) {
			emits('update:modelValue', value)
		}
	})

	// 拒绝通知范围 INITIATOR
	form.value.properties.configInfo.processRejectNoticeScope =
		form.value?.properties?.configInfo?.processRejectNoticeScope || 'INITIATOR'
	const formData = computed({
		get() {
			return props.modelFormValue
		},
		set(value) {
			emits('update:modelFormValue', value)
		}
	})
</script>

<style scoped lang="scss"></style>
