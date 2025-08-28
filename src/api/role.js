import request from '@/utils/requestWebapp'

// 列表
export function getPageList(query) {
	return request({
		url: '/api/net/api/sys/role/GetPageList',
		method: 'get',
		params: query
	})
}

// 角色详情
export function getRoleDetail(query) {
	return request({
		url: '/api/net/api/sys/role/Get',
		method: 'get',
		params: query
	})
}

// 角色更新
export function updateRole(data) {
	return request({
		url: '/api/net/api/sys/role/Update',
		method: 'put',
		// headers: { 'content-type': 'application/x-www-form-urlencoded' },
		headers: { 'content-type': 'application/json' },
		data: data
	})
}

// 角色删除
export function deleteRole(data) {
	return request({
		url: '/api/net/api/sys/role/Delete',
		method: 'delete',
		// headers: { 'content-type': 'application/x-www-form-urlencoded' },
		headers: { 'content-type': 'application/json' },
		data: data
	})
}

// 分配资源
export function getBoxTree(query) {
	return request({
		url: '/api/net/api/sys/role/GetBoxTree',
		method: 'get',
		params: query
	})
}

// 保存资源
export function boxSave(data) {
	return request({
		url: '/api/net/api/sys/role/BoxSave',
		method: 'post',
		// headers: { 'content-type': 'application/x-www-form-urlencoded' },
		headers: { 'content-type': 'application/json' },
		data: data
	})
}

// 分配用户
export function getRoleUsers(query) {
	return request({
		url: '/api/net/api/sys/role/Users',
		method: 'get',
		params: query
	})
}

// 保存角色用户
export function saveRoleUser(data) {
	return request({
		url: '/api/net/api/sys/role/AddUser',
		method: 'post',
		// headers: { 'content-type': 'application/x-www-form-urlencoded' },
		headers: { 'content-type': 'application/json' },
		data: data
	})
}

// 删除角色用户
export function deleteRoleUser(data) {
	return request({
		url: '/api/net/api/sys/role/DeleteUser',
		method: 'post',
		// headers: { 'content-type': 'application/x-www-form-urlencoded' },
		headers: { 'content-type': 'application/json' },
		data: data
	})
}
