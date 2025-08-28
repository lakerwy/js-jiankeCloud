<template>
	<div>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="myProjectApi.getWarnListByPrjId"
			:queryParms="form"
		></JkNewTable>
	</div>
</template>

<script setup lang="jsx">
	import myProjectApi from '@/api/projectLedger/myProjectApi'
	import { Swall } from '@/utils/common'

	const detailId = inject('detailId')
	const form = reactive({
		porProjectId: detailId.value
	})
	const tableRef = ref(null)
	function query() {
		nextTick(() => {
			tableRef.value.getList()
		})
	}
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '预警级别',
			prop: 'warnLevel'
		},
		{
			label: '预警时间',
			prop: 'warnTime'
		},
		{
			label: '预警类型',
			prop: 'warnType'
		},
		{
			label: '预警内容',
			prop: 'warnContent',
			width: 400
		},
		{
			label: '处理情况',
			prop: 'dealStatus',
			render: (h, scope) => {
				return (
					<el-select v-model={scope.row.dealStatus} onChange={(val)=>setDealStatus(val, scope.row)}>
						<el-option value="已处理"></el-option>
						<el-option value="未处理"></el-option>
					</el-select>
				)
			}
		}
	])
	async function setDealStatus(val, row) {
		let res = await myProjectApi.updatePorWarn({
			id: row.id,
			recStatus: val
		})
		if (res.code === 200) {
			Swall('success', '处理成功')
			query()
		}
	}
</script>

<style scoped lang="scss"></style>
