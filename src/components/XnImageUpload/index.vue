<!--
 * @Author: kaiminglu
 * @Date: 2023-08-02 16:14:11
 * @LastEditors: kaiming lu
 * @LastEditTime: 2024-01-26 09:10:52
 * @Description: 根据fileId封装上传组件
-->

<template>
	<div>
		<div class="upload-Area">
			<div flex="" style="position: relative">
				<!-- <el-button size="default" type="primary" v-if="!props.disabled">上传</el-button> -->
				<div flex="main:left" style="flex-wrap: wrap;overflow: unset;!important">
					<div class="itemFile" v-for="(item, index) in fileLists" :key="index">
						<div class="itemLeft">
							<el-popover placement="top-start" width="280" trigger="hover">
								<div style="text-align: center; margin: 0">
									<el-form size="default">
										<el-button type="info" size="default" @click="handlePictureCardPreview(item)">预览</el-button>
										<el-button type="success" size="default" @click="handleDowLoad(item)">下载</el-button>
										<el-button v-if="!formVM?.disabled" type="warning" size="default" @click="handleRemove(index)"
											>删除</el-button
										>
									</el-form>
								</div>
								<template #reference>
									<!-- v-if="!formVM?.disabled" -->
									<el-image
										style="
											width: 150px;
											height: 150px;
											border: 1px dashed var(--el-border-color-darker);
											border-radius: 6px;
										"
										:src="urlFmt(item)"
										fit="contain"
									></el-image>
								</template>
							</el-popover>
							<!-- <close-outlined v-if="!formVM?.disabled" class="del" @click="handleRemove(index)"></close-outlined> -->
						</div>
					</div>
				</div>

				<el-upload
					style="display: flex"
					accept=".jpg, .jpeg, .png, .JPG, .JPEG"
					:before-upload="beforeUpload"
					:on-success="handleSuccess"
					:on-preview="handlePictureCardPreview"
					:on-error="handleError"
					:on-change="handleChange"
					:on-remove="handleRemove"
					:show-file-list="false"
					:file-list="fileLists"
					multiple
					:limit="limitNumber"
					:on-exceed="handleExceed"
					:action="fileAction"
				>
					<!-- && (props.imagesNumber != 1 || !props.modelValue) -->
					<div v-if="!formVM?.disabled && !props.disabled" class="el-upload--picture-card">
						<el-icon><Plus /></el-icon>
					</div>
				</el-upload>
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
	</div>
</template>

<script setup name="xnImageUpload">
	import { getFileById as getFilesById } from '@/api/upload'
	import { ElNotification, ElMessage } from 'element-plus'
	import { formContextKey } from 'element-plus'
	import { Plus } from '@element-plus/icons-vue'
	import tool from '@/utils/tool'

	const formVM = inject(formContextKey, undefined)
	const baseUrl = import.meta.env.VITE_API_BASEURL
	const fileAction = `${baseUrl}/api/webapp/dev/attachment/fileUpload`
	// const uploadDialog = ref()
	const firstWatchFlag = ref(true)
	const previewSrc = ref()
	const previewFileType = ref()
	const isPreview = ref(false)

	const fileLists = ref([])
	const emit = defineEmits(['success', 'update:modelValue'])
	const props = defineProps({
		sizeMax: {
			type: Number,
			default: 20
		},
		isReplace: {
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
		disabled: {
			type: Boolean,
			default: false
		},
		placeholder: {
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
	async function getFileById(ids) {
		if (ids) {
			const ret = await getFilesById({ ids })
			if (ret.code == 200) {
				nextTick(() => {
					fileLists.value = ret.data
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
			emit('success')
		})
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
		let url = file.url || file?.response?.data[0].previewUrl
		window.open(url)
	}
	function handleChange(file, fileList) {}
	let isAlerting = false
	function handleSuccess(response, file, fileList) {
		firstWatchFlag.value = false
		fileLists.value = fileList.slice()
		fileLists.value = fileLists.value.reverse()
		let listsArray = fileLists.value

		// 单文件上传
		if (props.isReplace) {
			listsArray = fileLists.value.filter((v) => v.response && v.response.data)
			// listsArray = [listsArray.pop()]
			listsArray = [listsArray.shift()]
		}
		fileLists.value = listsArray

		let arry = fileLists.value
			.map((v) => {
				return v.response ? v.response?.data[0].fileId : v.fileId
			})
			.join(';')

		emit('update:modelValue', arry)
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

	// 图片上传尺寸大小检验
	// 默认 20MB
	function beforeUpload(file) {
		let mbCount = 1024 * 1024
		const size = file.size / mbCount < props.sizeMax

		if (!size) {
			ElMessage.error(`附件大小不可超${props.sizeMax}M`)
			fileLists.value = []
			return false
		}
		return size
	}
	function handleExceed() {
		ElMessage.error('最多上传' + props.limitNumber + '个文件!')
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
		margin-bottom: 12px;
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
