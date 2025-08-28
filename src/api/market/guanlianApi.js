import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/rural/Tbprojectsysrelation/${url}`, ...arg)

export default {
	page(data) {
		return request('relationPage', data, 'get')
	},
	add(data) {
		return request('relationAdd', data, 'post')
	},
	addBatch(data) {
		return request('relationAddBatch', data, 'post')
	},
	edit(data) {
		return request('relationEdit', data, 'post')
	},
	delete(data) {
		return request('relationDelete', data)
	},
	detail(data) {
		return request('relationDetail', data, 'get')
	}
}
