<template>
	<div>
		<template v-for="(item, index) in tableData" :key="index">
			<h3>{{ item.htProjectName }}</h3>
			<JkNewTable ref="tableRef" :columns="Columuns" v-model="item.planList"></JkNewTable>
		</template>
		<el-empty v-if="!tableData.length" description="暂无数据" />
		<CollectDialog ref="collectDialogRef" modelType="回款计划"></CollectDialog>
	</div>
</template>

<script setup lang="jsx">
	import myProjectApi from '@/api/projectLedger/myProjectApi'
	import { processStatusColor, processStatusFmt } from '@/utils/constants'
	import { Swall } from '@/utils/common'
	import CollectDialog from '../component/CollectDialog.vue'

	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '款项性质',
			prop: 'feeType'
		},
		{
			label: '回款节点',
			prop: 'recNode'
		},
		{
			label: '计划回款日期',
			prop: 'plannedRecDate'
		},
		{
			label: '缓冲期(天)',
			prop: 'gracePeriod'
		},
		{
			label: '回款比例（按总价计算）',
			prop: 'recRatio'
		},
		{
			label: '计划回款金额（元）',
			prop: 'plannedRecAmount'
		},
		{
			label: '备注',
			prop: 'memo'
		},
		{
			label: '回款情况',
			prop: 'recStatus',
			render: (h, scope) => {
				return (
					<el-select v-model={scope.row.recStatus} onChange={(val) => setDealStatus(val, scope.row)}>
						<el-option value="未开始"></el-option>
						<el-option value="待收款"></el-option>
						<el-option value="部分回款"></el-option>
						<el-option value="全部回款"></el-option>
					</el-select>
				)
			}
		},
		{
			label: '操作',
			prop: 'controls',
			width: 100,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toCollect(scope.row, 'edit')}>
							收款提醒
						</ElButton>
					</div>
				)
			}
		}
	])
	async function setDealStatus(val, row) {
		let res = await myProjectApi.updateRec({
			id: row.id,
			recStatus: val
		})
		if (res.code === 200) {
			Swall('success', '处理成功')
		}
	}
	const collectDialogRef = ref()
	async function toCollect(row, type) {
		collectDialogRef.value.open(row, type)
	}

	const detailId = inject('detailId')
	const tableData = ref([])
	async function getCollData() {
		let res = await myProjectApi.getRecListByPrjId({
			porProjectId: detailId.value
		})
		if (res.code == 200) {
			tableData.value = res.data
		}
	}
	onMounted(() => {
		getCollData()
	})
</script>

<style scoped lang="scss"></style>
