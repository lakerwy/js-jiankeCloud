<template>
	<el-button v-bind="$attrs" type="success" @click="toImport"><slot></slot></el-button>
	<a-drawer v-model:visible="drawer" :with-header="false" :width="1100" @close="resetInfo" :closable="false">
		<div style="margin-left: 30px">
			<div style="margin-bottom: 10px">
				<el-button size="default" type="primary" class="el-icon-circle-check" @click="save"> 确定</el-button>
				<el-button size="default" type="warning" @click="resetInfo"> 取消</el-button>
			</div>
			<div>
				<h2 class="text-[20px] font-[700]">导入Excel</h2>
				<el-divider />
			</div>
			<div class="mt-4">
				<div flex="dir: left">
					<el-button type="primary" size="default" style="margin-bottom: 10px" @click="templateDownload"
						>模板下载</el-button
					>
					<upload-excel :on-success="handleSuccess" />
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
	</a-drawer>
</template>

<script setup>
	import { Swall } from '@/utils/common'
	import { export_json_to_excel } from '@/utils/export2Excel'
	const submitLoading = ref(false)
	const props = defineProps({
		mapInfo: {
			type: Object,
			default: () => {
				return {}
			}
		}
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
		if (!importList.value?.length) return Swall('error', '请先导入数据')
		console.log(importList.value, 'importList.value')
		emit('toSucess', importList.value)
		resetInfo()
		Swall('success', '导入成功')
	}
	function resetInfo() {
		drawer.value = false
		importList.value = []
	}
	function toImport() {
		drawer.value = true
	}
	defineExpose({
		drawer
	})
</script>

<style lang="scss" scoped></style>
