import request from '@/utils/requestWebapp'
import qs from 'qs'

// 登录
export function login(data) {
	return request({
		url: '/api/net/api/sys/user/Login',
		headers: { 'content-type': 'application/x-www-form-urlencoded' },
		method: 'post',
		data: qs.stringify(data)
	})
}

// 获取短信验证码
export function getSmsCode(data) {
	return request({
		url: '/api/net/api/sys/user/GetSmsCode',
		method: 'get',
		params: data
	})
}

// 校验短信验证码
export function checkSmsCode(data) {
	return request({
		url: 'api/sys/user/CheckSmsCode',
		method: 'post',
		headers: { 'content-type': 'application/json' },
		data: data
	})
}

// 钉钉扫码
export function dingdingScan(data) {
	return request({
		url: '/api/net/api/sys/user/DingDingLogin',
		method: 'get',
		params: data
	})
}

export function dingtalkGoo(data) {
	return request({
		url: '/api/net/api/sys/user/ToDoDingDingApplication',
		headers: { 'content-type': 'application/x-www-form-urlencoded' },
		method: 'post',
		data: qs.stringify(data)
	})
}

export function getInfo(data) {
	return request({
		url: '/api/net/api/sys/user/Get',
		method: 'get',
		params: data
	})
}

// 登出
export function logout() {
	return request({
		url: '/api/net/api/sys/user/LogOut',
		method: 'get'
	})
}

// 访问目录权限
export function menuUrls(data) {
	return request({
		url: '/api/net/api/sys/resource/GetUserPermission',
		method: 'get',
		params: data
	})
}

// 字典集
export function getAllDictionary(data) {
	return request({
		url: '/api/net/api/sys/Dict/GetAllDictKeyVale',
		method: 'get',
		params: data
	})
}

// 获取部门字典
export function getDeptDictionary(data) {
	return request({
		url: '/api/net/api/sys/dept/GetDeptDictionary',
		method: 'get',
		params: data
	})
}

// 获取部门树
export function getDeptZTree(data) {
	return request({
		url: '/api/net/api/sys/dept/GetDeptZTree',
		method: 'get',
		params: data
	})
}

// 获取部门下员工
export function getDeptUsers(data) {
	return request({
		url: '/api/net/api/sys/user/GetDeptUsersPageList',
		method: 'get',
		params: data
	})
}

// 部门、角色、员工 - 综合搜索
export function getDeptUserRole(data) {
	return request({
		url: '/api/net/api/sys/user/GetDeptUserRoleList',
		method: 'get',
		params: data
	})
}

// 搜索
export function getUserPage(data) {
	return request({
		url: '/api/net/api/sys/user/GetPageList',
		method: 'get',
		params: data
	})
}
// 获取全部有效用户
export function GetAllUser(data) {
	return request({
		url: '/api/net/api/sys/user/GetAllUser',
		method: 'get',
		params: data
	})
}

// 获取角色下的用户
export function getUsersByRolename(data) {
	return request({
		url: '/api/net/api/sys/role/GetUserInfoByRoleName',
		method: 'get',
		params: data
	})
}

// 用户新增
export function userAdd(data) {
	return request({
		url: '/api/net/api/sys/user/Add',
		method: 'post',
		headers: { 'content-type': 'application/json' },
		data: data
	})
}

// 用户详情
export function getUserDetail(data) {
	return request({
		url: '/api/net/api/sys/user/Get',
		method: 'get',
		params: data
	})
}

// 用户删除
export function userDelete(data) {
	return request({
		url: '/api/net/api/sys/user/Delete',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data: data
	})
}

// 修改密码
export function modifyPassword(data) {
	return request({
		url: 'api/sys/user/ReSetPassword',
		method: 'post',
		headers: { 'content-type': 'application/json' },
		data: data
	})
}

// 重置密码
export function resetPassword(data) {
	return request({
		url: '/api/net/api/sys/user/ResetUserPasswordAsync',
		method: 'post',
		headers: { 'content-type': 'application/x-www-form-urlencoded' },
		data: qs.stringify(data)
	})
}

// 分配部门
export function assignDept(data) {
	return request({
		url: '/api/net/api/sys/user/GetUserDept',
		method: 'get',
		params: data
	})
}

// 保存部门
export function saveDept(data) {
	return request({
		url: '/api/net/api/sys/user/SaveUserDept',
		method: 'post',
		headers: { 'content-type': 'application/json' },
		data: data
	})
}

// 分配角色
export function assignRole(data) {
	return request({
		url: '/api/net/api/sys/user/RoleBox',
		method: 'get',
		params: data
	})
}

// 保存角色
export function saveRole(data) {
	return request({
		url: '/api/net/api/sys/user/RoleBoxSave',
		method: 'post',
		headers: { 'content-type': 'application/json' },
		data: data
	})
}

// 保存主管
export function setUserManager(data) {
	return request({
		url: '/api/net/api/sys/user/SetUserManager',
		method: 'post',
		data: data
	})
}

// 所有用户的字典
export function getUserDictionary(data) {
	return request({
		url: '/api/net/api/sys/user/GetUserDictionary',
		method: 'get',
		params: data
	})
}
