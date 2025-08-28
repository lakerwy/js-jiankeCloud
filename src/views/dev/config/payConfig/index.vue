<template>
	<el-tabs v-model="activeKey" tab-position="left">
		<el-tab-pane name="aliPay" label="支付宝">
			<aliPayForm />
		</el-tab-pane>
		<el-tab-pane name="wxPay" label="微信">
			<wxPayForm />
		</el-tab-pane>
	</el-tabs>
</template>

<script setup name="payConfig">
	import aliPayForm from './aliPayForm.vue'
	import wxPayForm from './wxPayForm.vue'
	const activeKey = ref('aliPay')
</script>
