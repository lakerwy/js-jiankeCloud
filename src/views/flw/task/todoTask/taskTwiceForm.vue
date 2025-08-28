<template>
	<a-modal
		title="同意"
		:width="800"
		:visible="visible"
		:destroy-on-close="true"
		:footer-style="{ textAlign: 'right' }"
		:mask="false"
		:confirmLoading="confirmLoading"
		@ok="onSubmit"
		@cancel="onClose"
	>
		<a-form ref="formRef" :model="formData" :rules="formRules" layout="vertical">
			<a-form-item label="审批节点：" name="targetActivityId">
				<a-select
					v-model:value="formData.targetActivityId"
					placeholder="请选择审批节点"
					:options="backNodeInfoList"
					disabled
				/>
			</a-form-item>
			<a-form-item label="意见：" name="comment">
				<a-textarea
					v-model:value="formData.comment"
					placeholder="请输入意见"
					allow-clear
					:auto-size="{ minRows: 3, maxRows: 6 }"
				/>
			</a-form-item>
			<a-form-item label="快捷输入">
				<template v-for="item in tagList">
					<el-check-tag :checked="false" @click="checkTag" class="mr-2 mb-2 font-normal">{{
						item
					}}</el-check-tag></template
				>
			</a-form-item>
			<a-form-item label="附件：" name="attachment">
				<XnUpload ref="uploadRef" :uploadNumber="10" />
			</a-form-item>
		</a-form>
	</a-modal>
</template>

<script setup name="taskBackForm">
	import { required } from '@/utils/formRules'
	import taskApi from '@/api/flw/taskApi'
	import { message } from 'ant-design-vue'
	// 定义emit事件
	const emit = defineEmits({ successful: null })
	// 默认是关闭状态
	const visible = ref(false)
	const confirmLoading = ref(false)
	const formRef = ref()
	const uploadRef = ref()
	const userTaskReject = ref(false)
	// 表单数据
	const formData = ref({})
	const userTaskTwiceNode = ref('')
	const backNodeInfoList = ref([])
	// 默认要校验的
	const formRules = {}
	const userTaskRejectTypeList = [
		{
			label: '开始节点',
			value: 'TO_START'
		},
		{
			label: '自选节点',
			value: 'USER_SELECT'
		},
		{
			label: '自动结束',
			value: 'AUTO_END'
		}
	]

	// 打开抽屉
	const onOpen = async (record, dataJson, processEnableCommentRequired, childNode) => {
		await getCommentInput()
		console.log('childNode.properties.configInfo', childNode.properties.configInfo)
		formData.value = {
			id: record.id,
			dataJson: dataJson
		}
		userTaskTwiceNode.value = childNode.properties.configInfo.userTaskTwiceNode
		if (!userTaskTwiceNode) {
			message.warning('当前审批节点未正确配置')
			return
		}
		// 再审目标节点 id
		formData.value.targetActivityId = userTaskTwiceNode
		visible.value = true

		userTaskReject.value = true

		const params = {
			processInstanceId: record.processInstanceId,
			currentActivityId: record.currentActivityId
		}
		taskApi.taskGetCanBackNodeInfoList(params).then((data) => {
			backNodeInfoList.value = data.map((m) => {
				return {
					label: m.name,
					value: m.id
				}
			})
		})

		if (processEnableCommentRequired) {
			formRules.comment = [required('请输入意见')]
		}
	}
	// 关闭抽屉
	const onClose = () => {
		formRef.value.resetFields()
		formData.value = {}
		visible.value = false
	}

	const tagList = ref(['再审', '请总工再审'])
	async function getCommentInput() {
		const ret = await taskApi.getCommentInput()
		nextTick(() => {
			tagList.value = [...new Set(tagList.value.concat(ret))]
		})
	}
	function checkTag(e) {
		formData.value.comment = (formData.value.comment || '') + e.srcElement.innerText
	}

	// 验证并提交数据
	const onSubmit = () => {
		formRef.value.validate().then(() => {
			// 验证完主表单，此时获得上传的文件
			const fileList = uploadRef.value.uploadFileList()
			if (fileList) {
				const attachmentList = []
				fileList.forEach((item) => {
					const fileObj = {
						attachmentName: item.name,
						attachmentUrl: item.url
					}
					attachmentList.push(fileObj)
				})
				formData.value.attachmentList = attachmentList
			}
			// 提交
			confirmLoading.value = true
			taskApi
				.taskBack(formData.value)
				.then(async () => {
					if (formData.value.comment && formData.value.comment.length <= 25) {
						await taskApi.addCommentInput({ inputValue: formData.value.comment })
					}
					onClose()
					message.success('操作成功')
					emit('successful')
				})
				.finally(() => {
					confirmLoading.value = false
				})
		})
	}
	defineExpose({
		onOpen
	})
</script>
