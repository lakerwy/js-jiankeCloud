import tool from '@/utils/tool'
import SnowflakeId from 'snowflake-id'

export function useFlwCreate(props, submitApi) {
	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})
	// const formData = ref({})
	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		// formData.value = JSON.parse(data)
	}
	// 数据提交，此方法提供给工作流界面使用
	const getData = () => {
		return new Promise((resolve, reject) => {
			try {
				submitApi().then((value) => {
					resolve(value)
				})
			} catch (error) {
				reject(error)
			}
		})
	}
	// 重置
	const formRef = ref(null)
	const resetForm = () => {
		formRef.value.resetFields()
	}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})

	const isBoth = ref()
	isBoth.value = tool.getIsApprovelAndSave(props.buttonInfo)
	// 返回可复用函数
	return {
		snowflake,
		props,
		initData,
		getData,
		isDisabledObj,
		isBoth,
		formRef,
		resetForm,
		isDisabled
	}
}
