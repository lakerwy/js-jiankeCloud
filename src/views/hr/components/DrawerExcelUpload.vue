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
					<slot name="form"></slot>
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
		importApi: {
			type: Function
		},
		formColumn: {
			type: Array,
			default: () => []
		},
		importParamtext: {
			type: String,
			default: 'branchAreaList'
		}
	})
	const form = ref({})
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
		console.log(props, 'props')
		let formDataFmt = {
			...form.value
		}
		if (props.formColumn?.length) {
			tool.checkRequired(props.formColumn, formDataFmt)
		}
		if (!importList.value?.length) return Swall('error', '请先导入数据')
		submitLoading.value = true
		let params = {
			...formDataFmt
		}
		params[props.importParamtext] = importList.value.map((item) => {
			const updatedItem = { ...item }
			for (const key in updatedItem) {
				if (typeof updatedItem[key] === 'number' && !isNaN(updatedItem[key])) {
					updatedItem[key] = parseFloat(updatedItem[key].toFixed(2))
				}
			}
			return updatedItem
		})
		console.log(params, 'params')
		const ret = await props.importApi(params)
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
		form.value = {}
	}
	function toImport() {
		drawer.value = true
	}
	defineExpose({
		drawer
	})
</script>

<style lang="scss" scoped></style>
