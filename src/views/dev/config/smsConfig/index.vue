<template>
	<el-tabs v-model="activeKey" tab-position="left">
		<el-tab-pane name="yunpianSms" label="云片短信">
			<yunpianSmsForm />
		</el-tab-pane>
		<el-tab-pane name="aliyunSms" label="阿里短信">
			<aliyunSmsForm />
		</el-tab-pane>
		<el-tab-pane name="tencentSms" label="腾讯短信">
			<tencentSmsForm />
		</el-tab-pane>
	</el-tabs>
</template>

<script setup name="smsConfig">
	import yunpianSmsForm from './yunpianSmsForm.vue'
	import aliyunSmsForm from './aliyunSmsForm.vue'
	import tencentSmsForm from './tencentSmsForm.vue'
	const activeKey = ref('yunpianSms')
</script>
