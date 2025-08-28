import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/prj/exp/${url}`, ...arg)

//  费用报销|差旅费用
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
	// 投标费用单（冲账余额不为0）
	select(data) {
		return request('bidFee/select', data, 'get')
	},
	// 生成打印Excel
	genExcel(data) {
		return request('genExcel', data, 'post', {
			responseType: 'blob'
		})
	},
	// 报销统计
	totalPage(data) {
		return request('totalPage', data, 'get')
	}
}
