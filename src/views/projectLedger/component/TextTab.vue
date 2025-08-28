<template>
	<div class="text-right">
		<el-text class="cursor-pointer" :type="isCardTab ? 'info' : 'primary'" @click="changeTab(false)">{{
			tabNames[0]
		}}</el-text>
		/
		<el-text class="cursor-pointer" :type="isCardTab ? 'primary' : 'info'" @click="changeTab(true)">{{
			tabNames[1]
		}}</el-text>
	</div>
</template>

<script setup name="TextTab">
	const props = defineProps({
		modelValue: {
			type: Boolean,
			default: false
		},
		tabNames: {
			type: Array,
			default: () => ['列表模式', '卡片模式']
		}
	})
	const emit = defineEmits(['update:modelValue', 'changeTab'])
	const isCardTab = ref(props.modelValue)
	watch(
		() => props.modelValue,
		(newValue, oldValue) => {
			isCardTab.value = newValue
		},
		{ immediate: true }
	)
	function changeTab(type) {
		isCardTab.value = type
		emit('update:modelValue', isCardTab.value)
		emit('changeTab', type)
	}
</script>

<style scoped lang="scss"></style>
