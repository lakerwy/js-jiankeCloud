import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/invoice/cost/bill/${url}`, ...arg)
export default {
	page(data) {
		return request('page', data, 'get')
	}
}
