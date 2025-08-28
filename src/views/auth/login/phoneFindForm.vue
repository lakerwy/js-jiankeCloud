<template>
	<a-form ref="phoneLoginFormRef" :model="phoneFormData" :rules="formRules">
		<a-form-item name="phone">
			<a-input v-model:value="phoneFormData.phone" :placeholder="$t('login.phonePlaceholder')" size="large">
				<template #prefix>
					<mobile-outlined style="color: rgba(0, 0, 0, 0.25)" />
				</template>
			</a-input>
		</a-form-item>

		<!-- 图片验证码 -->
		<a-form-item name="validCode">
			<a-row :gutter="8">
				<a-col :span="17">
					<a-input v-model:value="phoneFormModalData.validCode" :placeholder="$t('login.validLaceholder')" size="large">
						<template #prefix>
							<verified-outlined style="color: rgba(0, 0, 0, 0.25)" />
						</template>
					</a-input>
				</a-col>
				<a-col :span="7">
					<img
						:src="validCodeBase64"
						style="border: 1px solid var(--border-color-split); cursor: pointer; width: 100%; height: 40px"
						@click="getPhonePicCaptcha"
					/>
				</a-col>
			</a-row>
		</a-form-item>

		<!-- 获取验证码 -->
		<a-form-item name="phoneValidCode">
			<a-row :gutter="8">
				<a-col :span="17">
					<a-input
						v-model:value="phoneFormData.phoneValidCode"
						:placeholder="$t('login.smsCodePlaceholder')"
						size="large"
					>
						<template #prefix>
							<mail-outlined style="color: rgba(0, 0, 0, 0.25)" />
						</template>
					</a-input>
				</a-col>
				<a-col :span="7">
					<a-button size="large" style="width: 100%" @click="getPhoneValidCode" :disabled="state.smsSendBtn">{{
						(!state.smsSendBtn && $t('login.getSmsCode')) || state.time + ' s'
					}}</a-button>
				</a-col>
			</a-row>
		</a-form-item>

		<!-- 新密码 -->
		<a-form-item name="newPassword">
			<a-input-password
				v-model:value="phoneFormData.newPassword"
				:placeholder="$t('login.newPwdPlaceholder')"
				size="large"
			>
				<template #prefix>
					<LockOutlined style="color: rgba(0, 0, 0, 0.25)" />
				</template>
			</a-input-password>
		</a-form-item>

		<a-form-item>
			<a-row :gutter="8">
				<a-col :span="7">
					<a-button style="width: 100%" round size="large" @click="backLogin">返回登录</a-button>
				</a-col>
				<a-col :span="17">
					<a-button type="primary" style="width: 100%" :loading="islogin" round size="large" @click="submitReset">{{
						$t('login.restPassword')
					}}</a-button>
				</a-col>
			</a-row>
		</a-form-item>
	</a-form>
</template>

<script setup name="phoneFindForm2">
	import { message } from 'ant-design-vue'
	import { nextTick, onMounted } from 'vue'
	import router from '@/router'
	import { required, rules } from '@/utils/formRules'
	import loginApi from '@/api/auth/loginApi'
	import smCrypto from '@/utils/smCrypto'
	import { Swall } from '@/utils/common'

	const phoneLoginFormRef = ref()
	const phoneFormData = ref({})
	const islogin = ref(false)
	let state = ref({
		time: 60,
		smsSendBtn: false
	})
	let formRules = ref({})
	const phoneValidCodeReqNo = ref('')

	// 点击获取短信验证码
	const getPhoneValidCode = () => {
		formRules.value.phone = [required(), rules.phone]
		delete formRules.value.phoneValidCode
		delete formRules.value.newPassword
		phoneLoginFormRef.value.validate().then(() => {
			// 获取短信
			handleOk()
		})
	}
	// 点击找回按钮
	const submitReset = () => {
		formRules.value.phone = [required(), rules.phone]
		formRules.value.phoneValidCode = [required(), rules.number]
		formRules.value.newPassword = [required()]
		// if (phoneFormData.value.newPassword) return Swall('error', '密码不能为123456')

		phoneLoginFormRef.value.validate().then(() => {
			// phoneFormData.value.validCode = phoneFormData.value.phoneValidCode
			// phoneFormData.value.validCodeReqNo = phoneValidCodeReqNo.value
			// phoneFormData.value.newPassword = smCrypto.doSm2Encrypt(phoneFormData.value.newPassword)
			let params = {
				...phoneFormData.value,
				validCode: phoneFormData.value.phoneValidCode,
				validCodeReqNo: phoneValidCodeReqNo.value,
				newPassword: smCrypto.doSm2Encrypt(phoneFormData.value.newPassword)
			}
			islogin.value = true
			loginApi
				.userFindPasswordByPhone(params)
				.then((res) => {
					if (res.code == 200) {
						backLogin()
						Swall('success', '找回成功')
					} else {
						Swall('error', res.msg)
					}
				})
				.finally(() => {
					islogin.value = false
				})
		})
	}

	// 弹框的
	const visible = ref(false)
	const phoneLoginFormModalRef = ref()
	const phoneFormModalData = ref({})
	const validCodeBase64 = ref('')
	const formModalRules = {
		validCode: [required(), rules.lettersNum]
	}
	const getPhonePicCaptcha = () => {
		loginApi.userGetPicCaptcha().then((res) => {
			const { data } = res
			validCodeBase64.value = data.validCodeBase64
			phoneFormModalData.value.validCodeReqNo = data.validCodeReqNo
		})
	}
	const handleCancel = () => {
		visible.value = false
	}
	const handleOk = () => {
		phoneFormModalData.value.phone = phoneFormData.value.phone
		// 禁用发送按钮，并设置为倒计时
		state.value.smsSendBtn = true
		const interval = window.setInterval(() => {
			if (state.value.time-- <= 0) {
				state.value.time = 60
				state.value.smsSendBtn = false
				window.clearInterval(interval)
			}
		}, 1000)
		loginApi.userFindPasswordGetPhoneValidCode(phoneFormModalData.value).then((res) => {
			const { data } = res
			if (res.code == 200) {
				const hide = message.loading('验证码发送中..', 0)
				phoneValidCodeReqNo.value = data
				// visible.value = false
				setTimeout(hide, 500)
			} else {
				clearInterval(interval)
				state.value.smsSendBtn = false
				Swall('error', res.msg)
				getPhonePicCaptcha()
			}
		})
	}
	// 定义emit事件
	const emit = defineEmits(['closeForget'])
	const backLogin = () => {
		emit('closeForget')
	}

	onMounted(() => {
		getPhonePicCaptcha()
	})
</script>

<style scoped></style>
