<template>
	<!-- daterange 分成两个日期选择器 -->
	<div style="">
		<el-date-picker
			v-model="startTime"
			:type="type"
			:value-format="valueFormat"
			placeholder="开始日期"
			style="width: 180px"
		/>
		-
		<el-date-picker
			v-model="endTime"
			:type="type"
			:value-format="valueFormat"
			placeholder="结束日期"
			style="width: 180px"
		/>
	</div>
</template>

<script setup>
	const props = defineProps({
		type: {
			type: String,
			default: 'date'
		},
		valueFormat: {
			type: String,
			default: 'YYYY-MM-DD'
		},
		modelValue: {
			type: String,
			default: ''
		}
	})

	const emit = defineEmits(['update:startTime', 'update:endTime'])
	const startTime = ref()
	const endTime = ref()

	watch(
		() => startTime.value,
		(newValue, oldValue) => {
			startTime.value = newValue

			emit('update:startTime', startTime.value)
		},
		{ immediate: true }
	)

	watch(
		() => endTime.value,
		(newValue, oldValue) => {
			endTime.value = newValue

			emit('update:endTime', endTime.value)
		},
		{ immediate: true }
	)

	function reset() {
		startTime.value = null
		endTime.value = null
	}

	defineExpose({
		reset
	})
</script>

<style scoped lang="scss"></style>
