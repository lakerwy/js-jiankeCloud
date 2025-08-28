<template>
	<el-upload
		class="avatar-uploader"
		:action="fileAction"
		:show-file-list="false"
		:on-success="handleAvatarSuccess"
		:before-upload="beforeAvatarUpload"
		:file-list="fileList"
		:limit="1"
		ref="uploadDialog"
	>
		<img v-if="imageUrl" :src="imageUrl" class="avatar" />

		<el-icon v-else class="avatar-uploader-icon">
			<Plus />
		</el-icon>
	</el-upload>
</template>

<script setup>
	import { ElMessage } from 'element-plus'
	import { Plus } from '@element-plus/icons-vue'
	import { ElNotification } from 'element-plus'
	import { getFileById as getFilesById } from '@/api/upload'
	const baseUrl = import.meta.env.VITE_API_BASEURL
	const fileAction = `${baseUrl}/api/webapp/dev/attachment/fileUpload`

	const imageUrl = ref()
	const fileList = ref([])
	const emit = defineEmits({ success: null })

	const props = defineProps({
		limitNumber: {
			type: Number,
			default: 6
		},
		fileIds: {
			type: String,
			default: ''
		}
	})

	const handleAvatarSuccess = (response, uploadFile, fileList) => {
		imageUrl.value = ` ${baseUrl}${response?.data[0].url}`

		let arry = fileList
			.map((v) => {
				return v.response ? v.response?.data[0].fileId : v.fileId
			})
			.join(';')

		ElNotification({
			title: '图片上传成功',
			type: 'success'
		})
		emit('success', arry)
	}
	async function getFileById(ids) {
		if (ids) {
			const ret = await getFilesById({ ids })
			if (ret.code == 200) {
				nextTick(() => {
					imageUrl.value = ret.data[0]?.url
				})
			}
		}
	}
	const beforeAvatarUpload = (rawFile) => {
		// if (rawFile.type !== 'image/jpeg') {
		// 	ElMessage.error('Avatar picture must be JPG format!')
		// 	return false
		// } else if (rawFile.size / 1024 / 1024 > 2) {
		// 	ElMessage.error('Avatar picture size can not exceed 2MB!')
		// 	return false
		// }
		// return true
	}
	defineExpose({
		getFileById,
		imageUrl
	})
</script>

<style scoped>
	.avatar-uploader .avatar {
		width: 140px;
		height: 140px;
		display: block;
	}
</style>

<style>
	.avatar-uploader .el-upload {
		border: 1px dashed var(--el-border-color);
		border-radius: 6px;
		cursor: pointer;
		position: relative;
		overflow: hidden;
		transition: var(--el-transition-duration-fast);
	}

	.avatar-uploader .el-upload:hover {
		border-color: var(--el-color-primary);
	}

	.el-icon.avatar-uploader-icon {
		font-size: 28px;
		color: #8c939d;
		width: 140px;
		height: 140px;
		text-align: center;
	}
</style>
