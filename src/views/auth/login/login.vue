<template>
	<div class="login_background">
		<video id="v1" autoplay loop muted class="login_video" v-if="!ismobile">
			<!-- <source src="@/assets/4k60.mp4" type="video/mp4" /> -->
			<source src="https://yun.hbjkjt.com/assets/yun/4k60.mp4" type="video/mp4" />
		</video>
		<div class="login_main">
			<div class="login_config">
				<a-dropdown>
					<global-outlined />
					<template #overlay>
						<a-menu>
							<a-menu-item
								v-for="item in lang"
								:key="item.value"
								:command="item"
								:class="{ selected: config.lang === item.value }"
								@click="configLang(item.value)"
							>
								{{ item.name }}
							</a-menu-item>
						</a-menu>
					</template>
				</a-dropdown>
			</div>

			<div class="login-form">
				<a-card style="max-height: 420px; max-width: 450px; border-radius: 10px">
					<!-- <div @click="changeLoginType">
						<img v-if="loginType === 'userAccount'" src="@/assets/3-1扫码.png" alt="" class="login-qrcode" />
						<img v-else src="@/assets/3-2扫码.png" alt="" class="login-qrcode" />
					</div> -->
					<div v-if="loginType === 'userAccount'">
						<div class="login-header">
							<div class="logo">
								<img :alt="sysBaseConfig.SNOWY_SYS_NAME" :src="sysBaseConfig.SNOWY_SYS_LOGO" />
								<label>建科云平台</label>
							</div>
						</div>
						<a-tabs v-model:activeKey="activeKey">
							<a-tab-pane key="userAccount" :tab="$t('login.accountPassword')">
								<a-form ref="loginForm" :model="ruleForm" :rules="rules">
									<a-form-item name="account">
										<a-input
											v-model:value="ruleForm.account"
											:placeholder="$t('login.accountPlaceholder')"
											size="large"
											@keyup.enter="login"
										>
											<template #prefix>
												<UserOutlined class="login-icon-gray" />
											</template>
										</a-input>
									</a-form-item>
									<a-form-item name="password">
										<a-input-password
											v-model:value="ruleForm.password"
											:placeholder="$t('login.PWPlaceholder')"
											size="large"
											autocomplete="off"
											@keyup.enter="login"
										>
											<template #prefix>
												<LockOutlined class="login-icon-gray" />
											</template>
										</a-input-password>
									</a-form-item>
									<a-form-item name="validCode" v-if="captchaOpen === 'true'">
										<a-row :gutter="8">
											<a-col :span="17">
												<a-input
													v-model:value="ruleForm.validCode"
													:placeholder="$t('login.validLaceholder')"
													size="large"
													@keyup.enter="login"
												>
													<template #prefix>
														<verified-outlined class="login-icon-gray" />
													</template>
												</a-input>
											</a-col>
											<a-col :span="7">
												<img :src="validCodeBase64" class="login-validCode-img" @click="loginCaptcha" />
											</a-col>
										</a-row>
									</a-form-item>

									<a-form-item>
										<span style="color: #0d84ff" @click="clickForget" class="pointer">找回密码 ！</span>
									</a-form-item>
									<a-form-item>
										<a-button type="primary" class="w-full" :loading="loading" round size="large" @click="login"
											>{{ $t('login.signIn') }}
										</a-button>
									</a-form-item>
								</a-form>

								<!-- 忘记密码弹框 -->
								<a-modal v-model:visible="visibleForget" :width="500" title="忘记密码" :footer="null">
									<phoneFindForm ref="findPwdRef" @closeForget="closeForget" />
								</a-modal>
							</a-tab-pane>
							<a-tab-pane key="userSms" :tab="$t('login.phoneSms')" force-render>
								<phoneLoginForm />
							</a-tab-pane>
						</a-tabs>
					</div>
					<div v-else>
						<div class="qrTitle">建科App扫码登录</div>
						<div class="text-center mt-5">
							<img :src="codeImage" style="width: 250px; height: 250px" alt="" />
						</div>
					</div>
				</a-card>
			</div>
		</div>
	</div>
</template>

<script setup>
	import loginApi from '@/api/auth/loginApi'
	import phoneLoginForm from './phoneLoginForm.vue'
	import phoneFindForm from './phoneFindForm.vue'
	import smCrypto from '@/utils/smCrypto'
	import { required } from '@/utils/formRules'
	import { afterLogin } from './util'
	import configData from '@/config'
	import configApi from '@/api/dev/configApi'
	import tool from '@/utils/tool'
	import { globalStore, iframeStore, keepAliveStore, viewTagsStore } from '@/store'
	import Swal from 'sweetalert'
	import { Swall } from '@/utils/common'
	import { storeToRefs } from 'pinia'
	import { ElMessage, ElMessageBox } from 'element-plus'
	const { proxy } = getCurrentInstance()
	const visibleForget = ref(false)
	const activeKey = ref('userAccount')
	const captchaOpen = ref(configData.SYS_BASE_CONFIG.SNOWY_SYS_DEFAULT_CAPTCHA_OPEN)
	const validCodeBase64 = ref('')
	const loading = ref(false)

	// 扫码登录开始
	const myTimer = ref('')
	const loginType = ref('userAccount')
	const codeImage = ref('')
	const uuid = ref('')
	function changeLoginType() {
		loginType.value = loginType.value == 'userAccount' ? 'userSms' : 'userAccount'
		if (loginType.value == 'userSms') {
			myTimer.value = window.setInterval(async () => {
				await getToken()
			}, 2000)
		} else {
			window.clearInterval(myTimer.value)
		}
	}
	//判断当前URL是否是旧的登录页面
	async function checkUrl() {
		let url = window.location.href
		console.log(1111, url)
		console.log(222, url.indexOf('hbjkjt'))

		// if (url.indexOf('yun.hbjkjt.com') > -1 || url.indexOf('hbjkjt') > -1) {
		if (url.indexOf('hbjkjt') > -1) {
			window.location.href = 'http://yun.hbjkjt.com/'
			// ElMessageBox.alert('建科云已更换网址，请前往新网址登录并收藏，谢谢！', '通知', {
			// 	confirmButtonText: '前往',
			// 	showClose: false,
			// 	callback: () => {
			// 		window.location.href = 'https://yun.hbjkjt.com'
			// 	}
			// })
		} else {
			return
		}
	}
	async function getToken() {
		//获取token
		const ret = await loginApi.getToken({ uuid: uuid.value })
		if (ret.code == 200) {
			await afterLogin(ret.data)
		}
	}

	// 扫码登录结束
	const ruleForm = reactive({
		account: '',
		password: '',
		validCode: '',
		validCodeReqNo: '',
		autologin: false
	})

	const rules = reactive({
		account: [required(proxy.$t('login.accountError'), 'blur')],
		password: [required(proxy.$t('login.PWError'), 'blur')]
	})
	const lang = ref([
		{
			name: '简体中文',
			value: 'zh-cn'
		},
		{
			name: 'English',
			value: 'en'
		}
	])
	const config = ref({
		lang: tool.data.get('APP_LANG') || proxy.$CONFIG.LANG,
		theme: tool.data.get('APP_THEME') || 'default'
	})

	const store = globalStore()
	const kStore = keepAliveStore()
	const iStore = iframeStore()
	const vStore = viewTagsStore()
	const ismobile = store.ismobile
	const setSysBaseConfig = store.setSysBaseConfig
	const clearKeepLive = kStore.clearKeepLive
	const clearIframeList = iStore.clearIframeList
	const clearViewTags = vStore.clearViewTags

	const sysBaseConfig = computed(() => {
		return store.sysBaseConfig
	})

	onMounted(() => {
		nextTick(() => {
			// checkUrl()
		})
		let formData = ref(configData.SYS_BASE_CONFIG)
		configApi.configSysBaseList().then((data) => {
			if (data) {
				data.forEach((item) => {
					formData.value[item.configKey] = item.configValue
				})
				captchaOpen.value = formData.value.SNOWY_SYS_DEFAULT_CAPTCHA_OPEN
				tool.data.set('SNOWY_SYS_BASE_CONFIG', formData.value)
				setSysBaseConfig(formData.value)
				refreshSwitch()
			}
		})
	})
	onBeforeUnmount(() => {
		window.clearInterval(myTimer.value)
	})
	function clickForget() {
		visibleForget.value = true
	}
	function closeForget() {
		visibleForget.value = false
	}
	onBeforeMount(() => {
		clearViewTags()
		clearKeepLive()
		clearIframeList()
	})

	// 监听语言
	watch(
		() => config.value.lang,
		(newValue) => {
			proxy.$i18n.locale = newValue
			tool.data.set('APP_LANG', newValue)
		}
	)
	// 主题
	watch(
		() => config.value.theme,
		(newValue) => {
			document.body.setAttribute('data-theme', newValue)
		}
	)
	// 通过开关加载内容
	const refreshSwitch = () => {
		// 判断是否开启验证码
		if (captchaOpen.value === 'true') {
			// 加载验证码
			loginCaptcha()
			// 加入校验
			rules.validCode = [required(proxy.$t('login.validError'), 'blur')]
		}
	}

	// 获取验证码
	const loginCaptcha = () => {
		loginApi.getPicCaptcha().then((data) => {
			validCodeBase64.value = data.validCodeBase64
			ruleForm.validCodeReqNo = data.validCodeReqNo
		})
	}
	//登陆
	const loginForm = ref()
	const login = async () => {
		loginForm.value
			.validate()
			.then(async () => {
				loading.value = true
				const loginData = {
					account: ruleForm.account,
					// 密码进行SM2加密，传输过程中看到的只有密文，后端存储使用hash
					password: smCrypto.doSm2Encrypt(ruleForm.password),
					validCode: ruleForm.validCode,
					validCodeReqNo: ruleForm.validCodeReqNo
				}

				// 获取token
				// loginApi.login(loginData).then((loginToken) => {
				// 	afterLogin(loginToken)
				// }).catch(() => {
				// 	loading.value = false
				// 	loginCaptcha()
				// })

				// 获取token
				try {
					const ret = await loginApi.login(loginData)

					if (ruleForm.password == '123456') {
						tool.data.set('passwordVulnerable', true)
						tool.data.set('passwordVulnerableSwitch', true)
					} else {
						tool.data.set('passwordVulnerable', false)
						tool.data.set('passwordVulnerableSwitch', false)
					}
					if (ret.code == 200) {
						await afterLogin(ret.data)
					} else {
						Swall('error', ret.msg)

						loading.value = false
						loginCaptcha()
					}
				} catch (err) {}
			})
			.catch(() => {})
	}

	const configLang = (key) => {
		config.value.lang = key
	}
</script>
<style lang="less">
	@import 'login';
	.login-qrcode {
		margin: 5px 5px 0 0;
		width: 50px;
		height: 50px;
		position: absolute;
		top: 0;
		right: 0;
		background-size: 100% 100%;
	}
	.login-qrcode:hover {
		cursor: pointer;
		opacity: 0.8;
	}
	.qrTitle {
		margin-top: 15px;
		font-size: 20px;
		font-weight: bold;
		text-align: center;
	}
</style>
