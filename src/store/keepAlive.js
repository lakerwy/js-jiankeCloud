import { defineStore } from 'pinia'

export const keepAliveStore = defineStore({
	id: 'keepAlive',
	state: () => ({
		keepLiveRoute: ['drawingManage', 'plotRecordList', 'argList', 'subList', 'sealList'],
		routeKey: null,
		routeShow: true
	}),
	getters: {},
	actions: {
		initKeepLiveRoute() {
			this.keepLiveRoute = ['drawingManage', 'plotRecordList', 'argList', 'subList']
		},
		pushKeepLive(component) {
			if (!this.keepLiveRoute.includes(component)) {
				// 20230725 组件不缓存
				// this.keepLiveRoute.push(component)
			}
		},
		removeKeepLive(component) {
			const index = this.keepLiveRoute.indexOf(component)
			if (index !== -1) {
				this.keepLiveRoute.splice(index, 1)
			}
		},
		clearKeepLive() {
			this.keepLiveRoute = []
		},
		setRouteKey(key) {
			this.routeKey = key
		},
		setRouteShow(key) {
			this.routeShow = key
		},
		setRouteKeyAction(key) {
			this.setRouteKey(key)
		}
	}
})
