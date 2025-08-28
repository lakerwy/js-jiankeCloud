import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/prj/exp/${url}`, ...arg)

export default {
	// 下载打印模板
	genExcel(data) {
		return request('genExcel', data, 'post', {
			responseType: 'blob'
		})
	},

	// 数据导入
	importRuralData(data) {
		return request('importRuralData', data, 'post')
	}
}
