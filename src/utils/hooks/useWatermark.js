import tool from '@/utils/tool'
import watermark from '@/utils/watermarkArea'
const useWatermark = () => {
	const userInfo = ref(tool.data.get('USER_INFO'))
	const setWatermark = () => {
		watermark.set(userInfo.value.name + '-' + userInfo.value.firstOrgName)
	}
	const clearWatermark = () => {
		watermark.out()
	}
	onMounted(() => {
		setWatermark()
	})

	onBeforeUnmount(() => {
		clearWatermark()
	})
}

export default useWatermark
