<!--
 * @Descripttion: 将el-select multiple绑定值由数组变为字符串
 * @Author: 付柏磊
 * @Date: 2025-07-18 10:04:29
-->
<template>
	<el-select v-model="computedSelectValue" multiple clearable filterable v-bind="$attrs">
		<slot />
	</el-select>
</template>

<script setup name="index">
	import { nextTick } from 'vue'

	const props = defineProps({
		modelValue: {
			type: String,
			default: ''
		},
	})

	const selectValue = ref('')
	const emit = defineEmits(['update:modelValue'])
	watch(
		() => props.modelValue,
		(newValue, oldValue) => {
			selectValue.value = newValue
		},
		{ deep: true, immediate: true }
	)
	const computedSelectValue = computed({
		get() {
			if (selectValue.value) {
				return selectValue.value.split(',')
			} else {
				return []
			}
		},
		set(value) {
			if (Array.isArray(value) && value.length) {
				selectValue.value = value.join(',')
			} else {
				selectValue.value = ''
			}
			emit('update:modelValue', selectValue.value)
		}
	})
</script>

<style scoped lang="scss"></style>
