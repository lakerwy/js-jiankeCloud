import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/iotapp/iot/device/${url}`, ...arg)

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
	operate(data) {
		return request('operate', data, 'post')
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	batchOperate(data) {
		return request('batchOperate', data, 'post')
	}
}
