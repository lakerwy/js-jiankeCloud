import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/report/hetong/${url}`, ...arg)

export default {
	listReport(data) {
		return request('listReport', data, 'get')
	}
}
