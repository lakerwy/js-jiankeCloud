<template>
	<el-date-picker
		v-model="timeRange"
		type="daterange"
		range-separator="至"
		value-format="YYYY-MM-DD"
		start-placeholder="开始日期"
		end-placeholder="结束日期"
		v-bind="$attrs"
	/>
</template>

<script setup>
	const props = defineProps({
		modelValue: {
			type: String,
			default: ''
		},
		To: {
			type: String,
			default: ''
		}
	})
	const Form = ref()
	const To = ref()
	watch(
		() => props.modelValue,
		(newValue, oldValue) => {
			Form.value = newValue
		},
		{ immediate: true }
	)
	watch(
		() => props.To,
		(newValue, oldValue) => {
			To.value = newValue
		},
		{ immediate: true }
	)
	const emit = defineEmits(['update:modelValue', 'update:To'])
	// 使用计算属性实现双向绑定
	const timeRange = computed({
		get() {
			return [Form.value, To.value]
		},
		set(value) {
			if (Array.isArray(value) && value.length === 2) {
				Form.value = value[0]
				To.value = value[1]
			} else {
				Form.value = ''
				To.value = ''
			}
			emit('update:modelValue', Form.value)
			emit('update:To', To.value)
		}
	})
</script>

<style scoped lang="scss"></style>
