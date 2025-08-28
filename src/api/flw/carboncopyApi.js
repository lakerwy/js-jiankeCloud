import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/flwapp/flw/carboncopy/${url}`, ...arg)

export default {
	add(data) {
		return request('add', data, 'post')
	},
}
