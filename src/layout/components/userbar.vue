<template>
	<div class="user-bar">
		<el-tooltip v-if="userInfo.isUseIm" content="云聊天" placement="bottom" effect="dark">
			<div class="screen panel-item hidden-sm-and-down" @click="clickIMessage">
				<template v-if="unreadCount">
					<el-badge :value="unreadCount" size="small">
						<message-outlined />
					</el-badge>
				</template>
				<template v-else>
					<message-outlined />
				</template>
			</div>
		</el-tooltip>
		<el-tooltip content="学习中心" placement="bottom" effect="dark">
			<div class="screen panel-item hidden-sm-and-down" @click="goStudy">
				<img src="/img/study.png" style="width: 18px" /><span class="ml-1">学习中心</span>
			</div>
		</el-tooltip>

		<el-tooltip content="问题反馈" placement="bottom" effect="dark">
			<div class="screen panel-item hidden-sm-and-down" @click="clickWenti">
				<FormOutlined />
			</div>
		</el-tooltip>

		<div v-if="!isMobile" class="screen panel-item hidden-sm-and-down" @click="fullscreen">
			<fullscreen-outlined />
		</div>
		<!-- <dev-user-message /> -->
		<a-dropdown class="user panel-item">
			<div class="user-avatar">
				<a-avatar :src="userInfo?.avatar" v-if="userInfo.avatar" />
				<div v-else>
					<avatar
						:name="userInfo.name"
						:background-color="tool.extractColorByName(userInfo.name)"
						color="#fff"
						:inline="true"
						:size="36"
					></avatar>
				</div>
				<label style="font-weight: 525; font-size: 14px">{{ userInfo.name }}</label>
			</div>
			<template #overlay>
				<a-menu>
					<a-menu-item key="uc" @click="handleUser('uc')">
						<UserOutlined style="margin-right: 8px" />
						<span>个人中心</span>
					</a-menu-item>
					<a-menu-item key="clearCache" @click="handleUser('clearCache')">
						<loading3-quarters-outlined style="margin-right: 8px" />
						<span>清理缓存</span>
					</a-menu-item>
					<a-menu-divider />
					<a-menu-item key="outLogin" @click="handleUser('outLogin')">
						<export-outlined style="margin-right: 8px" />
						<span>退出登录</span>
					</a-menu-item>
				</a-menu>
			</template>
		</a-dropdown>
		<!-- <a-dropdown v-if="!isMobile" class="panel-item">
			<global-outlined />
			<template #overlay>
				<a-menu :selected-keys="lang">
					<a-menu-item key="zh-cn" @click="handleIn18('zh-cn')">
						<span>简体中文</span>
					</a-menu-item>
					<a-menu-item key="en" @click="handleIn18('en')">
						<span>English</span>
					</a-menu-item>
				</a-menu>
			</template>
		</a-dropdown> -->
		<div v-if="setDrawer === 'true'" class="setting panel-item" @click="openSetting">
			<layout-outlined />
		</div>
	</div>

	<el-drawer v-model="drawer" :with-header="false" :size="1100" :destroy-on-close="true">
		<wentiAdd v-model="formData" :actionType="actionType" @resetInfo="resetInfo"></wentiAdd>
	</el-drawer>
	<!-- 整体风格设置抽屉 -->
	<a-drawer v-model:visible="settingDialog" :closable="false" width="300">
		<setting />
	</a-drawer>
	<transition name="fade">
		<WebIm v-show="store.chatDialogOpen"></WebIm>
	</transition>
	<SuspendBall v-if="userInfo.isUseDs" @handlepaly="clickDs"></SuspendBall>
</template>

<script setup>
	import screenFull from 'screenfull'
	import { message } from 'ant-design-vue'
	import Setting from './setting.vue'
	import router from '@/router'
	import tool from '@/utils/tool'
	import loginApi from '@/api/auth/loginApi'
	import { globalStore } from '@/store'
	import { ElMessage, ElMessageBox, ElNotification } from 'element-plus'
	import wentiAdd from '@/views/branch/wenti/wenti-add.vue'
	import { storeToRefs } from 'pinia/dist/pinia'
	const settingDialog = ref(false)
	const setDrawer = ref(import.meta.env.VITE_SET_DRAWER)
	const store = globalStore()
	const isMobile = computed(() => {
		return store.isMobile
	})
	// console.log(store, 'store')
	// const userInfo = ref(tool.data.get('USER_INFO'))
	const { userInfo } = storeToRefs(store)
	const userName = ref(userInfo.value?.userName || '')

	// 个人信息
	const handleUser = (key) => {
		if (key === 'uc') {
			router.push({ path: '/usercenter' })
		}
		if (key === 'clearCache') {
			ElMessageBox.confirm('确认清理所有缓存？', '提示', {
				confirmButtonText: '确定',
				cancelButtonText: '取消',
				type: 'warning'
			})
				.then(() => {
					message.loading('正在清理中...', 1)
					tool.data.clear()
					setTimeout(() => {
						router.replace({ path: '/login' })
						location.reload()
					}, 100)
				})
				.catch((error) => {})
		}
		if (key === 'outLogin') {
			ElMessageBox.confirm('确认退出当前用户？', '提示', {
				confirmButtonText: '确定',
				cancelButtonText: '取消',
				type: 'warning'
			})
				.then(() => {
					// 取得缓存中的token
					const token = tool.data.get('TOKEN')
					const param = {
						token: token
					}
					message.loading('退出中...', 1)
					loginApi
						.logout(param)
						.then(() => {
							// 清理掉个人的一些信息
							tool.data.remove('TOKEN')
							tool.data.remove('USER_INFO')
							tool.data.remove('MENU')
							tool.data.remove('PERMISSIONS')
							router.replace({ path: '/login' })
						})
						.catch(() => {
							tool.data.clear()
							router.replace({ path: '/login' })
							location.reload()
						})
				})
				.catch((error) => {})
		}
	}

	// 设置抽屉
	const openSetting = () => {
		settingDialog.value = true
	}
	// 全屏
	const fullscreen = () => {
		const element = document.documentElement
		if (screenFull.isEnabled) {
			screenFull.toggle(element)
		}
	}
	const drawer = ref(false)
	const actionType = ref('add')
	const formData = ref({})
	function clickWenti() {
		drawer.value = true
	}

	function clickIMessage() {
		store.chatDialogOpen = !store.chatDialogOpen
	}
	function clickDs() {
		store.dsDialogOpen = !store.dsDialogOpen
	}
	function resetInfo() {
		nextTick(() => {
			drawer.value = false
		})
	}

	function goStudy() {
		// window.open(`http://10.0.22.72:9797/login?phone=${userInfo.value.account}`)

		window.open(`https://study.hbjkjt.com/login?phone=${userInfo.value.account}`)
	}
	/*--------im相关----------*/
	const unreadCount = ref(0)
	window.addEventListener('message', (event) => {
		if (event.origin == 'http://10.0.33.83:11001' || event.origin == 'https://im.hbjkjt.com') {
			// console.log(event, 'event')
			const { count, info } = event.data
			unreadCount.value = count
			if (info) {
				ElNotification({
					title: info[0].senderNickname,
					message: info[0].textElem.content,
					type: 'success',
					position: 'bottom-right',
					onClick: () => {
						store.chatDialogOpen = true
					}
				})
			}
		}
	})
	onMounted(() => {
		store.chatDialogOpen = false
	})
</script>

<style lang="scss" scoped>
	:deep(.ant-modal) {
		top: 20px;
	}
	:deep(.ant-modal-content) {
		border-radius: 10px;
	}
	.user-bar {
		display: flex;
		align-items: center;
		height: 100%;
	}
	.user-bar .user-avatar {
		height: 49px;
		display: flex;
		align-items: center;
	}
	.user-bar .user-avatar label {
		display: inline-block;
		margin-left: 5px;
		cursor: pointer;
	}
	.setting {
		margin-right: 10px;
	}
</style>
<style>
	.fade-enter-active,
	.fade-leave-active {
		transition: opacity 0.5s ease;
	}

	.fade-enter-from,
	.fade-leave-to {
		opacity: 0;
	}
</style>
