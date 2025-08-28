<template>
	<el-button v-bind="$attrs" type="success" @click="toImport"><slot></slot></el-button>
	<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="resetInfo">
		<div style="margin-left: 30px">
			<div style="margin-bottom: 10px">
				<el-button type="primary" class="el-icon-circle-check" @click="save"> 确定</el-button>
				<el-button type="warning" @click="drawer = false"> 取消</el-button>
			</div>
			<div>
				<h2 class="text-[20px] font-[700]">导入Excel</h2>
				<el-divider />
				<el-form>
					<el-form-item label="年份" required>
						<el-date-picker
							type="year"
							placeholder="请选择日期"
							v-model="form.year"
							value-format="YYYY"
						></el-date-picker>
					</el-form-item>
					<el-form-item label="季度" required>
						<el-select v-model="form.quarter" placeholder="季度" clearable style="width: 220px">
							<el-option value="上半年"></el-option>
							<el-option value="下半年"></el-option>
						</el-select>
					</el-form-item>
				</el-form>
			</div>
			<div class="mt-4">
				<div flex="dir: left">
					<el-button type="primary" style="margin-bottom: 10px" @click="templateDownload">模板下载</el-button>
					<upload-excel class="mt-[-2px]" :on-success="handleSuccess" />
				</div>
				<el-table :data="importList" border size="small" max-height="700">
					<el-table-column
						min-width="120"
						show-overflow-tooltip
						v-for="(value, key) in props.mapInfo"
						:key="key"
						:label="key"
						:prop="value"
					></el-table-column>
				</el-table>
			</div>
		</div>
	</el-drawer>
</template>

<script setup>
	import branchRatingApi from '@/api/hr/branchRatingApi'

	import { Swall } from '@/utils/common'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import tool from '@/utils/tool'
	import moment from 'moment'
	const submitLoading = ref(false)
	const props = defineProps({
		mapInfo: {
			type: Object,
			default: () => {
				return {}
			}
		},
		type: {
			type: String
		}
	})
	const form = ref({
		year: moment().format('YYYY'),
		quarter: ''
	})
	const importList = ref([])
	const drawer = ref(false)
	const emit = defineEmits(['toSucess'])
	function handleSuccess({ header, results }) {
		nextTick(() => {
			importList.value = []
			const res = results.map((obj) => {
				const newObj = {}
				const zhKeys = Object.keys(obj)
				zhKeys.forEach((zhkey) => {
					const enKey = props.mapInfo[zhkey]
					newObj[enKey] = obj[zhkey]
				})
				return newObj
			})
			importList.value = [...res].map((v) => {
				Object.keys(v).forEach((k) => {
					if (k == 'undefined') {
						delete v[k]
					}
				})
				return v
			})
		})
	}
	function templateDownload() {
		const tHeader = Object.keys(props.mapInfo)
		export_json_to_excel({
			header: tHeader,
			data: [],
			filename: `导入模板`
		})
	}
	async function save() {
		let formDataFmt = {
			...form.value
		}
		tool.checkRequired(['year', 'quarter'], formDataFmt)
		if (!importList.value?.length) return Swall('error', '请先导入数据')
		submitLoading.value = true
		const ret = await branchRatingApi.importData({
			...formDataFmt,
			importData: importList.value.map((item) => {
				const updatedItem = { ...item }
				for (const key in updatedItem) {
					if (typeof updatedItem[key] === 'number' && !isNaN(updatedItem[key])) {
						updatedItem[key] = parseFloat(updatedItem[key].toFixed(2))
					}
				}
				return updatedItem
			})
		})
		if (ret.code == 200) {
			Swall('success', '导入成功')
			submitLoading.value = false
			drawer.value = false
			emit('toSucess', ret)
		}
	}
	function resetInfo() {
		importList.value = []
		submitLoading.value = false
		form.value = {
			year: moment().format('YYYY'),
			quarter: ''
		}
	}
	function toImport() {
		drawer.value = true
	}
	defineExpose({
		drawer
	})
</script>

<style lang="scss" scoped></style>
