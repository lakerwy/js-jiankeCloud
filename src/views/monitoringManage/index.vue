<template>
	<div class="main-content p-4">
		<div class="out-console-page-guide">
			<div class="page-guide-title">视频监控控制台</div>
			<a-tabs v-model:activeKey="activeKey" @change="paneChange">
				<a-tab-pane key="1" tab="视频监控"><videoPage ref="videoPageRef" /></a-tab-pane>
				<a-tab-pane key="2" tab="视频回放"><playbackPage ref="playbackPageRef" /></a-tab-pane>
				<!-- <a-tab-pane key="3" tab="设备管理" force-render>设备管理</a-tab-pane> -->
			</a-tabs>
		</div>

		<el-dialog
			:show-close="false"
			:close-on-click-modal="false"
			:close-on-press-escape="false"
			title="校验密码"
			width="600px"
			v-model="visible"
			style="border-radius: 10px"
		>
			<el-form :model="formData" label-width="120px" ref="formRef" :rules="rules" @submit.native.prevent>
				<el-form-item label="校验密码" required prop="secondPassword">
					<el-input placeholder="" type="password" v-model="formData.secondPassword" show-password></el-input>
				</el-form-item>
			</el-form>
			<div style="text-align: right; margin-top: -12px">
				<el-button link class="text-12 text-blue-500" type="primary" @click="sendYunpian()">发送短信验证码</el-button>
			</div>
			<div style="text-align: right; margin-top: 56px" class="mt-4">
				<el-button type="primary" @click="toHandeler">确定</el-button>
			</div>
		</el-dialog>
	</div>
</template>

<script setup>
	import videoPage from './components/video.vue'
	import playbackPage from './components/playback.vue'
	import { sendYunPianRetrun, getPagePhoneCode } from '@/api/webapp'
	import monitoringApi from '../../api/monitoring/monitoringApi'
	import { Swall } from '@/utils/common'
	import _ from 'lodash'

	const phoneNumbers = '13476079245'

	const templateCode = '6163186'
	const pass = 'Jianke@hik123'
	const phoneCode = ref('')

	const visible = ref(true)
	const formData = ref({
		secondPassword: ''
	})

	const rules = ref({
		secondPassword: [
			{
				required: true,
				message: '请输入二级密码',
				trigger: 'blur'
			}
		]
	})

	function handleCancel() {
		visible.value = false
	}

	function toHandeler() {
		if (
			(formData.value.secondPassword == phoneCode.value && phoneCode.value) ||
			formData.value.secondPassword == pass
		) {
			visible.value = false
		} else {
			Swall('error', '密码错误')
		}
	}

	const activeKey = ref('1')
	const deviceList = ref([])
	const accessToken = ref()
	const videoPageRef = ref()
	const playbackPageRef = ref()
	async function getAllList() {
		const res = await monitoringApi.getAllList({
			pageStart: 0,
			pageSize: 50
		})
		if (res.code == 200) {
			deviceList.value = _.groupBy(
				res.data?.data?.map((v) => {
					const groupName = v.deviceName.includes('-') ? v.deviceName.split('-')[0] : v.deviceName
					v.group = groupName
					return v
				}),
				'group'
			)
		}
	}
	async function getJKToken() {
		const res = await monitoringApi.getJKToken()
		if (res.code == 200) {
			accessToken.value = res.data
		}
	}
	async function getPhoneCode() {
		const ret = await getPagePhoneCode({
			phone: phoneNumbers
		})

		if (ret.code == 200) {
			phoneCode.value = ret.data
		} else {
			Swall('error', ret.msg)
		}
	}

	async function sendYunpian() {
		const ret = await sendYunPianRetrun({
			phoneNumbers: phoneNumbers,
			templateCode: templateCode
		})

		if (ret.code == 200) {
			phoneCode.value = ret.data
			Swall('success', '请查看手机短信验证码')
		} else {
			Swall('error', ret.msg)
		}
	}
	function paneChange(e) {}
	provide('deviceList', deviceList)
	provide('accessToken', accessToken)
	onMounted(async () => {
		await getJKToken()
		await getAllList()
		await getPhoneCode()
	})
</script>

<style lang="scss" scoped>
	.main-content {
		padding: 0px;
		margin: -11px -11px 0 -24px;
		background-color: rgba(0, 0, 0, 0.05);
		height: 100vh;
	}
	.out-console-page-guide {
		background: #fff;
		height: 98px;
		padding: 16px 32px 0;
		margin-bottom: 23px;
	}
	.page-guide-title {
		color: #000000d9;
		font-size: 20px;
		font-weight: 500;
		height: 28px;
		line-height: 28px;
		margin-bottom: 10px;
	}
</style>
