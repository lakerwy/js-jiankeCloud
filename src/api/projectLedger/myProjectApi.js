import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/prj/por/${url}`, ...arg)

export default {
	page(data) {
		return request('page', data, 'get')
	},
	add(data) {
		return request('add', data, 'post')
	},
	edit(data) {
		return request('edit', data, 'post')
	},
	delete(data) {
		return request('delete', data)
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	pageList(data) {
		return request('pageList', data, 'get')
	},
	getTaskListByPrjId(data) {
		return request('task/getTaskListByPrjId', data, 'get')
	},
	getReportListByPrjId(data) {
		return request('report/getReportListByPrjId', data, 'get')
	},
	getHtListByPrjId(data) {
		return request('getHtListByPrjId', data, 'get')
	},
	getRecListByPrjId(data) {
		return request('getRecListByPrjId', data, 'get')
	},
	getOwnerListByPrjId(data) {
		return request('owner/settle/getOwnerListByPrjId', data, 'get')
	},
	getPpcListByPrjId(data) {
		return request('getPpcListByPrjId', data, 'get')
	},
	getSubListByPrjId(data) {
		return request('getSubListByPrjId', data, 'get')
	},
	getSubSettleListByPrjId(data) {
		return request('getSubSettleListByPrjId', data, 'get')
	},
	getPisListByPrjId(data) {
		return request('getPisListByPrjId', data, 'get')
	},
	getRpmListByPrjId(data) {
		return request('getRpmListByPrjId', data, 'get')
	},
	getSignListByPrjId(data) {
		return request('getSignListByPrjId', data, 'get')
	},
	getSiteListByPrjId(data) {
		return request('getSiteListByPrjId', data, 'get')
	},
	getMemberListByPrjId(data) {
		return request('getMemberListByPrjId', data, 'get')
	},
	getWarnListByPrjId(data) {
		return request('getWarnListByPrjId', data, 'get')
	},
	updateRec(data) {
		return request('updateRec', data, 'post')
	},
	updatePorWarn(data) {
		return request('updatePorWarn', data, 'post')
	}
}
