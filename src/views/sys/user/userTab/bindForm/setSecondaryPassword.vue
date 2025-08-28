<template>
	<xn-form-container title="设置二级密码" :width="550" :visible="visible" :destroy-on-close="true" @close="onClose">
		<a-form ref="formRef" :model="formData" :rules="rules" layout="vertical">
			<a-form-item name="phone" label="手机号">
				<a-row :gutter="8">
					<a-col :span="18">
						<a-input v-model:value="userPhoneNumber" disabled> </a-input>
					</a-col>
					<a-col :span="6">
						<a-button @click="getEmailValidCode" style="width: 100%" :disabled="state.smsSendBtn">{{
							(!state.smsSendBtn && $t('login.getSmsCode')) || state.time + ' s'
						}}</a-button>
					</a-col>
				</a-row>
			</a-form-item>
			<a-form-item name="phoneValidCode" label="验证码">
				<a-input v-model:value="formData.phoneValidCode" placeholder="请输入短信验证码"> </a-input>
			</a-form-item>
			<a-form-item label="二级密码：" name="secondPassword" has-feedback>
				<a-input
					v-model:value="formData.secondPassword"
					placeholder="请输入二级密码"
					type="password"
					allow-clear
					autocomplete="off"
				/>
			</a-form-item>
		</a-form>
		<template #footer>
			<a-button style="margin-right: 8px" @click="onClose">关闭</a-button>
			<a-button type="primary" :loading="submitLoading" @click="onSubmit">保存</a-button>
		</template>
		<a-modal v-model:visible="codeVisible" :width="400" title="机器验证" @cancel="codeVisible = false" @ok="handleOk">
			<a-form ref="phoneLoginFormModalRef" :model="phoneFormModalData" :rules="formModalRules">
				<a-form-item name="validCode">
					<a-row :gutter="8">
						<a-col :span="17">
							<a-input
								v-model:value="phoneFormModalData.validCode"
								:placeholder="$t('login.validLaceholder')"
								size="large"
							>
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
			</a-form>
		</a-modal>
	</xn-form-container>
</template>

<script setup name="updatePassword">
	import { required } from '@/utils/formRules'
	import userCenterApi from '@/api/sys/userCenterApi'
	import secondPwdApi from '@/api/info/secondPwdApi'
	import tool from '@/utils/tool'
	import { message } from 'ant-design-vue'
	const userInfo = ref(tool.data.get('USER_INFO'))
	const userPhoneNumber = computed(() => {
		return userInfo.value.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
	})

	const phoneFormModalData = ref({})
	const validCodeBase64 = ref('')
	let state = ref({
		time: 60,
		smsSendBtn: false
	})
	// 定义emit事件
	const emit = defineEmits({ successful: null })
	// 默认是关闭状态
	let visible = ref(false)
	let codeVisible = ref(false)
	const formRef = ref()
	// 表单数据
	const formData = ref({})
	const submitLoading = ref(false)

	// 打开抽屉
	const onOpen = () => {
		visible.value = true
	}
	// 关闭抽屉
	const onClose = () => {
		visible.value = false
	}
	// 点击获取邮箱验证码
	const getEmailValidCode = () => {
		// 显示弹框
		codeVisible.value = true
		// 获取内部图片验证码
		getPhonePicCaptcha()
	}

	const getPhonePicCaptcha = () => {
		userCenterApi.userGetPicCaptcha().then((data) => {
			validCodeBase64.value = data.validCodeBase64
			phoneFormModalData.value.validCodeReqNo = data.validCodeReqNo
		})
	}
	const phoneLoginFormModalRef = ref()
	const phoneValidCodeReqNo = ref('')
	const handleOk = () => {
		// 获取到里面的验证码，并发送短信
		phoneLoginFormModalRef.value.validate().then(() => {
			codeVisible.value = false
			// 发送短信，首先拿到刚刚输入的手机号
			phoneFormModalData.value.phone = userInfo.value.phone
			// 禁用发送按钮，并设置为倒计时
			state.value.smsSendBtn = true
			const interval = window.setInterval(() => {
				if (state.value.time-- <= 0) {
					state.value.time = 60
					state.value.smsSendBtn = false
					window.clearInterval(interval)
				}
			}, 1000)
			const hide = message.loading('验证码发送中..', 0)
			userCenterApi
				.userFindPasswordGetPhoneValidCode(phoneFormModalData.value)
				.then((data) => {
					phoneValidCodeReqNo.value = data
					codeVisible.value = false
					setTimeout(hide, 500)
				})
				.catch(() => {
					setTimeout(hide, 100)
					clearInterval(interval)
					state.value.smsSendBtn = false
				})
				.finally(() => {
					phoneFormModalData.value.validCode = ''
				})
		})
	}
	// 默认要校验的
	const rules = {
		secondPassword: [required('请输入二级密码')],
		phoneValidCode: [required('请输入验证码')]
	}
	const formModalRules = {
		validCode: [required('请输入验证码')]
	}
	// 提交数据
	const onSubmit = async () => {
		try {
			await formRef.value.validateFields()
			submitLoading.value = true
			if (!phoneValidCodeReqNo.value) {
				message.error('请先获取验证码')
				submitLoading.value = false
				return
			}
			secondPwdApi
				.setSecondPwd({
					validCode: formData.value.phoneValidCode,
					userId: userInfo.value.id,
					validCodeReqNo: phoneValidCodeReqNo.value ?? '',
					phone: userInfo.value.phone,
					secondPassword: formData.value.secondPassword
				})
				.then((ret) => {
					if (ret.code === 200) {
						formRef.value.resetFields()
						visible.value = false
						message.success('设置成功')
					} else {
						message.error(ret.msg)
					}
				})
				.finally(() => {
					submitLoading.value = false
				})
		} catch (error) {
			console.log(error)
		}
	}
	// 调用这个函数将子组件的一些数据和方法暴露出去
	defineExpose({
		onOpen
	})
</script>

<style scoped></style>
