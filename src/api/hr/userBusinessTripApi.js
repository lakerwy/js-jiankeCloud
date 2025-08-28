import qs from 'qs'
import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/userBusinessTrip/${url}`, ...arg)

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
	// 用户出差申请
	addFlw(data) {
		return request('addFlw', data, 'post')
	},
	edit(data) {
		return request('edit', data, 'post')
	},
	// 用户出差申请数据修改
	editFlw(data) {
		return request('editFlw', data, 'post')
	},
	delete(data) {
		return request('delete', data)
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	// 申请加班用户表分页
	userWorkOtPage(data) {
		return request('userWorkOtPage', data, 'get')
	},
	// 加班时间计算
	countWorkHours(data) {
		return request('countWorkHours', data, 'get')
	}
}
