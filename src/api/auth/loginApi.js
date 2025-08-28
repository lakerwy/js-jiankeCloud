import { baseRequest, nodeRequest } from '@/utils/requestWebapp'
const requestWeb = (url, ...arg) => baseRequest(`/api/webapp/auth/b/${url}`, ...arg)

const requestSys = (url, ...arg) => baseRequest(`/api/webapp/sys/userCenter/${url}`, ...arg)
const requestNode = (url, ...arg) => nodeRequest(`http://10.0.33.83:18081/${url}`, ...arg)
/**
 * 登录
 *
 * @author yubaoshan
 * @date 2022-09-22 22:33:20
 */
export default {
	// B端获取图片验证码
	getPicCaptcha(data) {
		return requestWeb('getPicCaptcha', data, 'get')
	},
	// B端获取手机验证码
	getPhoneValidCode(data) {
		return requestWeb('getPhoneValidCode', data, 'get', false)
	},
	// B端账号密码登录
	login(data) {
		return requestWeb('doLogin', data, 'post', false)
	},
	// B端手机验证码登录
	loginByPhone(data) {
		return requestWeb('doLoginByPhone', data, 'post', false)
	},
	// 退出
	logout(data) {
		return requestWeb('doLogout', data, 'get')
	},
	// 获取用户信息
	getLoginUser(data) {
		return requestWeb('getLoginUser', data, 'get')
	},
	/*---忘记密码相关---*/
	userFindPasswordByPhone(data) {
		return requestSys('findPasswordByPhone', data)
	},
	userGetPicCaptcha(data) {
		return requestSys('getPicCaptcha', data, 'get')
	},
	userFindPasswordGetPhoneValidCode(data) {
		return requestSys('findPasswordGetPhoneValidCode', data, 'get')
	},
	// 扫码登录
	generateQRCode(data) {
		return requestWeb('generateQRCode', data, 'get')
	},
	getToken(data) {
		return requestWeb('getToken', data, 'get')
	},
	getMyselfId(data) {
		return requestNode('myself/id', data, 'post')
	}
}
