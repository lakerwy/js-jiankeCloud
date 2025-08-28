import qs from 'qs'
import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/rez/${url}`, ...arg)
// 会议预约
export default {
	page(data) {
		return request('page', data, 'get', {
			paramsSerializer: {
				serialize: function (params) {
					return qs.stringify(params, { arrayFormat: 'repeat' })
				}
			}
		})
	},
	add(data) {
		return request('add', data, 'post')
	},

	edit(data) {
		return request('edit', data, 'post')
	},
	delete(data) {
		return request('delete', data)
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	conferenceRoom(data) {
		return request('conferenceRoom', data, 'get')
	},
	conferenceTimeList(data) {
		return request('conferenceTimeList', data, 'get')
	},
	// 根据人员获取会议预约
	userRezPage(data) {
		return request('userRezPage', data, 'get')
	},
	// 参与人发送消息
	sendJoinMsg(data) {
		return request('sendJoinMsg', qs.stringify(data), 'post')
	}
}
