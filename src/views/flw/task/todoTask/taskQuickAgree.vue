<template>
	<a-modal
		:title="buttonType === 'PASS' ? '同意意见' : '拒绝意见'"
		:visible="visible"
		:destroy-on-close="true"
		:width="800"
		@ok="onOk"
		@cancel="onClose"
	>
		<a-form ref="formRef" :model="formData" :rules="formRules" layout="vertical">
			<a-form-item label="意见：" name="comment">
				<a-textarea
					allow-clear
					v-model:value="formData.comment"
					:placeholder="buttonType === 'PASS' ? '请输入同意意见' : '请输入拒绝意见'"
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

<script setup name="passRejectForm">
	import { required } from '@/utils/formRules'
	import taskApi from '@/api/flw/taskApi'

	const emit = defineEmits({ ok: null })
	// 填写意见
	const visible = ref(false)
	const formRef = ref({})
	const formData = ref({})
	const buttonType = ref()
	const formRules = {}
	const uploadRef = ref()
	const onOpen = async (type, processEnableCommentRequired) => {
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
			emit('ok', formData.value)
			if (formData.value.comment.length <= 15) {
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
