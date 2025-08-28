import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/prj/debit/${url}`, ...arg)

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
	// 确认归还
	sure(data) {
		return request('sure', data, 'post')
	},
	cancel(data) {
		return request('cancel', data, 'post')
	}
}
