import processMyApi from '@/api/flw/processMyApi'
import { Swall } from '@/utils/common'

export function useProcessToTask() {
	const myModelList = ref([])
	async function getModelList() {
		processMyApi.processMyModelList().then((data) => {
			myModelList.value = data
		})
	}
	const startProcessRef = ref()
	function toTask(row, modelName) {
		const model = myModelList.value.filter((v) => v.name == modelName)
		if (model && model.length > 0) {
			console.log(row, 'row')
			startProcessRef.value.onOpen(model[0], 'NEW', row, row)
		} else {
			Swall('error', '获取模型详情失败')
		}
	}
	onMounted(() => {
		getModelList()
	})
	return {
		toTask,
		startProcessRef
	}
}
