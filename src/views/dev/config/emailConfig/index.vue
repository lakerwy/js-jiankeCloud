<template>
	<el-tabs v-model="activeKey" tab-position="left">
		<el-tab-pane name="localEmail" label="本地邮件">
			<localEmailForm />
		</el-tab-pane>
		<el-tab-pane name="aliyunEmail" label="阿里邮件">
			<aliyunEmailForm />
		</el-tab-pane>
		<el-tab-pane name="tencentEmail" label="腾讯邮件">
			<tencentEmailForm />
		</el-tab-pane>
	</el-tabs>
</template>

<script setup name="emailConfig">
	import localEmailForm from './localEmailForm.vue'
	import aliyunEmailForm from './aliyunEmailForm.vue'
	import tencentEmailForm from './tencentEmailForm.vue'
	const activeKey = ref('localEmail')
</script>
