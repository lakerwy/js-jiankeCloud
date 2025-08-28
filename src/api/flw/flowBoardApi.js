import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/flwapp/flw/process/monitor/${url}`, ...arg)

export default {
	// 流程耗时看板
	board(data) {
		return request('board', data, 'post')
	},
	// 超过48h流程明细
	boardPage(data) {
		return request('boardPage', data, 'get')
	}
}
