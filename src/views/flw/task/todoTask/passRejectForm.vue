<template>
	<el-dialog
		v-model="visible"
		:destroy-on-close="true"
		:title="buttonType === 'PASS' ? '同意意见' : '拒绝意见'"
		width="800"
		draggable
	>
		<a-form ref="formRef" :model="formData" :rules="formRules" layout="vertical">
			<a-form-item
				v-if="buttonType === 'PASS' && recordData.userTaskPassAppointApprove == 'APPOINT'"
				label="下个节点审批人"
			>
				<a-select
					v-model:value="formData.nodeUserIdList"
					show-search
					:filter-option="filterOption"
					allow-clear
					style="width: 100%"
					placeholder="请选择"
				>
					<a-select-option
						v-for="(item, index) in allUserList"
						:key="index"
						:label="`${item.name} - ${item.firstOrgName}`"
						:value="item.id"
						>{{ item.name }} - {{ item.firstOrgName }}</a-select-option
					>
				</a-select>
			</a-form-item>

			<a-form-item label="意见：" name="comment">
				<a-textarea
					allow-clear
					v-model:value="formData.comment"
					:placeholder="buttonType === 'PASS' ? '请输入同意意见' : '请输入拒绝意见'"
					:auto-size="{ minRows: 3, maxRows: 6 }"
				/>
			</a-form-item>
			<a-form-item label="快捷输入">
				<template v-for="item in tagList" :key="item">
					<el-check-tag :checked="false" @click="checkTag" class="mr-2 mb-2 font-normal">{{
						item
					}}</el-check-tag></template
				>
			</a-form-item>
			<a-form-item label="附件：" name="attachment">
				<XnUpload ref="uploadRef" :uploadNumber="10" />
			</a-form-item>
		</a-form>
		<template #footer>
			<div class="dialog-footer">
				<el-button @click="onClose">取消</el-button>
				<el-button type="primary" @click="onOk">确定</el-button>
			</div>
		</template>
	</el-dialog>
</template>

<script setup name="passRejectForm">
	import { required } from '@/utils/formRules'
	import taskApi from '@/api/flw/taskApi'
	import tool from '@/utils/tool'

	const allUserList = ref(tool.data.get('allUserList'))
	// 查询 下个节点审批人
	const recordData = ref()
	const nextNodeData = ref()
	const filterOption = (input, option) => {
		return option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0
	}

	async function getNextNodeInfo() {
		const ret = await taskApi.getNextNodeInfo({
			processInstanceId: recordData.value.processInstanceId
		})
		if (ret?.length) nextNodeData.value = ret[0]
	}

	const emit = defineEmits({ ok: null })
	// 填写意见
	const visible = ref(false)
	const formRef = ref({})
	const formData = ref({})
	const buttonType = ref()
	const formRules = {}
	const uploadRef = ref()
	const onOpen = async (type, processEnableCommentRequired, data) => {
		recordData.value = data
		console.log('passreject', recordData.value)
		getNextNodeInfo()

		await getCommentInput()
		buttonType.value = type
		visible.value = true
		if (processEnableCommentRequired) {
			formRules.comment = [required(buttonType.value === 'PASS' ? '请输入同意意见' : '请输入拒绝意见')]
		}
	}
	const onOk = () => {
		formRef.value.validate().then(async () => {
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
			// 下个节点审批人
			if (formData.value.nodeUserIdList) {
				formData.value.nextNodeUserInfoList = [
					{
						nodeId: nextNodeData.value.nodeId,
						nodeName: nextNodeData.value.nodeName,
						nodeUserIdList: [formData.value.nodeUserIdList]
					}
				]
			}

			emit('ok', formData.value)
			if (formData.value.comment && formData.value.comment.length <= 25) {
				await taskApi.addCommentInput({ inputValue: formData.value.comment })
			}

			onClose()
		})
	}
	// 关闭小抽屉
	const onClose = () => {
		formData.value = {}
		visible.value = false
	}
	const tagList = ref(['同意', '无异议', '已审核，无意见'])
	async function getCommentInput() {
		const ret = await taskApi.getCommentInput()
		nextTick(() => {
			tagList.value = [...new Set(tagList.value.concat(ret))]
		})
	}
	function checkTag(e) {
		formData.value.comment = (formData.value.comment || '') + e.srcElement.innerText
	}

	// 调用这个函数将子组件的一些数据和方法暴露出去
	defineExpose({
		onOpen
	})
</script>

<style lang="scss" scoped>
	.el-check-tag {
		font-weight: 400;
	}
</style>
