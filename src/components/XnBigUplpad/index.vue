<!--
 * @Author: kaiminglu
 * @Date: 2023-08-02 16:14:11
 * @LastEditors: kaiming lu
 * @LastEditTime: 2024-07-02 15:41:18
 * @Description: 封装用于大文件上传、断点续传
 * @example: <XnBigUplpad v-model="fileId"> </XnBigUplpad>
-->

<template>
	<el-form flex="" :disabled="formVM?.disabled" style="margin-left: 15px; margin-top: 4px">
		<el-button type="primary" @click="toUpload" style="align-self: center; overflow: visible">上传</el-button>
		<div>
			<XnNewUpload
				ref="XnNewUploadRef"
				@info="handleXnNewUploadSuccess"
				:isEdit="props.isEdit"
				v-bind="$attrs"
				disabled
				v-model="fileIds"
			></XnNewUpload>
		</div>
	</el-form>

	<div class="upload-file-wrapper">
		<uploader
			class="uploader-app"
			:options="options"
			:autoStart="false"
			:fileStatusText="fileStatusText"
			ref="uploaderRef"
			@files-added="handleFilesAdded"
			@complete="onComplete"
			@file-success="handleFileSuccess"
		>
			<uploader-unsupport></uploader-unsupport>
			<div style="display: flex">
				<uploader-btn class="select-file-btn" :attrs="attrs" ref="uploadBtn">上传</uploader-btn>
			</div>
			<!-- 上传列表 -->
			<uploader-list v-show="panelShow" style="background-color: white">
				<template #default="props">
					<div class="file-panel">
						<div class="file-title" flex="main:justify">
							<span class="title-span">
								上传列表
								<span class="count">（{{ props.fileList.length }}）</span>
							</span>
							<el-button class="mt-1" @click="handleClosePanel" link :icon="Close"> </el-button>
						</div>
						<!-- 正在上传的文件列表 -->
						<el-collapse-transition>
							<ul class="file-list" v-if="!collapse">
								<li class="file-item custom-status-item" v-for="file in props.fileList" :key="file.id">
									<uploader-file ref="fileItem" :file="file" :list="true"> </uploader-file>
									<!-- 自定义状态 -->
									<!-- <span class="custom-status">{{ uploadStatus[file.id] }}</span> -->
								</li>
								<div class="no-file" v-if="!props.fileList.length">
									<i class="icon-empty-file"></i>
									暂无待上传文件
								</div>
							</ul>
						</el-collapse-transition>
					</div>
				</template>
			</uploader-list>
		</uploader>
	</div>
</template>

<script setup>
	import { ElMessage } from 'element-plus'
	import SparkMD5 from 'spark-md5'
	import tool from '@/utils/tool'
	import { FullScreen, Minus, Close } from '@element-plus/icons-vue'
	import { formContextKey } from 'element-plus'
	const baseUrl = import.meta.env.VITE_API_BASEURL
	const formVM = inject(formContextKey, undefined)
	const attrs = {
		accept: '*'
	}
	const panelShow = ref(false)
	const XnNewUploadRef = ref()
	const fileIds = ref('')
	const emit = defineEmits(['update:modelValue', 'success'])
	const props = defineProps({
		modelValue: {
			type: String,
			default: ''
		},
		// 用于只新增，但不允许删除和修改
		isEdit: {
			type: Boolean,
			default: true
		}
	})
	const firstWatchFlag = ref(true)
	watch(
		() => props.modelValue,
		(newValue, oldValue) => {
			if (newValue && firstWatchFlag.value) {
				nextTick(() => {
					fileIds.value = newValue
					firstWatchFlag.value = false
				})
			}
		},
		{
			deep: true,
			immediate: true
		}
	)
	watch(
		() => fileIds.value,
		(newValue, oldValue) => {
			emit('update:modelValue', newValue)
		}
	)
	const dropBoxShow = ref(false)
	const collapse = ref(false)
	const uploaderRef = ref()
	const uploadBtn = ref()
	const filesLength = ref(0)
	const uploaderInstance = computed(() => {
		return uploaderRef.value.uploader
	})

	// 文件状态文案映射
	const fileStatusText = ref({
		success: '上传成功',
		error: 'error',
		uploading: '上传中',
		paused: '暂停中',
		waiting: '等待中'
	})
	const uploadStatus = ref({})
	const options = {
		target: `${baseUrl}/api/webapp/pan/file/uploadFile`,
		chunkSize: 60 * 1024 * 1024,
		fileParameterName: 'file',
		maxChunkRetries: 3,
		testChunks: true,
		checkChunkUploadedByResponse(chunk, response) {
			let objMessage = JSON.parse(response)
			if (objMessage.code == 200) {
				let data = objMessage.data
				// if (data.skipUpload) {
				// 	return true
				// }
				return (data.uploaded || []).indexOf(chunk.offset + 1) >= 0
			} else {
				return true
			}
		},
		headers: {
			token: tool.data.get('TOKEN')
		},
		query() {}
	}
	const handleFilesAdded = (files) => {
		files.forEach((file) => {
			dropBoxShow.value = false
			panelShow.value = true
			collapse.value = false
			computeMD5(file)
		})
	}

	function addFileId(a, b) {
		if (a == '') {
			return b
		} else {
			return a + ';' + b
		}
	}
	function handleXnNewUploadSuccess(val) {
		emit('success', val)
	}

	const handleFileSuccess = (rootFile, file, response) => {
		console.log('handleFileSuccess', response)
		if (!response) {
			uploadStatus.value[file.id] = '上传失败'
			return
		}
		let result = JSON.parse(response)
		XnNewUploadRef.value.firstWatchFlag = true

		fileIds.value = addFileId(
			fileIds.value,
			result.data
				.map((v) => {
					return v.response ? v.response?.data[0].fileId : v.fileId
				})
				.join(';')
		)

		if (result.code == 200) {
			file.statusStr = ''
			if (filesLength.value === 1) {
				ElMessage.success(`上传完毕`)
				uploadStatus.value[file.id] = '上传成功'
			}
		} else {
			ElMessage.error(result.message)
			uploadStatus.value[file.id] = '上传失败'
		}
		filesLength.value--
	}
	const computeMD5 = (file) => {
		let fileReader = new FileReader()
		let blobSlice = File.prototype.slice || File.prototype.mozSlice || File.prototype.webkitSlice
		let currentChunk = 0
		const chunkSize = 5 * 1024 * 1024
		let chunks = Math.ceil(file.size / chunkSize)
		let spark = new SparkMD5.ArrayBuffer()
		uploadStatus.value[file.id] = '计算MD5'
		file.pause()
		loadNext()
		fileReader.onload = (e) => {
			spark.append(e.target.result)
			if (currentChunk < chunks) {
				currentChunk++
				loadNext()
				uploadStatus.value[file.id] = `校验MD5 ${((currentChunk / chunks) * 100).toFixed(0)}%`
				uploadStatus.value = JSON.parse(JSON.stringify(uploadStatus.value))
			} else {
				let md5 = spark.end()
				calculateFileMD5End(md5, file)
			}
		}
		fileReader.onerror = function () {
			ElMessage.error(`文件${file.name}读取出错，请检查该文件`)
			file.cancel()
		}
		function loadNext() {
			let start = currentChunk * chunkSize
			let end = start + chunkSize >= file.size ? file.size : start + chunkSize
			fileReader.readAsArrayBuffer(blobSlice.call(file.file, start, end))
		}
	}

	const calculateFileMD5End = (md5, file) => {
		Object.assign(uploaderInstance.value.opts, {
			query: {
				formService: true
			}
		})
		file.uniqueIdentifier = md5
		file.resume()
		uploadStatus.value[file.id] = ''
		uploadStatus.value = JSON.parse(JSON.stringify(uploadStatus.value))
	}
	/**
	 * 关闭上传面板，并停止上传
	 */
	function handleClosePanel() {
		uploaderInstance.value.cancel()
		panelShow.value = false
		// callback('cancel')
	}
	function toUpload() {
		uploadBtn.value.$el.click()
	}
	function onComplete() {
		setTimeout(() => {
			panelShow.value = false
		}, 3000)
		uploaderInstance.value.fileList = []
	}
</script>

<style lang="scss" scoped>
	@import '@/style/varibles.scss';
	@import '@/style/mixins.scss';
	:deep() .uploader-file-name {
		text-align: left;
	}
</style>
