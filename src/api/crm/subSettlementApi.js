import { baseRequest } from '@/utils/requestWebapp'
const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/subcontractSettlement/${url}`, ...arg)

// 分包合同结算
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

	// 校验 hetongId
	check(data) {
		return request('check', data, 'post')
	},
	// 项目前期拨付情况
	allotmentHis(data) {
		return request('allotmentHis', data, 'get')
	},
	// 未结算分包合同列表
	notSettlementList(data) {
		return request('notSettlementList', data, 'get')
	},
	// 分包拨付情况列表
	allotmentList(data) {
		return request('allotmentList', data, 'get')
	}
}
