import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/pan/file/${url}`, ...arg)

export default {
	createOfficeFile(data) {
		return request('createFile', data, 'post')
	},
	editOfficeFile(data) {
		return request('editOfficeFile', data, 'post')
	},
	previewOfficeFile(data) {
		return request('previewOfficeFile', data, 'post')
	}
}
