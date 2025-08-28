<template>
	<a-space class="go-back-button">
		<a-button type="primary" :href="props.src" target="_blank">
			<template #icon><download-outlined /></template>
		</a-button>
		<a-button type="primary" @click="emit('goBack')">
			<template #icon><rollback-outlined /></template>
			返回
		</a-button>
	</a-space>
	<a-card :bordered="false" :body-style="{ padding: '0px' }" style="margin-top: 25px">
		<myOffice style="height: 100vh" :src="props.src" v-if="tool.isOfficeFile(props.fileType.toLowerCase())"></myOffice>
		<vue-office-pdf
			style="height: 92vh"
			v-else-if="tool.isPdfFile(props.fileType.toLowerCase())"
			:src="props.src"
			@rendered="renderedHandler"
			@error="errorHandler"
		/>
		<img v-else-if="tool.isImgFile(props.fileType.toLowerCase())" :src="props.src" style="max-width: 100%" />
		<a-result v-else status="warning" title="不支持预览的文件类型" />
	</a-card>
</template>

<script setup>
	import VueOfficePdf from '@vue-office/pdf'
	import myOffice from './myOffice.vue'
	import { message } from 'ant-design-vue'
	import tool from '@/utils/tool'
	const emit = defineEmits({ goBack: null })
	const props = defineProps({
		src: {
			type: String,
			default: '',
			required: true
		},
		// 文件类型
		fileType: {
			type: String,
			default: 'defaults',
			required: false
		}
	})
	// 渲染完成
	const renderedHandler = () => {}
	// 渲染失败
	const errorHandler = () => {
		message.warning('渲染失败，请尝试重新打开！')
	}
</script>

<style lang="less" scoped>
	.go-back-button {
		position: absolute;
		float: right;
		right: 35px;
		top: 10px;
		z-index: 999;
	}
</style>
