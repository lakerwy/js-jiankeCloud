<!--
 * @Author: kaiminglu
 * @Date: 2023-08-02 16:14:11
 * @LastEditors: kaiming lu
 * @LastEditTime: 2024-07-26 14:34:43
 * @Description: 根据fileId封装上传组件
-->

<template>
	<div>
		<div class="upload-Area">
			<div flex="" style="position: relative">
				<el-upload
					:drag="props.drag"
					style="display: flex"
					:on-success="handleSuccess"
					:on-preview="handlePictureCardPreview"
					:on-error="handleError"
					:on-change="handleChange"
					:on-remove="handleRemove"
					:on-progress="handleProgress"
					:show-file-list="false"
					:file-list="fileLists"
					multiple
					:limit="limitNumber"
					ref="uploadDialog"
					:on-exceed="handleExceed"
					:action="fileAction"
					:accept="onExcelUpload ? '.xlsx, .xls, .csv' : ''"
				>
					<div v-if="!props.drag" style="display: flex">
						<el-button size="default" type="primary" v-if="!props.disabled">上传</el-button>

						<el-progress
							v-show="!formVM?.disabled && percentageShow"
							:percentage="percentage"
							:stroke-width="16"
							striped
							striped-flow
							:text-inside="true"
							style="width: 200px; margin-left: 12px"
						/>
						<el-form class="ml-2">
							<a-spin :spinning="loading">
								<el-button
									size="default"
									type="success"
									v-if="!props.disabled && props.downloadAll"
									@click="downloadAll"
									>下载全部</el-button
								>
							</a-spin>
						</el-form>
					</div>
					<div v-else>
						<el-icon class="el-icon--upload"><upload-filled /></el-icon>
						<div class="el-upload__text">单击或拖动文件到此区域上传</div>
					</div>
				</el-upload>
				<div flex="main:left" style="flex-wrap: wrap; overflow: unset">
					<div class="itemFile" v-for="(item, index) in fileLists" :key="index">
						<div class="itemLeft">
							<!-- 图片 -->
							<svg-icon name="wenjiangeshi_png" v-if="tool.isImgFile(fileTypeFmt(item.name))" />
							<!-- PDF -->
							<svg-icon name="pdf" v-else-if="fileTypeFmt(item.name) == 'pdf'" />
							<!-- Doc -->
							<svg-icon name="docx" v-else-if="fileTypeFmt(item.name) == 'doc' || fileTypeFmt(item.name) == 'docx'" />
							<!-- 其他 -->
							<svg-icon name="file" v-else />
							<el-popover placement="top-start" width="180" trigger="hover">
								<div style="text-align: center; margin: 0">
									<el-image
										v-if="tool.isImgFile(fileTypeFmt(item.name))"
										style="width: 100px; height: 100px"
										:src="urlFmt(item)"
										fit="fill"
									></el-image>
									<div style="margin: 0 0 5px 0">
										{{ item.name }}
									</div>
									<el-form size="default">
										<el-button type="info" size="default" @click="handlePictureCardPreview(item)">预览</el-button>
										<el-button type="success" size="default" @click="handleDowLoad(item)">下载</el-button>
									</el-form>
								</div>
								<template #reference>
									<span class="txt" style="cursor: pointer">
										{{ item.name }}
									</span>
								</template>
							</el-popover>
						</div>
						<!-- && !props.disabled -->
						<close-outlined
							class="del"
							@click="handleRemove(index)"
							v-if="props.isEdit && !formVM?.disabled"
						></close-outlined>
					</div>
				</div>
				<div
					class="text-red-500"
					v-if="fileLists.length == 0 && !props.disabled"
					style="position: absolute; top: 5px; left: 80px"
				>
					{{ props.placeholder }}
				</div>
			</div>
		</div>
		<el-drawer
			v-model="isPreview"
			:with-header="false"
			:size="1100"
			@close="isPreview = false"
			destroy-on-close
			append-to-body
			><xn-file-preview :src="previewSrc" :file-type="previewFileType" @goBack="isPreview = false" />
		</el-drawer>
		<el-drawer
			v-model="isZipPreview"
			:with-header="false"
			:size="420"
			@close=";(isZipPreview = false), (zipFileList = [])"
			destroy-on-close
			append-to-body
			><zipTable :zipLoading="zipLoading" :zipFileList="zipFileList" @goBack="isZipPreview = false"></zipTable>
		</el-drawer>
	</div>
</template>

<script setup name="uploadbyfileid">
	import { UploadFilled } from '@element-plus/icons-vue'
	import { getFileById as getFilesById } from '@/api/upload'
	import { ElNotification, ElMessage } from 'element-plus'
	import { formContextKey } from 'element-plus'
	import fileApi from '@/api/info/zipFileApi'
	import fileApi2 from '@/api/dev/fileApi'
	import tool from '@/utils/tool'
	import zipTable from '../XnFilePreview/zipTable.vue'
	import * as XLSX from 'xlsx'
	import moment from 'moment'
	const formVM = inject(formContextKey, undefined)
	const baseUrl = import.meta.env.VITE_API_BASEURL
	const fileAction = `${baseUrl}/api/webapp/dev/attachment/fileUpload`
	const uploadDialog = ref()
	const firstWatchFlag = ref(true)
	const previewSrc = ref()
	const previewFileType = ref()
	const isPreview = ref(false)
	const isZipPreview = ref(false)
	const fileLists = ref([])
	const emit = defineEmits(['success', 'remove', 'info', 'update:modelValue', 'update:attachmentJson'])
	const props = defineProps({
		isCovered: {
			//是否覆盖上一个文件
			type: Boolean,
			default: false
		},
		limitNumber: {
			type: Number,
			default: null
		},
		modelValue: {
			type: String,
			default: ''
		},
		attachmentJson: {
			type: [String, Array],
			default: ''
		},
		disabled: {
			type: Boolean,
			default: false
		},
		placeholder: {
			type: String,
			default: ''
		},
		downloadAll: {
			type: Boolean,
			default: false
		},
		drag: {
			type: Boolean,
			default: false
		},
		// 用于只新增，但不允许删除和修改
		isEdit: {
			type: Boolean,
			default: true
		},
		onExcelUpload: Function
	})
	onMounted(() => {
		nextTick(() => {
			// fileLists.value = []
		})
	})
	watch(
		() => props.modelValue,
		(newValue, oldValue) => {
			if (newValue && firstWatchFlag.value) {
				nextTick(() => {
					firstWatchFlag.value = false
					getFileById(newValue)
				})
			}
			if (!props.modelValue) {
				firstWatchFlag.value = true
				fileLists.value = []
			}
		},
		{ deep: true, immediate: true }
	)
	watch(
		() => props.attachmentJson,
		(newValue, oldValue) => {
			if (!props.modelValue) {
				if (newValue && firstWatchFlag.value) {
					nextTick(() => {
						firstWatchFlag.value = false
						fileLists.value = Array.isArray(newValue) ? newValue : JSON.parse(newValue)
						console.log(fileLists.value, 'fileLists.value')
					})
				}
				if (!props.attachmentJson) {
					firstWatchFlag.value = true
					fileLists.value = []
				}
			}
		},
		{ deep: true, immediate: true }
	)
	async function getFileById(ids) {
		if (ids) {
			const ret = await getFilesById({ ids })
			if (ret.code == 200) {
				nextTick(() => {
					fileLists.value = ret.data

					emit('info', ret.data)
				})
			}
		}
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

			// 附件对象
			let jsonObj = fileLists.value.map((v) => {
				return v.response ? v.response?.data[0] : v
			})
			emit('update:attachmentJson', jsonObj && jsonObj.length ? JSON.stringify(jsonObj) : '')

			emit('remove', fileLists.value)
		})
	}

	// 上传进度条
	const percentageShow = ref(false)
	const percentage = ref(0)
	function handleProgress(event, file, fileList) {
		percentage.value = parseInt(((event.loaded / event.total) * 100).toFixed(0))
		console.log('handleProgress', {
			'event.loaded': event.loaded,
			'event.total': event.total,
			'percentage.value': percentage.value,
			event: event
		})
		if (percentage.value) {
			percentageShow.value = true
		}
	}
	function urlFmt(file) {
		if (file.previewUrl) {
			return file.previewUrl
		}
		let url = file.response ? baseUrl + file?.response?.data[0].url : file.url
		return url
	}
	const zipFileList = ref([])
	const zipLoading = ref(true)
	async function handlePictureCardPreview(file) {
		// 上传的文件
		let panFileFlag = file.response ? file?.response?.data[0].panFileFlag : false
		// 获取的文件
		if (file && file.fileId) panFileFlag = file.panFileFlag
		previewFileType.value = fileTypeFmt(file.name)
		if (isZipFile(previewFileType.value)) {
			isZipPreview.value = true
			zipLoading.value = true
			const ret = await fileApi.unZip({
				id: file.response ? file?.response?.data[0].fileId : file.fileId,
				panFileFlag: panFileFlag
			})
			if (ret.code == 200) {
				zipFileList.value = ret.data
				zipLoading.value = false
			}
		} else {
			let url
			url = file.response ? baseUrl + file?.response?.data[0].url : file.url
			if (file.panFileFlag) {
				url += '&panFileFlag=true'
			}
			isPreview.value = true
			previewSrc.value = url
		}
	}
	async function handleDowLoad(file) {
		if (file.previewUrl) {
			return window.open(file.previewUrl)
		}
		let url = file.url || file?.response?.data[0].previewUrl
		window.open(url)
	}
	const loading = ref(false)
	function downloadAll() {
		loading.value = true
		let params = fileLists.value.map((v) => {
			return {
				id: v.fileId,
				panFileFlag: false
			}
		})
		fileApi2.downloadZip(params).then((response) => {
			console.log(response, 'response')
			const blob = response.data
			const link = document.createElement('a')
			link.href = URL.createObjectURL(blob)
			link.download = moment().format('YYYYMMDDHHmmss')
			document.body.appendChild(link)
			link.click()
			window.setTimeout(function () {
				URL.revokeObjectURL(blob)
				document.body.removeChild(link)
			}, 0)
			loading.value = false
		})
		// for (const item of fileLists.value) {
		// 	window.open(item.url)
		// }
	}
	function handleChange(file, fileList) {}
	let isAlerting = false
	function handleSuccess(response, file, fileList) {
		console.log('handleSuccess', response)
		firstWatchFlag.value = false
		fileLists.value = fileList.slice()
		let arry = fileList
			.map((v) => {
				return v.response ? v.response?.data[0].fileId : v.fileId
			})
			.join(';')
		console.log('fileLists.value', fileLists.value)
		emit('update:modelValue', arry)

		// 附件对象
		let jsonObj = fileList.map((v) => {
			return v.response ? v.response?.data[0] : v
		})
		emit('update:attachmentJson', JSON.stringify(jsonObj))

		emit('success', fileLists.value)

		// 上传进度条隐藏
		percentageShow.value = false

		if (isAlerting) {
			return
		}
		isAlerting = true
		if (props.onExcelUpload) {
			const rawFile = file.raw
			readerData(rawFile)
		}
		setTimeout(() => {
			isAlerting = false
		}, 2000)
		ElNotification({
			message: '附件上传成功',
			type: 'success'
		})
	}
	// 监听上传失败
	function readerData(rawFile) {
		return new Promise((resolve, reject) => {
			const reader = new FileReader()
			reader.onload = (e) => {
				const data = e.target.result
				const workbook = XLSX.read(data, { type: 'array', cellDates: true })
				const firstSheetName = workbook.SheetNames[0]
				const worksheet = workbook.Sheets[firstSheetName]
				// 格式化日期
				Object.keys(worksheet).forEach((key) => {
					if (worksheet[key].t == 'd') {
						worksheet[key].v = worksheet[key].v ? moment(worksheet[key].v).add(1, 'days').format('YYYY-MM-DD') : ''
					}
				})
				const results = XLSX.utils.sheet_to_json(worksheet, { header: 1 })
				props.onExcelUpload(results)
				resolve()
			}
			reader.readAsArrayBuffer(rawFile)
		})
	}
	function handleError(e, file, fileList) {
		const msg = JSON.parse(e.message)
		ElNotification({
			message: msg.message,
			type: 'error'
		})
	}
	function fileTypeFmt(name) {
		return name.substring(name.lastIndexOf('.') + 1)
	}
	function isZipFile(fileType) {
		return ['zip', 'rar', '7z'].includes(fileType)
	}
	// 图片上传尺寸大小检验
	function beforeUpload(file) {
		const sizeMax = 5200 * 1024
		const size = file.size / 1024 < sizeMax // 限制小于 1200MB
		if (!size) {
			ElMessage.error('附件大小不可超过10M')
			fileLists.value = []
			return false
		}
		return size
	}
	function handleExceed(files) {
		if (props.limitNumber == 1 && props.isCovered) {
			fileLists.value.pop()
			uploadDialog.value.handleStart(files[0])
			uploadDialog.value.submit()
			return
		}
		ElMessage.error('最多上传' + props.limitNumber + '个文件!')
	}
	defineExpose({
		getFileById,
		firstWatchFlag,
		fileLists
	})
</script>

<style scoped lang="scss">
	.upload-Area {
		min-height: 35px;
		height: 100%;
		margin-left: 15px;
		margin-top: 4px;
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
		max-width: 150px;
		align-items: center;
		padding: 0 5px 0 10px;
		line-height: 30px;
		.itemLeft {
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}
		.del {
			margin-left: 5px;
			margin-right: -5px;
			cursor: pointer;
			visibility: hidden;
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
	div.itemFile:hover .del {
		visibility: visible;
	}
	.disabled {
		cursor: not-allowed;
		pointer-events: none;
		opacity: 0.5; /* 可选：降低元素的不透明度，增加禁用的感知 */
	}
</style>
