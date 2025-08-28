<template>
	<div>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="myProjectApi.getPpcListByPrjId"
			:queryParms="form"
			hasPage
		></JkNewTable>
	</div>
</template>

<script setup lang="jsx">
	import myProjectApi from '@/api/projectLedger/myProjectApi'

	const detailId = inject('detailId')
	const form = reactive({
		porProjectId: detailId.value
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
			label: '合同编码',
			prop: 'contractNo'
		},
		{
			label: '回款单位',
			prop: 'unitName'
		},
		{
			label: '收款日期',
			prop: 'hkDate'
		},
		{
			label: '收款金额',
			prop: 'hkAmount'
		}
	])
</script>

<style scoped lang="scss"></style>
