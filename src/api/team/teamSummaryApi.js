import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/orgPerf/summary/company/${url}`, ...arg)
const requestOrg = (url, ...arg) => baseRequest(`/api/bizapp/biz/orgPerf/summary/org/${url}`, ...arg)
const requestDept = (url, ...arg) => baseRequest(`/api/bizapp/biz/orgPerf/summary/funDept/${url}`, ...arg)
const requestTeam = (url, ...arg) => baseRequest(`/api/bizapp/biz/orgPerf/summary/team/${url}`, ...arg)

export default {
	list(data) {
		return request('list', data, 'get')
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	dataUpdateTime(data) {
		return request('dataUpdateTime', data, 'get')
	},
	orgList(data) {
		return requestOrg('list', data, 'get')
	},
	orgDetail(data) {
		return requestOrg('detail', data, 'get')
	},
	orgDataUpdateTime(data) {
		return requestOrg('dataUpdateTime', data, 'get')
	},
	deptList(data) {
		return requestDept('list', data, 'get')
	},
	deptDetail(data) {
		return requestDept('detail', data, 'get')
	},
	teamList(data) {
		return requestTeam('list', data, 'get')
	},
	teamDetail(data) {
		return requestTeam('detail', data, 'get')
	}
}
