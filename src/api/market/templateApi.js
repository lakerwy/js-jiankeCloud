import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/webapp/rural/Tbcorpperformance/${url}`, ...arg)

export default {
	// 下载用户导入模板
	downloadImportUserTemplate(data) {
		return request('downloadImportUserTemplate', data, 'get', {
			responseType: 'blob'
		})
	},

	// 数据导入
	importRuralData(data) {
		return request('importRuralData', data, 'post')
	}
}
