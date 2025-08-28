import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/ledger/allocation/${url}`, ...arg)
// 拨付台账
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
	// 项目最近一次累计回款金额
	recent(data) {
		return request('recent', data, 'get')
	},
	// 费用累计信息
	countAmount(data) {
		return request('countAmount', data, 'get')
	},
	// 导入
	importData(data) {
		return request('importData', data, 'post')
	}
}
