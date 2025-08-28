<template>
	<!-- 经典布局 -->
	<template v-if="layout === 'classical'">
		<a-layout>
			<a-layout-sider
				v-if="!ismobile"
				v-model:collapsed="menuIsCollapse"
				:trigger="null"
				collapsible
				:theme="sideTheme"
				width="210"
			>
				<header id="snowyHeaderLogo" class="snowy-header-logo">
					<div class="snowy-header-left">
						<div class="logo-bar">
							<img class="logo" :src="sysBaseConfig.SNOWY_SYS_LOGO" />
							<span>{{ sysBaseConfig.SNOWY_SYS_NAME }}</span>
						</div>
					</div>
				</header>
				<div :class="menuIsCollapse ? 'aminui-side isCollapse' : 'aminui-side'">
					<div class="adminui-side-scroll">
						<a-menu
							v-model:openKeys="openKeys"
							v-model:selectedKeys="selectedKeys"
							:theme="sideTheme"
							mode="inline"
							@select="onSelect"
						>
							<NavMenu :nav-menus="menu" :todoCount="todoCount" :readCount="readCount" />
						</a-menu>
					</div>
				</div>
			</a-layout-sider>
			<!-- 手机端情况下的左侧菜单 -->
			<Side-m v-if="ismobile" />
			<!-- 右侧布局 -->
			<a-layout>
				<div id="snowyHeader" class="snowy-header">
					<div class="snowy-header-left" style="padding-left: 0px">
						<div v-if="!ismobile" class="panel-item hidden-sm-and-down" @click="menuIsCollapseClick">
							<MenuUnfoldOutlined v-if="menuIsCollapse" />
							<MenuFoldOutlined v-else />
						</div>
						<ModuleMenu @switchModule="switchModule" />
						<Topbar v-if="!ismobile && breadcrumbOpen" />
					</div>
					<div class="snowy-header-right">
						<Userbar />
					</div>
				</div>
				<!-- 多标签 -->
				<TagsMenu v-if="!ismobile && layoutTagsOpen" />
				<a-layout-content class="main-content-wrapper">
					<div id="adminui-main" class="adminui-main">
						<router-view v-slot="{ Component }">
							<keep-alive :include="keepLiveRoute">
								<component :is="Component" v-if="routeShow" :key="$route.name" />
							</keep-alive>
						</router-view>
						<iframeView />
					</div>
				</a-layout-content>
			</a-layout>
		</a-layout>
	</template>

	<!-- 双排菜单布局 -->
	<template v-else-if="layout === 'doublerow'">
		<a-layout>
			<a-layout-sider v-if="!ismobile" width="80" :theme="sideTheme" :trigger="null" collapsible>
				<header id="snowyHeaderLogo" class="snowy-header-logo">
					<div class="snowy-header-left">
						<div class="logo-bar">
							<router-link to="/">
								<img class="logo" :title="sysBaseConfig.SNOWY_SYS_NAME" :src="sysBaseConfig.SNOWY_SYS_LOGO" />
							</router-link>
						</div>
					</div>
				</header>
				<a-menu v-model:selectedKeys="doublerowSelectedKey" :theme="sideTheme" class="snowy-doublerow-layout-menu">
					<a-menu-item
						v-for="item in menu"
						:key="item.path"
						style="
							text-align: center;
							border-radius: 2px;
							height: auto;
							line-height: 20px;
							flex: none;
							display: block;
							padding: 12px 0 !important;
						"
						@click="showMenu(item)"
					>
						<a
							v-if="item.meta && item.meta.type === 'link'"
							:href="item.path"
							target="_blank"
							@click.stop="() => {}"
						></a>
						<template #icon>
							<component :is="item.meta.icon" style="padding-left: 10px" />
						</template>
						<div class="snowy-doublerow-layout-menu-item-fort-div">
							<span class="snowy-doublerow-layout-menu-item-fort-div-span">
								{{ item.meta.title }}
							</span>
						</div>
					</a-menu-item>
				</a-menu>
			</a-layout-sider>
			<a-layout-sider
				v-if="!ismobile"
				v-show="layoutSiderDowbleMenu"
				v-model:collapsed="menuIsCollapse"
				:trigger="null"
				width="170"
				collapsible
				:theme="secondMenuSideTheme"
			>
				<div v-if="!menuIsCollapse" id="snowyDoublerowSideTop" class="snowy-doublerow-side-top">
					<h2 class="snowy-title">{{ pmenu.meta.title }}</h2>
				</div>
				<a-menu
					v-model:collapsed="menuIsCollapse"
					v-model:openKeys="openKeys"
					v-model:selectedKeys="selectedKeys"
					mode="inline"
					:theme="secondMenuSideTheme"
					@select="onSelect"
				>
					<NavMenu :nav-menus="nextMenu" />
				</a-menu>
			</a-layout-sider>
			<!-- 手机端情况下的左侧菜单 -->
			<Side-m v-if="ismobile" />
			<a-layout>
				<div id="snowyHeader" class="snowy-header">
					<div class="snowy-header-left" style="padding-left: 0px">
						<div v-if="!ismobile" class="panel-item hidden-sm-and-down" @click="menuIsCollapseClick">
							<MenuUnfoldOutlined v-if="menuIsCollapse" />
							<MenuFoldOutlined v-else />
						</div>
						<ModuleMenu @switchModule="switchModule" />
						<Topbar v-if="!ismobile && breadcrumbOpen" />
					</div>
					<div class="snowy-header-right">
						<Userbar />
					</div>
				</div>
				<!-- 多标签 -->
				<TagsMenu v-if="!ismobile && layoutTagsOpen" />
				<a-layout-content class="main-content-wrapper">
					<div id="adminui-main" class="adminui-main">
						<router-view v-slot="{ Component }">
							<keep-alive :include="keepLiveRoute">
								<component :is="Component" v-if="routeShow" :key="$route.name" />
							</keep-alive>
						</router-view>
						<iframeView />
						<div class="main-bottom-wrapper">
							<a style="color: #a0a0a0" :href="sysBaseConfig.SNOWY_SYS_COPYRIGHT_URL" target="_blank">{{
								sysBaseConfig.SNOWY_SYS_COPYRIGHT
							}}</a>
						</div>
					</div>
				</a-layout-content>
			</a-layout>
		</a-layout>
	</template>

	<!-- 退出最大化 -->
	<div class="main-maximize-exit" @click="exitMaximize">
		<fullscreen-exit-outlined style="color: #fff" />
	</div>
</template>

<script setup>
	import SideM from './components/sideM.vue'
	import Topbar from './components/topbar.vue'
	import TagsMenu from './components/tags.vue'
	import NavMenu from './components/NavMenu.vue'
	import Userbar from './components/userbar.vue'
	import ModuleMenu from './components/moduleMenu.vue'
	import { ThemeModeEnum } from '@/utils/enum'
	import tool from '@/utils/tool'
	import { useGlobalStore, keepAliveStore } from '@/store'
	import { storeToRefs } from 'pinia'
	import iframeView from './components/iframeView.vue'

	const route = useRoute()
	const router = useRouter()

	/*-----vue2数据部分----*/
	const userdataInfo = ref(tool.data.get('USER_INFO'))
	const menu = ref([])
	const moduleMenu = ref([])
	const nextMenu = ref([])
	const pmenu = ref({})
	const doublerowSelectedKey = ref([])
	const layoutSiderDowbleMenu = ref(true)
	const onSelectTag = ref(false)
	const selectedKeys = ref([])
	const openKeys = ref([])
	const openKeysOther = ref([])
	const myTimer = ref('')
	const globalStore = useGlobalStore()
	const {
		theme,
		ismobile,
		layout,
		layoutTagsOpen,
		menuIsCollapse,
		breadcrumbOpen,
		topHanderThemeColorOpen,
		topHanderThemeColorSpread,
		topHanderThemeColor,
		sideUniqueOpen,
		sysBaseConfig,
		todoCount,
		readCount
	} = storeToRefs(globalStore)
	const keepStore = keepAliveStore()
	const { keepLiveRoute, routeShow } = storeToRefs(keepStore)
	const sideTheme = computed(() => {
		const currentTheme = theme.value
		return currentTheme === ThemeModeEnum.REAL_DARK ? ThemeModeEnum.DARK : currentTheme
	})
	const secondMenuSideTheme = computed(() => {
		const currentTheme = theme.value
		return currentTheme === ThemeModeEnum.REAL_DARK ? ThemeModeEnum.DARK : ThemeModeEnum.LIGHT
	})
	//菜单高亮
	function showThis() {
		pmenu.value = route.meta.breadcrumb ? route.meta.breadcrumb[0] : {}
		const nextTickMenu = filterUrl(pmenu.value.children)
		nextTick(() => {
			let routeMenu = filterUrl(pmenu.value.children)
			const active = route.meta.active || route.fullPath
			const parentPathArray = getParentKeys(routeMenu, active)
			if (parentPathArray) {
				const modelPidKey = getParentKeys(moduleMenu.value, route.path)
				moduleMenu.value.forEach((item) => {
					if (modelPidKey.includes(item.path)) {
						tagSwitchModule(item.id)
					}
				})
				const parentPath = parentPathArray[parentPathArray.length - 1]
				const nextMenuTemp = nextTickMenu.filter((item) => item.path === parentPath)[0].children
				if (nextMenuTemp) {
					nextMenu.value = nextTickMenu.filter((item) => item.path === parentPath)[0].children
				}
			}
			selectedKeys.value = new Array(active)
			if (!onSelectTag.value || sideUniqueOpen.value) {
				const pidKey = getParentKeys(pmenu.value.children, active)
				openKeys.value = pidKey
			}
			// 双排菜单下
			if (layout.value === 'doublerow') {
				setDoubleRowSelectedKey()
			}
		})
	}
	// 设置双排菜单下的首列默认选中
	function setDoubleRowSelectedKey() {
		const pidKey = getParentKeys(menu.value, selectedKeys.value.toString())
		nextTick(() => {
			const pidKeyArray = []
			for (const key in pidKey) {
				pidKeyArray.push(key)
			}
			layoutSiderDowbleMenu.value = pidKeyArray.length > 1
		})
		// 设置第一排选中的
		menu.value.forEach((item) => {
			if (pidKey !== undefined) {
				if (pidKey[pidKey.length - 1].toString() === item.path) {
					doublerowSelectedKey.value = [item.path]
				}
			}
		})
	}
	// 通过标签切换应用
	function tagSwitchModule(id) {
		// 将此模块的唯一值加入缓存
		tool.data.set('SNOWY_MENU_MODULE_ID', id)
		globalStore.setModule(id)
		// 正儿八百的菜单
		menu.value = moduleMenu.value.filter((item) => item.id === id)[0].children
	}
	// 获取上级keys
	function getParentKeys(data, val) {
		// 递归父级key
		for (const element of data) {
			if (element.path === val) {
				return [element.path]
			}
			if (element.children) {
				const far = getParentKeys(element.children, val)
				if (far) {
					return far.concat(element.path)
				}
			}
		}
	}
	// 切换顶栏颜色
	function switchoverTopHanderThemeColor() {
		try {
			// 界面顶栏设置颜色
			const header = document.getElementById('snowyHeader')
			topHanderThemeColorOpen.value
				? header.classList.add('snowy-header-primary-color')
				: header.classList.remove('snowy-header-primary-color')
			// eslint-disable-next-line no-empty
		} catch (e) {}
		// 判断是否开启了通栏
		try {
			const headerLogin = document.getElementById('snowyHeaderLogo')
			topHanderThemeColorSpread.value
				? headerLogin.classList.add('snowy-header-logo-primary-color')
				: headerLogin.classList.remove('snowy-header-logo-primary-color')
			// eslint-disable-next-line no-empty
		} catch (e) {}
		// 如果是双排菜单，吧第二排的也给渲染了
		if (layout.value === 'doublerow') {
			try {
				const snowyDoublerowSideTop = document.getElementById('snowyDoublerowSideTop')
				topHanderThemeColorSpread.value
					? snowyDoublerowSideTop.classList.add('snowy-doublerow-side-top-primary-color')
					: snowyDoublerowSideTop.classList.remove('snowy-doublerow-side-top-primary-color')
				// eslint-disable-next-line no-empty
			} catch (e) {}
		}
	}
	function onLayoutResize() {
		const clientWidth = document.body.clientWidth
		globalStore.setIsmobile(clientWidth < 992)
	}
	// 切换应用
	function switchModule(id) {
		let currentMenu = moduleMenu.value
		if (currentMenu.length > 0) {
			// showThis()
			const menus = currentMenu.filter((item) => item.id === id)[0].children
			if (menus.length > 0) {
				// 将此模块的唯一值加入缓存
				tool.data.set('SNOWY_MENU_MODULE_ID', id)
				// 正儿八百的菜单
				menu.value = filterUrl(menus)
				const path = traverseChild(menu.value)
				router.push({ path })
			} else {
				message.warning('该模块下无任何菜单')
			}
		}
	}
	// 遍历获取子集
	function traverseChild(menu) {
		if (menu[0].children !== undefined) {
			if (menu[0].children.length > 0) {
				return traverseChild(menu[0].children)
			} else {
				return menu[0].path
			}
		} else {
			return menu[0].path
		}
	}
	// 当菜单被选中时
	function onSelect(obj) {
		onSelectTag.value = true
		const pathLength = obj.keyPath.length
		const path = obj.keyPath[pathLength - 1]
		router.push({ path })
		// 设置选中
		selectedKeys.value = obj.selectedKeys
	}
	// 双排菜单下点击显示右侧分栏
	function showMenu(route) {
		pmenu.value = route
		if (pmenu.value.children) {
			nextMenu.value = filterUrl(pmenu.value.children)
		}
		if (!route.children || route.children.length === 0) {
			layoutSiderDowbleMenu.value = false
			router.push({ path: route.path })
		} else {
			layoutSiderDowbleMenu.value = false
		}
		if (layout.value === 'doublerow') {
			doublerowSelectedKey.value = [route.path]
		}
	}
	// 菜单展开/关闭的回调
	function onOpenChange(keys) {
		if (sideUniqueOpen.value) {
			// 获取最新的
			const openKey = keys[keys.length - 1]
			if (keys.length > 1) {
				// 获取上级
				openKeys.value = getParentKeys(menu.value, openKey)
			} else {
				openKeys.value = Array.of(openKey) // new Array(openKey);
			}
		} else {
			openKeys.value = keys
		}
	}
	// 转换外部链接的路由
	function filterUrl(map) {
		const newMap = []
		// eslint-disable-next-line no-unused-expressions
		map &&
			map.forEach((item) => {
				let temp = {
					...item
				}
				temp.meta = item.meta ? item.meta : {}
				// 处理隐藏
				if (item.meta.hidden) {
					return false
				}
				// 处理http
				if (item.meta.type === 'iframe') {
					temp.path = `/i/${item.name}`
				}
				// 递归循环
				if (item.children && item.children.length > 0) {
					temp.children = filterUrl(item.children)
				}
				newMap.push(temp)
			})
		return newMap
	}
	function menuIsCollapseClick() {
		globalStore.toggleConfig('menuIsCollapse')
	}
	// 退出最大化
	function exitMaximize() {
		document.getElementById('app').classList.remove('main-maximize')
	}
	watch(route, () => {
		// 清理选中的
		selectedKeys.value = []
		showThis()
	})
	watch(
		layout,
		(val) => {
			document.body.setAttribute('data-layout', val)
			if (val.includes('doublerow')) {
				setDoubleRowSelectedKey()
			}
			nextTick(() => {
				switchoverTopHanderThemeColor()
			})
		},
		{ immediate: true }
	)
	// 直接监听ref的变化
	watch(topHanderThemeColorOpen, () => {
		switchoverTopHanderThemeColor()
	})
	watch(topHanderThemeColorSpread, () => {
		switchoverTopHanderThemeColor()
	})
	function setCreated() {
		// 获取待办数量
		if (userdataInfo.value) {
			myTimer.value = window.setInterval(async () => {
				await globalStore.getTodoCount()
			}, 100 * 1000)
		}
		// 判断浏览器宽度，顺手加入缓存
		onLayoutResize()
		window.addEventListener('resize', onLayoutResize)
		moduleMenu.value = router.getMenu()
		// 获取缓存中的菜单模块是哪个
		const menuModuleId = tool.data.get('SNOWY_MENU_MODULE_ID')
		let currentMenu = []
		if (menuModuleId) {
			// 防止切换一个无此应用的人
			const module = router.getMenu().filter((item) => item.id === menuModuleId)
			if (module.length > 0) {
				currentMenu = module[0].children
			} else {
				currentMenu = router.getMenu()[0].children
			}
		} else {
			currentMenu = router.getMenu()[0].children
		}
		menu.value = filterUrl(currentMenu)
		showThis()
	}
	setCreated()
	onBeforeUnmount(() => {
		clearInterval(myTimer.value)
	})
	onMounted(async () => {
		switchoverTopHanderThemeColor()
		await globalStore.getTodoCount()
		// 登录第一次没值，刷新后有值
		nextTick(() => {
			if (keepLiveRoute.value.length === 0) {
				keepStore.initKeepLiveRoute()
			}
		})
	})
</script>
