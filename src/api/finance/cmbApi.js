import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/cmb/${url}`, ...arg)

// 招商银行业务
export default {
	api(data) {
		return request('api', data, 'post')
	},
	/** 账务查询 accounting*/
	// 可经办业务模式
	dclismod(data) {
		return request('dclismod', data, 'post')
	},
	// 可经办账户列表
	dclisacc(data) {
		return request('dclisacc', data, 'post')
	},
	// 账户详细信息
	ntqacinf(data) {
		return request('ntqacinf', data, 'post')
	},
	// 账户历史余额
	ntqabinf(data) {
		return request('ntqabinf', data, 'post')
	},
	// 分行号信息
	ntaccbbk(data) {
		return request('ntaccbbk', data, 'post')
	},
	// 批量查询余额
	ntqadinf(data) {
		return request('ntqadinf', data, 'post')
	},
	// 交易信息查询
	trsQryByBreakPoint(data) {
		return request('trsQryByBreakPoint', data, 'post')
	}
}
