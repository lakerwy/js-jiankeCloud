import dictApi from '@/api/dev/bizDictApi'

// 招采平台供应商库字典
export function useDict(category = 'BP') {
	const formOptions = ref()

	onBeforeMount(async () => {
		nextTick(async () => {
			const param = {
				category: category
			}
			dictApi.dictTree(param).then((res) => {
				if (res.code == 200) {
					formOptions.value = res.data
				}
			})
		})
	})
	return {
		formOptions
	}
}
