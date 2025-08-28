import { baseRequest } from '@/utils/requestWebapp'
const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/${url}`, ...arg)

class taskInfoHttp {
	static page(data) {
		return request('taskInfo/page', data, 'get')
	}
	static add(data) {
		return request('taskInfo/add', data, 'post')
	}
	static edit(data) {
		return request('taskInfo/edit', data, 'post')
	}
	static delete(data) {
		return request('taskInfo/delete', data, 'post')
	}
	static detail(data) {
		return request('taskInfo/detail', data, 'get')
	}
}

class taskGroupHttp {
	static page(data) {
		return request('taskGroup/page', data, 'get')
	}
}

class taskFileHttp {
	static page(data) {
		return request('taskFile/page', data, 'get')
	}
	static add(data) {
		return request('taskFile/add', data, 'post')
	}
	static edit(data) {
		return request('taskFile/edit', data, 'post')
	}
	static delete(data) {
		return request('taskFile/delete', data, 'post')
	}
	static detail(data) {
		return request('taskFile/detail', data, 'get')
	}
}

export { taskInfoHttp, taskGroupHttp, taskFileHttp }
