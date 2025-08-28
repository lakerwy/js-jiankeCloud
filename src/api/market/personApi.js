import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/rural/Tbpersonperformance/${url}`, ...arg)

export default {
	page(data) {
		return request('personPage', data, 'get')
	},
	add(data) {
		return request('personAdd', data, 'post')
	},
	addBatch(data) {
		return request('personAddBatch', data, 'post')
	},
	edit(data) {
		return request('personEdit', data, 'post')
	},
	delete(data) {
		return request('personDelete', data)
	},
	detail(data) {
		return request('personDetail', data, 'get')
	}
}
