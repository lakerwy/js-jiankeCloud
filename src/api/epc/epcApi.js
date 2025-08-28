import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/epc/create/${url}`, ...arg)

// epc 环境
export default {
	dataBase(data) {
		return request('dataBase', data, 'post')
	},
	table(data) {
		return request('table', data, 'post')
	},

	importUser(data) {
		return request('importUser', data, 'post')
	},
	connectDataBase(data) {
		return request('connectDataBase', data, 'post')
	},
	initData(data) {
		return request('initData', data, 'post')
	},
	yaml(data) {
		return request('yaml', data, 'post')
	},
	transferFile(data) {
		return request('transferFile', data, 'post')
	},
	commandSh(data) {
		return request('commandSh', data, 'post')
	},
	singleConf(data) {
		return request('singleConf', data, 'post')
	}
}
