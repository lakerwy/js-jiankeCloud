import { baseRequest } from '@/utils/requestWebapp'

// 钉钉月度考勤
const request = (url, ...arg) => baseRequest(`/api/webapp/sys/emp/${url}`, ...arg)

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
	setRequiredDay(data) {
		return request('setRequiredDay', data, 'post')
	}
}
