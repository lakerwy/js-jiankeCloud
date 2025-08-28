import processMyApi from '@/api/flw/processMyApi'

import { Swall } from '../common'
export default {
	async toTask(id, startProcessRef, row) {
		const ret = await processMyApi.processMyModelDetail({ id })
		if (ret) {
			startProcessRef.onOpen(ret, 'NEW', row)
		} else {
			Swall('error', '获取模型详情失败')
		}
	}
}
