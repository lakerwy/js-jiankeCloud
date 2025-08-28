import Cookies from 'js-cookie'

const TokenKey = 'Admin-Token'
const UseridKey = 'workflowUserid'
export function getToken() {
	return Cookies.get(TokenKey)
}

export function setToken(token) {
	return Cookies.set(TokenKey, token)
}

export function removeToken() {
	return Cookies.remove(TokenKey)
}

export function getUserid() {
	return Cookies.get(UseridKey)
}

export function setUserid(userid) {
	return Cookies.set(UseridKey, userid)
}

export function removeUserid() {
	return Cookies.remove(UseridKey)
}

export function setUserList(list) {
	return localStorage.setItem('userList', JSON.stringify(list))
}
