<template>
	<div>
		<a-input-number
			v-bind="$attrs"
			:formatter="formatNumber"
			:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
			:bordered="false"
			:addon-after="!isUnit ? '元' : ''"
			:controls="false"
			:size="props.size"
			v-model:value="value"
			@input="onInput"
			:disabled="formVM?.disabled || props.numberDisabled"
		/>
	</div>
</template>

<script setup>
	import { formContextKey } from 'element-plus'
	const value = ref(0)
	const props = defineProps({
		modelValue: {
			type: Number,
			default: 0
		},
		numberDisabled: {
			type: Boolean,
			default: false
		},
		isUnit: {
			type: Boolean,
			default: false
		},
		isFixed2: {
			type: Boolean,
			default: true
		},
		size: {
			type: String,
			default: 'large'
		}
	})

	const emit = defineEmits(['update:modelValue', 'change'])
	watch(
		() => props.modelValue,
		(v1, v2) => {
			value.value = v1
		}
	)
	// 格式化数字 千分位 两位小数
	function formatNumber(value) {
		// isFixed2 是否格式化数字为两位小数显示
		if (value) {
			if (props.isFixed2) {
				value = parseFloat(value).toFixed(2)
			}

			return value.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
		}
	}
	function onInput() {
		// 清空后，赋值为 0
		value.value = value.value ? value.value : 0

		emit('update:modelValue', value.value)
		emit('change')
	}
	const formVM = inject(formContextKey, undefined)
</script>

<style lang="scss" scoped>
	:deep().ant-input-number-group-addon {
		color: #909399;
		border: 0;
		background-color: unset;
	}
	:deep(.ant-input-number-input) {
		margin-left: -4px !important;
		font-size: 14px !important;
	}
	:deep().ant-input-number-disabled {
		background-color: unset;
		color: #c0c4cc;
	}
</style>
