import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/invoice/sale/bill/${url}`, ...arg)
export default {
	page(data) {
		return request('page', data, 'get')
	}
}
