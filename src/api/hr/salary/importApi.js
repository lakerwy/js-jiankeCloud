import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/hr/salary/import/${url}`, ...arg)

export default {
	standard(data) {
		return request('standard', data, 'post')
	},
	doImport(data) {
		return request('doImport', data, 'post')
	},
	subsidy(data) {
		return request('subsidy', data, 'post')
	},
	insGjjTax(data) {
		return request('insGjjTax', data, 'post')
	},
	importNoPayInsGjj(data) {
		return request('importNoPayInsGjj', data, 'post')
	},
	importPay(data) {
		return request('importPay', data, 'post')
	},
	attend(data) {
		return request('attend', data, 'post')
	},
	importSalary(data) {
		return request('importSalary', data, 'post')
	}
}
