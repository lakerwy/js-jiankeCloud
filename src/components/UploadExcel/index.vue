<template>
	<div v-if="drag">
		<a-upload-dragger :show-upload-list="false" :custom-request="customRequestLocal" accept=".xlsx, .xls, .csv">
			<p class="ant-upload-drag-icon">
				<inbox-outlined></inbox-outlined>
			</p>
			<p class="ant-upload-text">单击或拖动文件到此区域进行上传</p>
			<p class="ant-upload-hint">支持单个上传</p>
		</a-upload-dragger>
	</div>
	<div v-else>
		<input ref="inputRef" class="excel-upload-input" type="file" accept=".xlsx, .xls" @change="handleClick" />

		<el-button
			v-if="$slots.default === undefined || $slots.default().length === 0"
			:loading="loading"
			style="margin-left: 16px"
			size="default"
			type="success"
			@click="handleUpload"
		>
			Excel导入</el-button
		>
		<span v-else @click="handleUpload">
			<slot></slot>
		</span>
	</div>
</template>

<script setup>
	import { UploadFilled } from '@element-plus/icons-vue'
	import { Swall } from '@/utils/common'
	import * as XLSX from 'xlsx'
	import moment from 'moment'
	import tool from '@/utils/tool'
	const inputRef = ref()
	const props = defineProps({
		beforeUpload: Function,
		onSuccess: Function,
		drag: Boolean,
		multipleHeader: {
			type: Boolean,
			default: false
		}
	})
	const loading = ref(false)
	const excelData = ref({
		header: null,
		results: null
	})
	function generateData({ header, results }) {
		excelData.value.header = header
		excelData.value.results = results
		props.onSuccess && props.onSuccess(excelData.value)
	}
	function handleDrop(e) {
		e.stopPropagation()
		e.preventDefault()
		if (loading.value) return
		const files = e.dataTransfer.files
		if (files.length !== 1) {
			Swall('error', 'Only support uploading one file!')
			return
		}
		const rawFile = files[0] // only use files[0]

		if (!isExcel(rawFile)) {
			Swall('error', 'Only supports upload .xlsx, .xls, .csv suffix files')

			return false
		}
		upload(rawFile)
		e.stopPropagation()
		e.preventDefault()
	}
	function handleDragover(e) {
		e.stopPropagation()
		e.preventDefault()
		e.dataTransfer.dropEffect = 'copy'
	}
	function handleUpload() {
		inputRef.value.click()
	}
	function handleClick(e) {
		const files = e.target.files
		const rawFile = files[0]

		if (!rawFile) return
		upload(rawFile)
	}
	function customRequestLocal(data) {
		upload(data.file)
	}
	function upload(rawFile) {
		if (inputRef.value) {
			inputRef.value.value = null // fix can't select the same excel
		}

		if (!props.beforeUpload) {
			readerData(rawFile)
			return
		}
		const before = props.beforeUpload(rawFile)
		if (before) {
			readerData(rawFile)
		}
	}
	function readerData(rawFile) {
		if (props.multipleHeader) {
			return readerMultiple(rawFile)
		}
		loading.value = true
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
				const header = getHeaderRow(worksheet)
				const allColumns = header.slice() // 复制列名列表
				const results = XLSX.utils.sheet_to_json(worksheet).map((row) => {
					return Object.fromEntries(
						Object.entries(row).map(([key, value]) => [
							key.trim().replace(/\s+/g, ''), // 去掉首尾空格，并替换中间所有空格
							value
						])
					)
				})
				// 补充没有值的字段
				results.forEach((row) => {
					allColumns.forEach((col) => {
						if (!row[col]) {
							row[col] = '' // 如果字段没有值，赋值为空字符串
						}
					})
				})

				generateData({ header: allColumns, results })
				loading.value = false
				resolve()
			}
			reader.readAsArrayBuffer(rawFile)
		})
	}
	function readerMultiple(rawFile) {
		loading.value = true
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
				generateData({ header: [], results })
				loading.value = false
				resolve()
			}
			reader.readAsArrayBuffer(rawFile)
		})
	}
	function getHeaderRow(sheet) {
		const headers = []
		const range = XLSX.utils.decode_range(sheet['!ref'])
		let C
		const R = range.s.r
		/* start in the first row */
		for (C = range.s.c; C <= range.e.c; ++C) {
			/* walk every column in the range */
			const cell = sheet[XLSX.utils.encode_cell({ c: C, r: R })]
			/* find the cell in the first row */
			let hdr = 'UNKNOWN ' + C // <-- replace with your desired default
			if (cell && cell.t) hdr = XLSX.utils.format_cell(cell)
			headers.push(hdr)
		}
		return headers
	}
	function isExcel(file) {
		return /\.(xlsx|xls|csv)$/.test(file.name)
	}
</script>
<style scoped>
	.excel-upload-input {
		display: none;
		z-index: -9999;
	}
	.drop {
		border: 2px dashed #bbb;
		width: 600px;
		height: 160px;
		line-height: 160px;
		margin: 0 auto;
		font-size: 24px;
		border-radius: 5px;
		text-align: center;
		color: #bbb;
		position: relative;
	}
</style>
