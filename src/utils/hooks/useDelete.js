import { ElMessageBox, ElMessage } from 'element-plus'
import { Swall } from '@/utils/common'
import processApi from '@/api/flw/processApi'

// 删除操作的vueUse
export function useDelete(delApi, query, isEndProcess = false) {
	async function del(id) {
		try {
			// 确认对话框
			await ElMessageBox.confirm('确定删除吗?', '提示', {
				confirmButtonText: '确定',
				cancelButtonText: '取消',
				type: 'warning'
			})
			// API调用 id为数组时为批量删除
			let params = Array.isArray(id) ? id : [{ id }]
			const response = await delApi(params)
			if (response.code === 200) {
				Swall('success', '操作成功')
				if (isEndProcess) {
					await processApi.processEnd([{ id: id }])
				}
				query()
			} else {
				// 操作失败的处理
				ElMessage.error(response.msg)
			}
		} catch (error) {
			// 用户取消操作或出现其他错误
			ElMessage.warning('已取消操作')
		}
	}
	// 返回可复用函数
	return {
		del
	}
}
