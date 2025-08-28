import request from '@/utils/requestWebapp'

export function getDeptZTree(query) {
	return request({
		url: '/api/net/api/sys/dept/GetDeptZTree',
		method: 'get',
		params: query
	})
}

// 部门详情
export function getDeptDetail(query) {
	return request({
		url: '/api/net/api/sys/dept/GetDeptDetail',
		method: 'get',
		params: query
	})
}

// 修改部门信息
export function updateDept(data) {
	return request({
		url: '/api/net/api/sys/dept/Update',
		method: 'put',
		headers: { 'content-type': 'application/json' },
		data: data
	})
}

// 删除部门
export function deleteDept(data) {
	return request({
		url: '/api/net/api/sys/dept/Delete',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data: data
	})
}
