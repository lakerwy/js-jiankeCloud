import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/social/resume/${url}`, ...arg)

export default {
	page(data) {
		return request('page', data, 'get')
	},
	delete(data) {
		return request('delete', data, 'post')
	},
	edit(data) {
		return request('edit', data, 'post')
	},
	add(data) {
		return request('add', data, 'post')
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	//页面上传新增简历
	save(data) {
		return request('save', data, 'post')
	},
	//发送短信
	send(data) {
		return request('send', data, 'post')
	},
	//提交个人信息
	submit(data) {
		return request('submit', data, 'post')
	},
	//短链接换长链接
	getLongUrl(data) {
		return request('getLongUrl', data, 'get')
	}
}
