<template>
	<el-tabs style="width: 100%" :bordered="false" v-model="noTitleKey" @tab-click="onTabChange">
		<el-tab-pane label="系统配置" name="sysConfig"> <SysConfig /></el-tab-pane>
		<el-tab-pane label="邮件配置" name="emailConfig"><EmailConfig /></el-tab-pane>
		<el-tab-pane label="短信配置" name="smsConfig"> <SmsConfig /></el-tab-pane>
		<el-tab-pane label="第三方配置" name="thirdConfig"><ThirdConfig /></el-tab-pane>
		<el-tab-pane label="支付配置" name="payConfig"> <PayConfig /></el-tab-pane>
		<el-tab-pane label="其他配置" name="otherConfig"> <other-config /></el-tab-pane>

		<!-- <p v-if="noTitleKey === 'sysConfig'">
			<SysConfig />
		</p>
		<p v-else-if="noTitleKey === 'emailConfig'">
			<EmailConfig />
		</p>
		<p v-else-if="noTitleKey === 'smsConfig'">
			<SmsConfig />
		</p>
		<p v-else-if="noTitleKey === 'fileConfig'">
			<FileConfig />
		</p>
		<p v-else-if="noTitleKey === 'thirdConfig'">
			<ThirdConfig />
		</p>
		<p v-else-if="noTitleKey === 'payConfig'">
			<PayConfig />
		</p>
		<p v-else-if="noTitleKey === 'otherConfig'">
			<other-config />
		</p> -->
	</el-tabs>
</template>

<script setup name="devConfig">
	import SysConfig from './sysConfig.vue'
	import EmailConfig from './emailConfig/index.vue'
	import SmsConfig from './smsConfig/index.vue'
	import FileConfig from './fileConfig/index.vue'
	import ThirdConfig from './thirdConfig/index.vue'
	import PayConfig from './payConfig/index.vue'
	import otherConfig from './otherConfig/index.vue'
	const key = ref('sysConfig')
	const noTitleKey = ref('sysConfig')

	const tabListNoTitle = [
		{
			key: 'sysConfig',
			tab: '系统配置'
		},
		{
			key: 'emailConfig',
			tab: '邮件配置'
		},
		{
			key: 'smsConfig',
			tab: '短信配置'
		},
		// {
		// 	key: 'fileConfig',
		// 	tab: '文件配置'
		// },
		{
			key: 'thirdConfig',
			tab: '第三方配置'
		},
		{
			key: 'payConfig',
			tab: '支付配置'
		},
		{
			key: 'otherConfig',
			tab: '其他配置'
		}
	]

	const onTabChange = (value, event) => {
		// if (type === 'key') {
		// 	key.value = value
		// } else if (type === 'noTitleKey') {
		// 	noTitleKey.value = value
		// }
	}
</script>
