import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/prj/exp/fee/${url}`, ...arg)
const requestExp = (url, ...arg) => baseRequest(`/api/bizapp/biz/prj/exp/${url}`, ...arg)

//  借支单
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
		return request('delete', data, 'post')
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	pageTotal(data) {
		return request('pageTotal', data, 'get')
	},
	monthTotal(data) {
		return requestExp('monthTotal', data, 'get')
	},
	check(data) {
		return requestExp('check', data, 'get')
	},
	// 投标费用单（冲账余额不为0）
	bidFeeSelect(data) {
		return requestExp('bidFee/select', data, 'get')
	}
}
