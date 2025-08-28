import axios from 'axios'
import { ElMessageBox, ElMessage } from 'element-plus'
import sysConfig from '@/config/index'
import tool from '@/utils/tool'
import { message } from 'ant-design-vue'

// create an axios instance
const service = axios.create({
	baseURL: `${import.meta.env.VITE_API_BASEURL}`,
	// withCredentials: true, // send cookies when cross-domain requests
	timeout: 60000 // request timeout
})
const tokenError = ref(false)
// request interceptor
service.interceptors.request.use(
	(config) => {
		// do something before request is sent
		config.headers['crossDomain'] = true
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
	(response) => {
		// 配置了blob，不处理直接返回文件流
		if (response.config.responseType === 'blob') {
			if (response.status === 200) {
				return response
			} else {
				message.warning('文件下载失败或此文件不存在')
				return
			}
		}
		const res = response.data
		if (res.errCode == 0) {
			return res
		}
		// token 失效提示一次
		// 弹出多个 dialog 会黑屏
		if (res.code === 401) {
			if (!tokenError.value) {
				tokenError.value = true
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
		if (res.code !== 200 && res.code !== 0 && res.code != 500 && res.code != 415) {
			if (res.code && res.code != 401) {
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
	url = sysConfig.API_URL + url
	if (method === 'post') {
		// post 分页
		return service.post(url, value, {
			headers: {
				size: value?.size,
				current: value?.current
			},
			...options
		})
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

const nodeApiUrl = import.meta.env.VITE_API_NODEURL
// 适配器, 用于适配不同的请求方式
export const nodeRequest = (url, value = {}, method = 'post', options = {}) => {
	url = url.includes('http') ? url : nodeApiUrl + url
	if (method === 'post') {
		// post 分页
		return service.post(url, value, {
			headers: {
				size: value?.size,
				current: value?.current
			},
			...options
		})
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
