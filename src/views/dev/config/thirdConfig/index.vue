<template>
	<el-tabs v-model="activeKey" tab-position="left">
		<el-tab-pane name="wechatThird" label="微信">
			<wechatThirdForm />
		</el-tab-pane>
		<el-tab-pane name="giteeThird" label="GITEE">
			<giteeThirdForm />
		</el-tab-pane>
	</el-tabs>
</template>

<script setup name="thirdConfig">
	import wechatThirdForm from './wechatThirdForm.vue'
	import giteeThirdForm from './giteeThirdForm.vue'
	const activeKey = ref('wechatThird')
</script>
