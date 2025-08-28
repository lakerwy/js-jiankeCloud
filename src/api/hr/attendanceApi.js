import qs from 'qs'
import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/userAttendance/${url}`, ...arg)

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
	info(data) {
		return request('info', data, 'get')
	},
	// 用户考勤概览
	attendanceDayPreview(data) {
		return request('attendanceDayPreview', data, 'get')
	},
	// 考勤概览-每日统计日期列表
	statPreviewDateList(data) {
		return request('statPreviewDateList', data, 'get')
	},
	// 考勤概览-月统计日期列表
	statPreviewMonthList(data) {
		return request('statPreviewMonthList', data, 'get')
	},
	// 考勤概览-每日统计
	dayStatPreview(data) {
		return request('dayStatPreview', data, 'get')
	},
	// 考勤概览-月统计
	monthStatPreview(data) {
		return request('monthStatPreview', data, 'get')
	},
	// 月统计-下载Excel
	monthExcel(data) {
		return request('monthExcel', data, 'get')
	},

	// 假勤分析
	attendanceAnalysis(data) {
		return request('attendanceAnalysis', data, 'get', {
			paramsSerializer: {
				serialize: function (params) {
					return qs.stringify(params, { arrayFormat: 'repeat' })
				}
			}
		})
	},

	// 异常打卡分页
	errorAtdPage(data) {
		return request('errorAtdPage', data, 'get')
	},
	// 异常打卡修改
	errorEdit(data) {
		return request('errorEdit', data, 'post')
	},
	// 异常打卡撤销
	revoke(data) {
		return request('revoke', data, 'get')
	},

	// 每日统计
	monthPreDayStat(data) {
		return request('monthPreDayStat', data, 'get')
	},

	// 原始记录
	original(data) {
		return request('original', data, 'get')
	}
}
