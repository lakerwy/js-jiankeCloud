import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/school/resume/${url}`, ...arg)

// 简历库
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
	// 导入
	batchImport(data) {
		return request('batchImport', data, 'post')
	},
	// 上传
	upload(data) {
		return request('upload', data, 'post')
	},
	// 批量新增
	batchAdd(data) {
		return request('batchAdd', data, 'post')
	},
	// 个人信息提交
	submit(data) {
		return request('submit', data, 'post')
	},
	// 人资初审
	status(data) {
		return request('status', data, 'post')
	}
}
