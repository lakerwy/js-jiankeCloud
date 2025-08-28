import { baseRequest } from '@/utils/request'
const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/report/hetong/${url}`, ...arg)

export default {
	// 获取业务-CRM-合同报表
	getListReport(data) {
		return request('listReport', data, 'get')
	},
	pageHtFiling(data) {
		return request('pageHtFiling', data, 'get')
	},
	// 获取（分公司|零星|机构|公司部门）收入合同归档率|超过3月未归档统计表
	getFilingReport(data) {
		return request('filingReport', data, 'get')
	},
	// 根据合同类型、统计时间段、报表类型 获取收入合同清单报表数据
	getBillReport(data) {
		return request('billReport', data, 'get')
	},
	// 分页获取合同信息+所属责任单位合同归档率+超过3个月未归档统计数据
	getPageHtFiling(data) {
		return request('pageHtFiling', data, 'get')
	}
}
