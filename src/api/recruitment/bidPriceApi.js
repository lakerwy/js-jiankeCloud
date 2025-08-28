import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/procureapp/bp/platform/notice/${url}`, ...arg)
//竞价公告|询价公告|招标公告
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
	}
}
