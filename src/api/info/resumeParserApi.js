import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/recruit/resumeParser/${url}`, ...arg)

export default {
	usageRemaining(data) {
		return request('usageRemaining', data, 'get')
	}
}
