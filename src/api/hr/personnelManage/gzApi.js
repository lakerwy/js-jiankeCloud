import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/sub/gz/${url}`, ...arg)

export default {
	page(data) {
		return request('page', data, 'get')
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
	monthTotal(data) {
		return request('monthTotal', data, 'get')
	},
	yearReport(data) {
		return request('yearReport', data, 'get')
	},
	yearTotal(data) {
		return request('yearTotal', data, 'get')
	},
	genExcel(data) {
		return request('genExcel', data, 'post')
	},
	check(data) {
		return request('check', data, 'post')
	}
}
