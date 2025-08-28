<template>
	<div class="user-select">
		<div class="left user-tag-container">
			<el-tag
				:closable="!formVM?.disabled"
				@close="handleTabClose(index)"
				v-for="(item, index) in userList"
				size="large"
				style="margin-right: 5px; margin-bottom: 5px"
				type="info"
				>{{ item.name }}</el-tag
			>
		</div>
		<div class="right">
			<el-button
				type="primary"
				v-bind="$attrs"
				:size="props.size"
				style="margin-bottom: 5px"
				@click="userRef.openRoleUserSelector(userList)"
				>选择</el-button
			>
		</div>
	</div>
	<user-selector-plus ref="userRef" :limit="props.limit" @getCallBack="getCallBack" />
</template>

<script setup>
	import userSelectorPlus from '@/components/TwicePack/personSelect.vue'
	import { formContextKey } from 'element-plus'
	const formVM = inject(formContextKey, undefined)
	const userRef = ref()
	const emits = defineEmits(['update:modelValue', 'change'])
	const props = defineProps({
		modelValue: {
			type: Array,
			default: () => []
		},
		size: {
			type: String,
			default: 'default'
		},
		limit: {
			type: Number,
			default: 10
		},
		userType: {
			type: String,
			default: ''
		},
		isBossLast: {
			type: Boolean,
			default: false
		}
	})
	provide('userType', props.userType)
	provide('isBossLast', props.isBossLast)
	const userList = ref()
	watch(
		() => props.modelValue,
		(newValue, oldValue) => {
			if (newValue) {
				userList.value = newValue
			}
		},
		{ deep: true, immediate: true }
	)

	function getCallBack(val) {
		userList.value = val
		emits('update:modelValue', val)
		emits('change', userList.value)
	}
	const handleTabClose = (index) => {
		userList.value.splice(index, 1)
		emits('change', userList.value)
	}
	onBeforeUnmount(() => {
		// userList.value = []
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
