import { baseRequest } from '@/utils/requestWebapp'
import { baseRequest as Request } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/prj/exp/cash/${url}`, ...arg)
const requestExcel = (url, ...arg) => Request(`/api/bizapp/biz/prj/exp/print/${url}`, ...arg)

//  借支单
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
		return request('delete', data, 'post')
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	// 累计未还金额
	ljNoBack(data) {
		return request('ljNoBack', data, 'get')
	},
	check(data) {
		return request('check', data, 'get')
	},
	select(data) {
		return request('select', data, 'get')
	},
	pageTotal(data) {
		return request('pageTotal', data, 'get')
	},
	genExcel(data) {
		return requestExcel('genExcel', data, 'post', {
			responseType: 'blob'
		})
	}
}
