import axios from 'axios'
import { Modal, message, notification } from 'ant-design-vue'
import { ElMessageBox } from 'element-plus'
import { ElMessage } from 'element-plus'
import sysConfig from '@/config/index'
import tool from '@/utils/tool'
import router from '@/router'

// create an axios instance
const service = axios.create({
	baseURL: 'open.ys7.com',
	// withCredentials: true, // send cookies when cross-domain requests
	timeout: 20000 // request timeout
})

// request interceptor
service.interceptors.request.use(
	(config) => {
		// do something before request is sent
		config.headers['crossDomain'] = true

		// let each request carry token
		// ['X-Token'] is a custom headers key
		// please modify it according to the actual situation
		const token = tool.data.get('TOKEN')
		if (token) {
			config.headers['Token'] = sysConfig.TOKEN_PREFIX + token
		}
		// config.headers['Authorization'] = getToken()

		return config
	},
	(error) => {
		// do something with request error
		return Promise.reject(error)
	}
)

// response interceptor
service.interceptors.response.use(
	/**
	 * If you want to get http information such as headers or status
	 * Please return  response => response
	 */

	/**
	 * Determine the request status by custom code
	 * Here is just an example
	 * You can also judge the status by HTTP Status Code
	 */
	(response) => {
		const res = response.data
		// token 失效提示一次
		if (res.code === 401) {
			let tokenError = tool.data.get('tokenError')
			if (!tokenError) {
				tool.data.set('tokenError', true)

				ElMessageBox.alert('登录已失效， 请重新登录', '提示', {
					confirmButtonText: '确定',
					closeOnClickModal: false,
					showClose: false,
					showCancelButton: false,
					type: 'warning'
				})
					.then(() => {
						tool.data.remove('TOKEN')
						tool.data.remove('USER_INFO')
						tool.data.remove('MENU')
						tool.data.remove('PERMISSIONS')
						window.location.reload()
					})
					.catch((error) => {})
				return Promise.reject(res)
			}
		}
		if (res.code != 200 && res.code != 0 && res.code != 500) {
			if (res.code != 401) {
				ElMessage({
					message: res.msg || 'Error',
					type: 'error',
					duration: 5 * 1000
				})
			}

			return Promise.reject(res)
		} else {
			return res
		}
	},
	(error) => {
		return Promise.reject(error)
	}
)

// 适配器, 用于适配不同的请求方式
export const baseRequest = (url, value = {}, method = 'post', options = {}) => {
	url = 'https://open.ys7.com' + url
	if (method === 'post') {
		return service.post(url, value, options)
	} else if (method === 'get') {
		return service.get(url, { params: value, ...options })
	} else if (method === 'formdata') {
		// form-data表单提交的方式
		return service.post(url, qs.stringify(value), {
			headers: {
				'Content-Type': 'multipart/form-data'
			},
			...options
		})
	} else {
		// 其他请求方式，例如：put、delete
		return service({
			url: url,
			data: value,
			method: method,
			...options
		})
	}
}

export default service
