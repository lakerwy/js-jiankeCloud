<template>
	<div>
		<JkFormArea type="flow" title="招采计划发起" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="项目名称" required>
						<el-input placeholder="" clearable v-model="formData.projectName" disabled></el-input>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="计划名称" required>
						<el-input placeholder="" clearable v-model="formData.planName"></el-input>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="发起单位" required>
						<el-input placeholder="" clearable v-model="formData.unit"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>

			<h4>招采计划详情</h4>
			<jk-form>
				<tr>
					<jk-form-item label="附件" required>
						<XnUploadNio v-model="formData.attachment" :attachmentJson="formData.attachmentJson"></XnUploadNio>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
	</div>
</template>

<script setup>
	import processApi from '@/api/flw/processApi'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import tool from '@/utils/tool'

	const formData = ref({})
	const userInfo = ref(tool.data.get('USER_INFO'))

	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
		},
		buttonInfo: {
			type: Array,
			default: () => []
		},
		rowData: {
			type: Object,
			default: () => {}
		}
	})
	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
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
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = { ...newVal }
				})
			}
		},
		{ deep: true, immediate: true }
	)
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}

	const formDataFmt = ref({})
	const namedData = ref([])
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			console.log('formDataFmt.value', formDataFmt.value)
			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			delete formDataFmt.value.status
			resolve()
			// if (ret && ret.code != 200) {
			// 	await processApi.processEnd([{ id: value }])
			// 	Swall('error', ret.msg)
			// 	reject()
			// } else {
			// 	resolve()
			// }
		})
	}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)

	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)

	const isBoth = ref()
	isBoth.value = tool.getIsApprovelAndSave(props.buttonInfo)

	onBeforeMount(async () => {
		nextTick(async () => {})
	})
	defineExpose({
		initData,
		getData,
		resetForm,
		handelBusiness,
		isDisabled
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
