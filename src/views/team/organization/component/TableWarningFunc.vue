<template>
	<div class="p-4">
		<el-form :model="form" inline class="relative">
			<el-text class="absolute right-1 top-1 cursor-pointer" type="primary" @click="() => tableRef.toExcel()"
				>导出excel</el-text
			>
		</el-form>
		<JkNewTable ref="tableRef" :columns="Columuns" :queryApi="teamSummaryApi.deptDetail" :queryParms="form">
		</JkNewTable>
	</div>
</template>

<script setup name="TableWarning" lang="jsx">
	import teamSummaryApi from '@/api/team/teamSummaryApi'
	import { indicatorOption } from '@/utils/constants'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { monthEnum } from '@/utils/constants'

	const props = defineProps({
		assYear: {
			type: String,
			default: ''
		},
		id: {
			type: String,
			default: ''
		},
		orgId: {
			type: String,
			default: ''
		}
	})

	const form = reactive({
		assYear: props.assYear,
		id: props.id
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '绩效维度',
			prop: 'perfType'
		},
		{
			label: '指标名称',
			prop: 'assName'
		},
		{
			label: '考核细则',
			prop: 'assRule'
		},
		{
			label: '计算公式',
			prop: 'standard'
		},
		{
			label: '权重（%）',
			prop: 'weight'
		},
		{
			label: '目标值',
			prop: 'goalValue',
			render: (h, scope) => (scope.row.goalValue ? scope.row.goalValue + '万元' : scope.row.goalValue)
		},
		{
			label: '数据来源',
			prop: 'fromDept'
		},
		{
			label: '实际完成情况',
			prop: 'actualCompDesc'
		},
		{
			label: '成果附件',
			prop: 'attach'
		},
		{
			label: '完成进度',
			prop: 'progress'
		},
		{
			label: '考评得分',
			prop: 'score'
		},
		{
			label: '状态',
			prop: 'ratingStatus'
		},
		{
			label: '操作',
			prop: 'progress'
		}
	])
	function query() {
		nextTick(() => {
			tableRef.value.getList()
		})
	}
</script>

<style scoped lang="scss"></style>
