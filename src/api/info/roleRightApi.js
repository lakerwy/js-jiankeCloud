import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/role/${url}`, ...arg)

export default {
	roleRightPage(data) {
		return request('roleRightPage', data, 'get')
	}
}
