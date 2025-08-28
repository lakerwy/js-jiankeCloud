import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/prj/settle/${url}`, ...arg)
// 项目款结算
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

	settleList(data) {
		return request('settleList', data, 'get')
	},
	//获取 审核通过 的【项目计划付款单】历史发票集合
	invoiceList(data) {
		return request('invoiceList', data, 'get')
	},
	// 获取 发票信息 分页
	invoicePage(data) {
		return request('invoicePage', data, 'get')
	}
}
