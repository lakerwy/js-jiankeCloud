import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/server/${url}`, ...arg)

export default {
	// 下载用户导入模板
	downloadImportUserTemplate(data) {
		return request('downloadImportUserTemplate', data, 'get', {
			responseType: 'blob'
		})
	}
}
