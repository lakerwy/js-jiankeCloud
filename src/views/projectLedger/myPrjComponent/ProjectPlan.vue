<template>
	<div>
		<TextTab v-model="isCardTab" :tabNames="['列表', '甘特图']" />
		<div v-if="isCardTab">
			<JkGantt :taskData="taskData" />
		</div>
		<JkNewTable
			:showTable="!isCardTab"
			ref="tableRef"
			v-model="tableList"
			:columns="Columuns"
			:queryApi="myProjectApi.getTaskListByPrjId"
			:queryParms="form"
			hasPage
		></JkNewTable>
	</div>
</template>

<script setup lang="jsx">
	import myProjectApi from '@/api/projectLedger/myProjectApi'
	import TextTab from '../component/TextTab.vue'
	import moment from 'moment'

	const isCardTab = ref(false)
	const detailId = inject('detailId')
	const form = reactive({
		porProjectId: detailId.value
	})
	const tableList = ref([])
	const taskData = computed(() => {
		return tableList.value.map((item) => {
			return {
				id: item.id,
				text: item.taskName,
				start_date: item.taskRealStartDate ? moment(item.taskRealStartDate).format('DD-MM-YYYY') : '',
				end_date: item.taskPlanEndDate ? moment(item.taskPlanEndDate).format('DD-MM-YYYY') : '',
				progress: item.taskFinishRate
			}
		})
	})
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '任务名称',
			prop: 'taskName'
		},
		{
			label: '任务状态',
			prop: 'taskStatus'
		},
		{
			label: '任务责任人',
			prop: 'taskLeaderName'
		},
		{
			label: '任务开始日期',
			prop: 'taskRealStartDate'
		},
		{
			label: '计划完成日期',
			prop: 'taskPlanEndDate'
		},
		{
			label: '实际完成日期',
			prop: 'taskRealEndDate'
		},
		{
			label: '实际工期天数',
			prop: 'taskRealDates'
		},
		{
			label: '完成进度',
			prop: 'taskFinishRate'
		}
	])
</script>

<style scoped lang="scss"></style>
