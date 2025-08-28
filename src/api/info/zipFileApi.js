import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/dev/file/${url}`, ...arg)

export default {
	// 解压缩
	unZip(data) {
		return request('unZip', data, 'get')
	}
}
