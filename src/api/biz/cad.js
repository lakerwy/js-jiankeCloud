import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/cad/web/${url}`, ...arg)
/**
 * 人员接口api
 *
 * @author yubaoshan
 * @date 2022-09-22 22:33:20
 */
class cadProfessionHttp {
	static page(data) {
		return request('profession/page', data, 'get')
	}
	static add(data) {
		return request('profession/add', data, 'post')
	}
	static edit(data) {
		return request('profession/edit', data, 'post')
	}
	static delete(data) {
		return request('profession/delete', data, 'post')
	}
	static all(data) {
		return request('profession/all', data, 'get')
	}
}
class cadUserHttp {
	static page(data) {
		return request('user/page', data, 'get')
	}
	static add(data) {
		return request('user/add', data, 'post')
	}
	static addBatch(data) {
		return request('user/addBatch', data, 'post')
	}
	static edit(data) {
		return request('user/edit', data, 'post')
	}
	static delete(data) {
		return request('user/delete', data, 'post')
	}
	static detail(data) {
		return request('user/detail', data, 'get')
	}
	static setProfession(data) {
		return request('user/setProfession', data, 'post')
	}
	static userByProfessionId(data) {
		return request('user/userByProfessionId', data, 'get')
	}
}

class cadStageHttp {
	static page(data) {
		return request('stage/page', data, 'get')
	}
	static add(data) {
		return request('stage/add', data, 'post')
	}
	static edit(data) {
		return request('stage/edit', data, 'post')
	}
	static delete(data) {
		return request('stage/delete', data, 'post')
	}
	static all(data) {
		return request('stage/all', data, 'get')
	}
}

class cadProjectHttp {
	static page(data) {
		return request('project/page', data, 'get')
	}
	static add(data) {
		return request('project/add', data, 'post')
	}
	static edit(data) {
		return request('project/edit', data, 'post')
	}
	static delete(data) {
		return request('project/delete', data, 'post')
	}
	static detail(data) {
		return request('project/detail', data, 'get')
	}
	static stageSubItem(data) {
		return request('project/stageSubItem', data, 'get')
	}
}

class cadSubItemHttp {
	static add(data) {
		return request('subItem/add', data, 'post')
	}
	static edit(data) {
		return request('subItem/edit', data, 'post')
	}
	static delete(data) {
		return request('subItem/delete', data, 'post')
	}
	static detail(data) {
		return request('subItem/detail', data, 'get')
	}
	static subItemUser(data) {
		return request('subItem/subItemUser', data, 'get')
	}
	static saveSubItemUser(data) {
		return request('subItem/saveSubItemUser', data, 'post')
	}
}

export { cadProfessionHttp, cadUserHttp, cadStageHttp, cadProjectHttp, cadSubItemHttp }
