import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/center/user/${url}`, ...arg)

export default {
	syncToUserAdd(data) {
		return request('syncToUserAdd', data, 'post')
	}
}
