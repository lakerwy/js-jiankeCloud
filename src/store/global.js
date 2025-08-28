import { defineStore } from 'pinia'
import { changeColor } from '@/utils/themeUtil'
import config from '@/config'
import { message } from 'ant-design-vue'
import tool from '@/utils/tool'
import _ from 'lodash'
import userApi from '@/api/sys/userApi'
import orgApi from '@/api/sys/orgApi'
import { GetAllDictKeyVale } from '@/api/jianli'
import { userAll, orgAll, getDingdings } from '@/api/webapp'
import partnerApi from '@/api/info/partnerApi'
import { getProcessCount } from '@/api/yun/commonApi'

const toolDataGet = (key) => {
	return tool.data.get(key)
}

// 获取缓存中的，如果取不到那就用配置的
const getCacheConfig = (value) => {
	const data = toolDataGet(value)
	if (data === null) {
		return config[value]
	}
	return data
}

/**
 * deprecated 请使用 useGlobalStore
 */
export const globalStore = defineStore({
	id: 'global',
	state: () => ({
		// 移动端布局
		ismobile: false,
		// 布局
		layout: getCacheConfig('SNOWY_LAYOUT'),
		// 菜单是否折叠 toggle
		menuIsCollapse: getCacheConfig('SNOWY_MENU_COLLAPSE'),
		// 侧边菜单是否排他展开
		sideUniqueOpen: getCacheConfig('SNOWY_SIDE_UNIQUE_OPEN'),
		// 多标签栏
		layoutTagsOpen: getCacheConfig('SNOWY_LAYOUT_TAGS_OPEN'),
		// 是否展示面包屑
		breadcrumbOpen: getCacheConfig('SNOWY_BREADCRUMD_OPEN'),
		// 顶栏是否应用主题色
		topHanderThemeColorOpen: getCacheConfig('SNOWY_TOP_HANDER_THEME_COLOR_OPEN'),
		// 顶栏主题色通栏
		topHanderThemeColorSpread: getCacheConfig('SNOWY_TOP_HANDER_THEME_COLOR_SPREAD'),
		// 模块坞
		moduleUnfoldOpen: getCacheConfig('SNOWY_MODULE_UNFOLD_OPEN'),
		// 主题
		theme: getCacheConfig('SNOWY_THEME'),
		// 主题颜色
		themeColor: toolDataGet('SNOWY_THEME_COLOR') || config.COLOR,
		// 整体表单风格
		formStyle: getCacheConfig('SNOWY_FORM_STYLE'),
		// 用户信息
		userInfo: toolDataGet('USER_INFO') || {},
		bigType: 'Math',
		// 聊天对话框开关
		chatDialogOpen: true,
		dsDialogOpen: false,
		// 系统配置
		sysBaseConfig: toolDataGet('SNOWY_SYS_BASE_CONFIG') || config.SYS_BASE_CONFIG,
		allUserList: [1],
		deptDictionary: toolDataGet('deptDictionary') || {},
		userDictionary: toolDataGet('userDictionary') || {},
		managerArray: toolDataGet('managerArray') || [],
		regionalManagerDictionary: toolDataGet('regionalManagerDictionary') || {},
		directorIdArray: toolDataGet('directorIdArray') || [],
		todoCount: toolDataGet('todoCount') || 0,
		readCount: toolDataGet('readCount') || 0,
		module: getCacheConfig('SNOWY_MENU_MODULE_ID')
	}),
	getters: {},
	actions: {
		setIsmobile(key) {
			this.ismobile = key
		},
		setLayout(key) {
			this.layout = key
		},
		setTheme(key) {
			this.theme = key
			const closeMessage = message.loading(`加载中...`)
			changeColor(this.themeColor, key).then(closeMessage)
		},
		setThemeColor(key) {
			this.themeColor = key
			const closeMessage = message.loading(`加载中...`)
			changeColor(key, this.theme).then(closeMessage)
		},
		initTheme() {
			const closeMessage = message.loading(`加载中...`)
			changeColor(this.themeColor, this.theme).then(closeMessage)
		},
		toggleConfig(key) {
			this[key] = !this[key]
		},
		setFormStyle(key) {
			this.formStyle = key
		},
		setUserInfo(key) {
			this.userInfo = key
		},
		setSysBaseConfig(key) {
			this.sysBaseConfig = key
		},
		async getUserList() {
			const ret = await userAll()
			this.allUserList = ret.data
			tool.data.set('allUserList', ret.data)

			// 部门下的用户
			let deptUsers = _.groupBy(ret.data, 'firstOrgName')
			tool.data.set('deptUsers', deptUsers)
		},
		async getDeptDictionary() {
			const ret = await orgAll()
			const deptDict = _.keyBy(ret.data, 'id')
			this.deptDictionary = deptDict
			tool.data.set('deptDictionary', deptDict)
		},
		async getAllDept() {
			const ret = await orgAll()
			const allDept = ret.data
			tool.data.set('alldeptDictionary', allDept)
		},
		async getUserDictionary() {
			const ret = await userAll()
			const userDict = _.keyBy(ret.data, 'id')
			this.userDictionary = userDict
			tool.data.set('userDictionary', userDict)
		},
		async getDingDictionary() {
			const ret = await getDingdings()
			const dingDict = _.keyBy(ret.data, 'userId')
			tool.data.set('dingDictionary', dingDict)
		},
		async getAllDictionary() {
			const ret = await GetAllDictKeyVale()
			tool.data.set('allDictionary', ret.data)
		},
		// 大区经理字典
		async getRegionalDictionary() {
			const ret = await partnerApi.listGroup()
			if (ret.code === 200) {
				ret.data.map((item) => {
					if (item.region === '全部') {
						let infoList = item.infoList

						tool.data.set('managerArray', _.map(infoList, 'regionalManager'))
						let managerDict = infoList.reduce((result, item) => {
							const key = item.regionalManager
							if (!result[key]) {
								result[key] = []
							}
							result[key].push(item)
							return result
						}, {})
						tool.data.set('regionalManagerDictionary', managerDict)
					}
				})
			}
		},
		// 部门负责人数组
		async getDirectorIdArray() {
			const ret = await orgAll()
			let arr = _.map(ret.data, 'directorId')
			let directorIdArray = arr.filter((item) => item)

			tool.data.set('directorIdArray', directorIdArray)
		},
		// 待办数量
		async getTodoCount() {
			const resp = await getProcessCount()
			if (resp.code === 200) {
				this.todoCount = resp.data.todoCount
				this.readCount = resp.data.readCount
				tool.data.set('todoCount', resp.data.todoCount)
				tool.data.set('readCount', resp.data.readCount)
			}
		},
		setModule(key) {
			this.module = key
		}
	}
})

export const useGlobalStore = globalStore
