import config from '@/config'
import tool from '@/utils/tool'

// 系统路由
const routes = [
	{
		name: 'layout',
		path: '/',
		component: () => import('@/layout/index.vue'),
		redirect: tool.data.get('MENU') ? tool.data.get('MENU')[0].children[0].path : config.DASHBOARD_URL,
		children: [
			{
				name: 'cmsLiebiao',
				path: 'cms/liebiao',
				component: () => import('@/views/cmsManage/liebiao.vue'),
				meta: { title: '资讯中心' }
			},
			// {
			// 	name: 'cmsEdit',
			// 	path: 'cms/edit',
			// 	component: () => import('@/views/cmsManage/edit.vue'),
			// 	meta: { title: '文章编辑' }
			// },
			{
				name: 'cmsDetail',
				path: 'cms/detail',
				component: () => import('@/views/cmsManage/detail.vue'),
				meta: { title: '文章详情' }
			},
			{
				name: 'chanzhiAdd',
				path: 'chanzhi/add',
				component: () => import('@/views/branch//chanzhi/add.vue'),
				meta: { title: '产值填报' }
			},

			{
				name: 'hikvision',
				path: 'hikvision',
				component: () => import('@/views/other/hikvision.vue'),
				meta: { title: '智慧工地' }
			},

			{
				name: 'taskManagement',
				path: 'taskManagement',
				component: () => import('@/views/taskManagement/index.vue'),
				children: [
					{
						name: 'myTask',
						path: 'myTask',
						component: () => import('@/views/taskManagement/myTask.vue')
					},
					{
						name: 'myProject',
						path: 'myProject',
						component: () => import('@/views/taskManagement/myProject.vue')
					}
				],

				meta: { title: '任务管理' }
			},
			{
				path: '/ruleOnlineDetail',
				name: 'RuleOnlineDetail',
				component: () => import('@/views/index/components/ruleOnlineDetail.vue'),
				meta: {
					title: '制度归档详情'
				}
			},
			{
				path: '/projectLedger/myProjectDetail',
				name: 'myProjectDetail',
				// component: 'projectLedger/myProjectDetail',
				component: () => import('@/views/projectLedger/myProjectDetail.vue'),
				meta: {
					title: '我的项目详情',
					hidden: true
				}
			}
		]
	},
	{
		path: '/login',
		component: () => import('@/views/auth/login/login.vue'),
		meta: {
			title: '登录'
		}
	},
	{
		path: '/findpwd',
		component: () => import('@/views/auth/findPwd/index.vue'),
		meta: {
			title: '找回密码'
		}
	},
	{
		path: '/callback',
		component: () => import('@/views/auth/login/callback.vue'),
		meta: {
			title: '三方登录'
		}
	},
	{
		path: '/mapAudit',
		component: () => import('@/views/mapAudit/mapAudit.vue'),
		meta: {
			title: '校审记录'
		}
	},
	{
		path: '/qiandao',
		component: () => import('@/views/conference/qiandao.vue'),
		meta: {
			title: '会议签到'
		}
	},

	{
		path: '/privacy',
		component: () => import('@/views/tushen/privacy.vue'),
		meta: {
			title: '隐私政策'
		}
	},
	{
		path: '/onlyoffice',
		name: 'Onlyoffice',
		component: () => import('@/views/yunpan/OnlyOffice.vue'),
		meta: {
			title: '在线编辑预览'
		}
	},
	{
		path: '/raffle',
		name: 'Raffle',
		component: () => import('@/views/raffle/index.vue'),
		meta: {
			title: '抽奖系统'
		}
	},
	{
		path: '/deviceManageH5',
		name: 'deviceManageH5',
		component: () => import('@/views/deviceManage/show.vue'),
		meta: {
			title: '科科之家'
		}
	}
]

export default routes
