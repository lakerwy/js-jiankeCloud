import { baseRequest } from '@/utils/requestWebapp'
import { baseRequest as downRequest } from '@/utils/request'
const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/salary/pay/${url}`, ...arg)
const requestStatic = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/salary/${url}`, ...arg)
const requestExport = (url, ...arg) => downRequest(`/api/webapp/sys/hr/salary/preview/${url}`, ...arg)

export default {
	page(data) {
		return request('page', data, 'get')
	},
	add(data) {
		return request('add', data, 'post')
	},

	edit(data) {
		return request('edit', data, 'post')
	},
	delete(data) {
		return request('delete', data)
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	searchPage(data) {
		return requestStatic('searchPage', data, 'get')
	},
	genCostReport(data) {
		return requestStatic('report/genCostReport', data, 'get')
	},
	genCost(data) {
		return requestStatic('report/genCost', data, 'post')
	},
	gzExport(data) {
		return requestExport('gzExport', data, 'get', {
			responseType: 'blob'
		})
	}
}
