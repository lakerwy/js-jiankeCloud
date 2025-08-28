import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/personnel/${url}`, ...arg)
/**
 * @author zgj
 * @date 2023年7月17日11点28分
 */
export default {
	// 获取获取业务表-人事月报统计
	getStats(data) {
		return request('getStatsResult', data, 'get')
	}
}
