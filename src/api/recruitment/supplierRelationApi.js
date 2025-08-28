import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/procureapp/bp/relation/${url}`, ...arg)
// 会议室
export default {
	getBusinessAdminPhone(data) {
		return request('getBusinessAdminPhone', data, 'post')
	}
}
