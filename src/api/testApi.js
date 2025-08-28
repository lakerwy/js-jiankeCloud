import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(url, ...arg)
/**
 * 用户接口api
 *
 * @author yubaoshan
 * @date 2022-09-22 22:33:20
 */
export default {
	// 获取用户分页
	categoryTreeList(data) {
		return request('/api/net/api/workflow/category/GetCategoryTreeList', data, 'get')
	}
}
