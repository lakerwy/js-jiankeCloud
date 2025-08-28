<template>
	<div>
		<div class="mb-2">
			<span class="left-span-label">流程基础全局配置</span>
		</div>
		<a-row :gutter="[10, 0]">
			<a-col :span="12">
				<a-form-item label="流水号" name="processSnTemplateId" :rules="[{ required: true, message: '请选择流水号' }]">
					<a-select
						v-model:value="form.properties.configInfo.processSnTemplateId"
						placeholder="请选择流水号"
						:options="snTemplateArray"
					>
					</a-select>
				</a-form-item>
			</a-col>
			<a-col :span="12">
				<a-form-item
					v-if="recordData.formType === 'DESIGN'"
					label="打印模板"
					name="processPrintTemplateId"
					:rules="[{ required: true, message: '请选择打印模板' }]"
				>
					<a-select
						v-model:value="form.properties.configInfo.processPrintTemplateId"
						placeholder="请选择打印模板"
						:options="printTemplateArray"
					/>
				</a-form-item>
				<span v-else>
					<p>打印模板</p>
					<p>自定义表单内提供打印方法</p>
				</span>
			</a-col>
		</a-row>
		<a-form-item label="标题模板" name="processTitleTemplate" :rules="[{ required: true, message: '请创造标题模板' }]">
			<template-generator
				ref="processTitleGenerator"
				v-model:inputValue="form.properties.configInfo.processTitleTemplate"
				:fieldInfoLis="fieldInfoLis"
			/>
		</a-form-item>
		<a-form-item
			label="摘要模板"
			name="processAbstractTemplate"
			:rules="[{ required: true, message: '请创造摘要模板' }]"
		>
			<template-generator
				ref="processAbstractGenerator"
				v-model:inputValue="form.properties.configInfo.processAbstractTemplate"
				:fieldInfoLis="fieldInfoLis"
			/>
		</a-form-item>

		<a-form-item label="开启自动去重" name="processEnableAutoDistinct">
			<a-switch v-model:checked="form.properties.configInfo.processEnableAutoDistinct" />
		</a-form-item>
		<a-form-item v-show="form.properties.configInfo.processEnableAutoDistinct" name="processAutoDistinctType">
			<a-radio-group v-model:value="form.properties.configInfo.processAutoDistinctType">
				<a-radio
					v-for="autoDistinctType in processAutoDistinctTypeList"
					:key="autoDistinctType.value"
					:value="autoDistinctType.value"
					>{{ autoDistinctType.label }}</a-radio
				>
			</a-radio-group>
		</a-form-item>
		<a-row :gutter="[10, 0]">
			<a-col :span="12">
				<a-form-item label="开启审批撤销" name="processEnableRevoke">
					<a-switch v-model:checked="form.properties.configInfo.processEnableRevoke" />
				</a-form-item>
			</a-col>
			<a-col :span="12">
				<a-form-item label="开启意见必填" name="processEnableCommentRequired">
					<a-switch v-model:checked="form.properties.configInfo.processEnableCommentRequired" />
				</a-form-item>
			</a-col>
		</a-row>
		<a-row :gutter="[10, 0]">
			<a-col :span="12">
				<a-form-item label="开启限时审批" name="processEnableOverLimit">
					<a-switch v-model:checked="form.properties.configInfo.processEnableOverLimit" />
				</a-form-item>
			</a-col>
		</a-row>
		<template v-if="form.properties.configInfo.processEnableOverLimit">
			<a-row :gutter="[10, 0]">
				<a-col :span="12">
					<div class="p-4 rounded-md" style="height: 68px; width: 700px; background-color: rgb(246, 250, 255)">
						<a-form-item name="processOverLimitTime">
							流程到达当前审批人处 超过
							<a-input-number
								:precision="0"
								:min="0"
								style="width: 50px"
								:controls="false"
								v-model:value="form.properties.configInfo.processOverLimitTime"
							></a-input-number>
							&nbsp小时 未处理时自动提醒
						</a-form-item>
					</div>
				</a-col>
			</a-row>
		</template>
	</div>
</template>

<script setup name="basicConfig">
	import tool from '@/utils/tool'

	const props = defineProps({
		modelValue: {
			type: Object,
			default: () => {}
		},
		fieldInfoLis: {
			type: Array,
			default: () => []
		}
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
	const snTemplateArray = inject('snTemplateArray')
	const printTemplateArray = inject('printTemplateArray')
	const recordData = inject('recordData')

	const processAutoDistinctTypeList = ref([
		{
			label: '当审批人和发起人是同一个人，审批自动通过',
			value: 'SAMPLE'
		},
		{
			label: '当同一审批人在流程中连续多次出现时，自动去重',
			value: 'MULTIPLE'
		},
		{
			label: '当同一审批人在流程中多次出现时，自动去重',
			value: 'DEDUP'
		}
	])

	function formValidate() {
		let rules = [
			{ label: '基础配置-流水号', prop: 'processSnTemplateId' },
			{ label: '基础配置-标题模版', prop: 'processTitleTemplate' },
			{ label: '基础配置-摘要模版', prop: 'processAbstractTemplate' }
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
