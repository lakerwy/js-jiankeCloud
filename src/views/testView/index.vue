<template>
	<div>
		<JkNewTable
			ref="tableRef"
			:columns="columnsA"
			:queryApi="surveyApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
	</div>
</template>

<script setup name="GanttTask">
	import surveyApi from '@/api/branch/surveyApi'

	const form = reactive({
		page: 1,
		pageSize: 10
	})

	const columnsA = ref([
		{
			label: 'ID',
			prop: 'id',
			resizable: true
		},
		{
			label: 'sn',
			prop: 'sn'
		},
		{
			label: 'title',
			prop: 'title'
		},
		{
			label: 'content',
			prop: 'content',
			resizable: true
		},
		{
			label: 'createTime',
			prop: 'createTime'
		}
	])

	// 处理列宽调整

	const aResizeColumn = (newWidth, obj) => {
		const column = columnsA.value.find((col) => col.dataIndex == obj?.dataIndex)
		console.log('handleResizeColumn', {
			column,
			newWidth,
			obj
		})
		if (column) {
			column.width = newWidth
			columnsA.value = [...columnsA.value] // 触发响应式更新
			console.log(`列 ${obj?.dataIndex} 宽度已调整为 ${newWidth}px`)
		}
	}
</script>

<style lang="scss"></style>
