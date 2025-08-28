import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/prj/exp/dev/${url}`, ...arg)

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
	// 生成打印Excel
	genExcel(data) {
		return request('genExcel', data, 'post')
	},
	// 报销统计
	totalPage(data) {
		return request('totalPage', data, 'get')
	}
}
