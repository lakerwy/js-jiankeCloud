<template>
	<div class="mr-2">
		<el-button type="info" @click="userRef.openRoleUserSelector()" :loading="loading"> 分享 </el-button>
	</div>

	<user-selector-plus ref="userRef" @getCallBack="getCallBack" />
</template>

<script setup>
	import carboncopyApi from '@/api/flw/carboncopyApi'
	import userSelectorPlus from '@/components/TwicePack/personSelect.vue'
	import { ElMessage } from 'element-plus'
	const userRef = ref(null)
	const loading = ref(false)
	const props = defineProps({
		processInstanceId: {
			type: String,
			default: ''
		}
	})

	async function getCallBack(data) {
		loading.value = true
		const ret = await carboncopyApi.add({
			processInstanceId: props.processInstanceId,
			userList: data.map((item) => item.id)
		})
		if (ret.code === 200) {
			loading.value = false
			ElMessage.success('分享成功')
		} else {
			loading.value = false
			ElMessage.error(ret.msg)
		}
	}
</script>

<style lang="scss" scoped></style>
