<!--
 * @Author: kaiminglu 
 * @Date: 2023-08-02 16:14:11
 * @LastEditors: kaiming lu 
 * @LastEditTime: 2024-04-28 10:02:17
 * @Description: 封装用于大文件上传、断点续传
 * @example: <XnBigUplpad v-model="fileId"> </XnBigUplpad>
-->

<template>
	<el-form flex="" :disabled="formVM?.disabled" style="margin-left: 15px; margin-top: 4px">
		<!-- <el-button type="primary" @click="toUpload" style="align-self: center; overflow: visible">上传</el-button> -->
		<div
			v-if="!formVM?.disabled"
			class="el-upload--picture-card"
			@click="toUpload"
			style="display: inline-flex; margin-top: 4px"
		>
			<el-icon><Plus /></el-icon>
		</div>
		<!-- && (props.imagesNumber != 1 || !props.modelValue) -->

		<div>
			<!-- <XnNewUpload ref="XnNewUploadRef" disabled v-model="fileIds"></XnNewUpload> -->
			<XnImageUpload ref="XnNewUploadRef" disabled v-model="fileIds"></XnImageUpload>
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
	import { Plus } from '@element-plus/icons-vue'

	const baseUrl = import.meta.env.VITE_API_BASEURL
	const formVM = inject(formContextKey, undefined)
	const attrs = {
		accept: '*'
	}
	const panelShow = ref(false)
	const XnNewUploadRef = ref()
	const fileIds = ref('')
	const emit = defineEmits(['update:modelValue'])
	const props = defineProps({
		modelValue: {
			type: String,
			default: ''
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
		chunkSize: 50 * 1024 * 1024,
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
	function onFileProgress(val) {}
	const handleFileSuccess = (rootFile, file, response) => {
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

	function urlFmt(file) {
		let url = file.response ? baseUrl + file?.response?.data[0].url : file.url
		return url
	}

	async function handlePictureCardPreview(file) {
		previewFileType.value = fileTypeFmt(file.name)

		let url
		url = file.response ? baseUrl + file?.response?.data[0].url : file.url
		if (file.panFileFlag) {
			url += '&panFileFlag=true'
		}
		isPreview.value = true
		previewSrc.value = url
	}
	async function handleDowLoad(file) {
		// let fileId = file.response ? file?.response?.data[0].fileId : file.fileId
		// window.open(`${baseUrl}/api/webapp/dev/file/download?id=${fileId}`)
		window.open(file.url)
	}

	function handleRemove(index) {
		nextTick(() => {
			fileLists.value.splice(index, 1)
			let arry = fileLists.value
				.map((v) => {
					return v.response ? v.response?.data[0].fileId : v.fileId
				})
				.join(';')

			emit('update:modelValue', arry)
			emit('success')
		})
	}
</script>

<style lang="scss" scoped>
	@import '@/style/varibles.scss';
	@import '@/style/mixins.scss';
	:deep() .uploader-file-name {
		text-align: left;
	}

	.upload-Area {
		min-height: 35px;
		height: 100%;
		margin-left: 15px;
		margin-top: 4px;
		margin-bottom: 4px;
	}
	.width {
		width: 300px;
	}
	:deep(.el-upload-list__item .el-icon-close-tip) {
		display: none !important;
	}
	[flex],
	[flex] > *,
	[flex] > [flex] {
		overflow: unset !important;
	}
	.itemFile {
		display: flex;
		// max-width: 150px;
		align-items: center;
		// padding: 0 5px 0 10px;
		// padding: 5px;
		margin-right: 12px;
		// line-height: 30px;
		.itemLeft {
			display: flex;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}
		.del {
			cursor: pointer;
			// visibility: hidden;
			color: rgb(150, 148, 146);
		}

		.txt {
			font-size: 14px;
			color: #333333;
			letter-spacing: 1px;
			padding-left: 4px;
			white-space: nowrap;
			text-overflow: ellipsis;
			overflow: hidden;
		}
	}
	div.itemFile .del {
		visibility: visible;
	}
	.disabled {
		cursor: not-allowed;
		pointer-events: none;
		opacity: 0.5; /* 可选：降低元素的不透明度，增加禁用的感知 */
	}

	:deep(.el-upload__input) {
		display: none !important;
	}
</style>
