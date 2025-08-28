<template>
	<div class="flex items-center cursor-pointer" @click="copyToClipboard(porps.content)">
		<el-icon v-show="btnStatus === 'copy'" :theme="btnConfig.theme" :size="btnConfig.size" :fill="btnConfig.fill">
			<CopyDocument />
		</el-icon>
		<el-icon
			class="rotate"
			v-show="btnStatus === 'loading'"
			:theme="btnConfig.theme"
			:size="btnConfig.size"
			:fill="btnConfig.fill"
		>
			<Loading
		/></el-icon>
		<el-icon v-show="btnStatus === 'success'" :theme="btnConfig.theme" :size="btnConfig.size" :fill="btnConfig.fill">
			<Check
		/></el-icon>
		<el-icon v-show="btnStatus === 'error'" :theme="btnConfig.theme" :size="btnConfig.size" :fill="btnConfig.fill">
			<Close
		/></el-icon>

		<span class="text-xs ml-0.5 text-gray-500 leading-none">{{ btnTips[btnStatus] }}</span>
	</div>
</template>
<script setup>
	import { ref } from 'vue'
	import { CopyDocument, Loading, Check, Close } from '@element-plus/icons-vue'
	const porps = defineProps({
		content: {
			type: String,
			default: '#1890ff'
		}
	})
	const btnConfig = {
		size: 14,
		fill: '#999',
		theme: 'outline'
	}
	const btnTips = {
		copy: '复制全文',
		loading: '',
		success: '已复制到剪贴板！',
		error: '复制失败！'
	}
	const btnStatus = ref('copy')

	const copyToClipboard = (content) => {
		btnStatus.value = 'loading'
		navigator.clipboard
			.writeText(content)
			.then(() => setTimeout(() => (btnStatus.value = 'success'), 150))
			.catch(() => (btnStatus.value = 'error'))
			.finally(() => setTimeout(() => (btnStatus.value = 'copy'), 1500))
	}
</script>

<style scoped>
	@keyframes spin {
		0% {
			transform: rotate(0deg);
		}
		100% {
			transform: rotate(360deg);
		}
	}

	.rotate {
		animation: spin 2s linear infinite;
	}
</style>
