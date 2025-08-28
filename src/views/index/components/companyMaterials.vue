<template>
	<a-card :bordered="false" style="height: 391px">
		<template #title><div class="cursor-pointer" @click="goRating">企业宣传资料</div></template>
		<JkNewTable ref="tableRef" :columns="Columuns" v-model="tableList" max-height="290" size="small"></JkNewTable>
	</a-card>
</template>

<script setup lang="jsx">
	import materialsApi from '@/api/publicQuery/materialsApi'
	import { getFileById as getFilesById } from '@/api/upload'
	import tool from '@/utils/tool'
	import moment from 'moment'

	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 50,
			align: 'center',
			notExport: true
		},
		{
			label: '名称',
			prop: 'name',
			width: 280,
			showOverflowTooltip: true
		},
		{
			label: '上传时间',
			prop: 'uploadTime',
			render: (h, scope) => {
				return moment(scope.row.uploadTime).format('YYYY-MM-DD')
			}
		},
		{
			label: '操作',
			align: 'center',
			fixed: 'right',
			render: (h, scope) => {
				return (
					<div>
						<a-spin spinning={!!scope.row.loading}>
							<el-text class="cursor-pointer" type="primary" onClick={() => getFile(scope.row)}>
								下载
							</el-text>
						</a-spin>
					</div>
				)
			}
		}
	])
	const tableList = ref([])
	async function getTableList() {
		const ret = await materialsApi.page({
			current: 0
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
		}
	}
	async function getFile(row) {
		if (row.loading) return
		row.loading = true
		const ids = row.attach
		const ret = await getFilesById({ ids })
		if (ret.code == 200) {
			ret.data.forEach((v) => {
				tool.downloadBlob(v.url, v.name).then((res) => {
					row.loading = false
				})
			})
		}
	}
	const formData = ref({})
	const router = useRouter()
	function goRating() {
		router.push('/publicQuery/companyMaterials')
	}
	onMounted(() => {
		getTableList()
	})
</script>
<style scoped></style>
