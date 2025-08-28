<!--
 * @Author: kaiminglu 
 * @Date: 2023-08-02 16:14:11
 * @LastEditors: kaiming lu 
 * @LastEditTime: 2024-01-04 09:26:41
 * @Description: 根据fileId封装上传组件
-->

<template>
	<div class="upload-Area">
		<div flex="">
			<el-upload
				style="display: flex"
				:on-success="handleSuccess"
				:on-preview="handlePictureCardPreview"
				:on-error="handleError"
				:on-change="handleChange"
				:on-remove="handleRemove"
				:show-file-list="false"
				:file-list="fileLists"
				multiple
				:limit="limitNumber"
				:headers="{ token }"
				ref="uploadDialog"
				:action="fileAction"
				:data="{ engine: props.engine }"
				><el-button size="default" type="primary" v-if="!props.disabled">上传</el-button>
			</el-upload>
			<div flex="main:left" style="flex-wrap: wrap;overflow: unset;!important">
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

					<close-outlined class="del" @click="handleRemove(index)" v-if="!formVM?.disabled"></close-outlined>
				</div>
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
</template>

<script setup name="uploadbyfileid">
	import { getFileById as getFilesById } from '@/api/upload'
	import { ElNotification, ElMessage } from 'element-plus'
	import { formContextKey } from 'element-plus'
	import fileApi from '@/api/info/zipFileApi'
	import tool from '@/utils/tool'
	import zipTable from '../XnFilePreview/zipTable.vue'
	const formVM = inject(formContextKey, undefined)
	const token = tool.data.get('TOKEN')
	const baseUrl = import.meta.env.VITE_API_BASEURL

	const fileAction = `${baseUrl}/api/dev/attachment/fileUpload`
	const uploadDialog = ref()
	const firstWatchFlag = ref(true)
	const previewSrc = ref()
	const previewFileType = ref()
	const isPreview = ref(false)
	const isZipPreview = ref(false)
	const fileLists = ref([])
	const emit = defineEmits(['success', 'update:modelValue', 'update:attachmentJson'])
	const props = defineProps({
		limitNumber: {
			type: Number,
			default: null
		},
		modelValue: {
			type: String,
			default: ''
		},
		attachmentJson: {
			type: String,
			default: ''
		},

		disabled: {
			type: Boolean,
			default: false
		},
		engine: {
			type: String,
			default: ''
		}
	})
	onMounted(() => {
		nextTick(() => {
			fileLists.value = []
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
			if (newValue && firstWatchFlag.value) {
				nextTick(() => {
					firstWatchFlag.value = false
					if (props.attachmentJson) {
						fileLists.value = JSON.parse(props.attachmentJson)
					}
				})
			}
			if (!props.attachmentJson) {
				firstWatchFlag.value = true
				fileLists.value = []
			}
		},
		{ deep: true, immediate: true }
	)
	async function getFileById(ids) {
		if (ids && props.attachmentJson) {
			// const ret = await getFilesById({ ids })
			// fileLists.value = ret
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
			emit('update:attachmentJson', JSON.stringify(jsonObj))

			emit('success')
		})
	}
	function urlFmt(file) {
		// let url = file.response ? baseUrl + file?.response?.data[0].url : file.url
		// url += `&token=${token}`
		return file.previewUrl
	}
	const zipFileList = ref([])
	const zipLoading = ref(true)
	async function handlePictureCardPreview(file) {
		previewFileType.value = fileTypeFmt(file.name)
		if (isZipFile(previewFileType.value)) {
			isZipPreview.value = true
			zipLoading.value = true
			// const ret = await fileApi.unZip({ id: file.response ? file?.response?.data[0].fileId : file.fileId })
			// if (ret.code == 200) {
			// 	zipFileList.value = ret.data
			// 	zipLoading.value = false
			// }
		} else {
			// let url = file.response ? baseUrl + file?.response?.data[0].url : file.url
			// url += `&token=${token}`

			isPreview.value = true
			previewSrc.value = file.previewUrl
		}
	}
	async function handleDowLoad(file) {
		// let fileId = file.response ? file?.response?.data[0].fileId : file.fileId
		// window.open(`${baseUrl}/api/dev/file/download?id=${fileId}`)
		window.open(file.previewUrl)
	}
	function handleChange(file, fileList) {}
	let isAlerting = false
	function handleSuccess(response, file, fileList) {
		firstWatchFlag.value = false
		fileLists.value = fileList.slice()
		let arry = fileList
			.map((v) => {
				return v.response ? v.response?.data[0].fileId : v.fileId
			})
			.join(';')
		emit('update:modelValue', arry)

		// 附件对象
		let jsonObj = fileList.map((v) => {
			return v.response ? v.response?.data[0] : v
		})
		emit('update:attachmentJson', JSON.stringify(jsonObj))

		emit('success')

		if (isAlerting) {
			return
		}
		isAlerting = true
		setTimeout(() => {
			isAlerting = false
		}, 2000)
		ElNotification({
			message: '附件上传成功',
			type: 'success'
		})
	}
	// 监听上传失败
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

	defineExpose({
		getFileById,
		firstWatchFlag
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
