<template>
	<div>
		<TextTab v-model="isCardTab" :tabNames="['周报', '月报']" @changeTab="query" />
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="myProjectApi.getReportListByPrjId"
			:queryParms="form"
			hasPage
		></JkNewTable>
		<MonthDialog
			:type="isCardTab ? '月报' : '周报'"
			ref="monthDialogRef"
			:formProject="formProject"
			:porProjectId="form.porProjectId"
			@success="query"
		/>
	</div>
</template>

<script setup lang="jsx">
	import myProjectApi from '@/api/projectLedger/myProjectApi'
	import TextTab from '../component/TextTab.vue'
	import MonthDialog from '../component/MonthDialog.vue'

	const isCardTab = ref(false)
	const detailId = inject('detailId')
	const formProject = inject('formProject')
	const form = computed(() => {
		return {
			porProjectId: detailId.value,
			reportType: isCardTab.value ? '月报' : '周报'
		}
	})
	const tableRef = ref()
	function query() {
		nextTick(() => {
			tableRef.value.getList()
		})
	}
	const Columuns = computed(() => {
		let temp = [
			{
				label: '序号',
				type: 'index',
				width: 60,
				align: 'center',
				notExport: true
			},
			{
				label: '填报时间',
				prop: 'reportFillTime'
			},
			{
				label: '填写人',
				prop: 'reportOptName'
			},
			{
				label: '项目整体进度',
				prop: 'reportRate'
			},
			{
				label: '预计完工时间',
				prop: 'reportPreEndDate'
			},
			{
				label: '项目经理',
				prop: 'reportLeaderName'
			},
			{
				label: '备注',
				prop: 'reportMemo'
			},
			{
				label: '本周工作',
				prop: 'reportWork'
			},
			{
				label: '未按计划完成的工作、原因阐述及计划',
				prop: 'reportNotPlan'
			},
			{
				label: '下周计划',
				prop: 'reportPlan'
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
							<ElButton size="small" type="primary" onClick={() => toDetail(scope.row, 'see')}>
								详情
							</ElButton>
						</div>
					)
				}
			}
		]
		if (isCardTab.value) {
			temp[7].label = '本月工作'
			temp[9].label = '下月计划'
		}
		return temp
	})
	// -----------------------抽屉部分--------------------------
	const monthDialogRef = ref()
	async function toDetail(row, type) {
		monthDialogRef.value.open(row, type)
	}
	// -----------------------抽屉部分结束--------------------------
</script>

<style scoped lang="scss"></style>
