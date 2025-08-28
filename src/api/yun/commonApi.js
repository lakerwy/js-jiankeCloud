import request from '@/utils/requestWebapp'

export function getProcessCount(params) {
	return request({
		url: '/api/flwapp/flw/process/monitor/count',
		method: 'get',
		params
	})
}
