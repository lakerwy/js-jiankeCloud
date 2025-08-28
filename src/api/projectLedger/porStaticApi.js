import { baseRequest } from '@/utils/requestWebapp'

// 产值台账
const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/prj/por/static/${url}`, ...arg)

export default {
	// 生产院|分子公司维度
	fgsData(data) {
		return request('fgsData', data, 'get')
	},
	// 施工
	sgPage(data) {
		return request('sgPage', data, 'get')
	},
	// 非施工
	fsgPage(data) {
		return request('fsgPage', data, 'get')
	}
}
