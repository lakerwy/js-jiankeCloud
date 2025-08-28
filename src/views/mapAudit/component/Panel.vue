<template>
	<div class="panel">
		<el-input
			type="textarea"
			:autosize="{ minRows: 2, maxRows: 30 }"
			clearable
			v-model="form.content"
			placeholder="请输入内容"
		></el-input>
		<XnNewUpload ref="uploadRef" class="files" v-show="fileIds" v-model="fileIds" disabled></XnNewUpload>
		<div class="panel-footer">
			<el-button @click="uploadFileRef.click()">上传</el-button>
			<el-button type="primary" @click="submit">发送</el-button>
		</div>
		<form enctype="multipart/form-data" style="display: none">
			<input type="file" ref="uploadFileRef" @change="onUploadFile" />
		</form>
	</div>
</template>

<script setup>
	import { handelUpload } from '@/api/upload'
	const uploadFileRef = ref(null)
	const form = ref({})
	function submit() {
		console.log(form.value)
	}
	const fileIds = ref('')
	const uploadRef = ref(null)
	async function onUploadFile(e) {
		let file = e.target.files[0]
		e.target.value = null
		const form = new FormData()
		form.append('file', file)
		handelUpload(form).then((res) => {
			if (res.code == 200) {
				uploadRef.value.fileLists.push(res.data[0])
				fileIds.value = fileIds.value ? fileIds.value + ';' + res.data[0].fileId : res.data[0].fileId
			}
		})
	}
</script>

<style lang="scss" scoped>
	.panel {
		width: 100%;
		border: 1px solid #c0c0c0;
		border-top: none;
		.files {
			margin-left: -20px;
		}
		.panel-footer {
			padding: 10px;
		}
	}
</style>
