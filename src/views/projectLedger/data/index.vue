<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-select v-model="form.type" @change="query()">
					<el-option label="按年度" value="按年度"></el-option>
					<el-option label="按季度" value="按季度"></el-option>
				</el-select>
			</el-form-item>

			<el-form-item label="">
				<el-date-picker v-model="form.year" type="year" value-format="YYYY"></el-date-picker
			></el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="success" @click="exportExcel">导出Excel</el-button>
			</el-form-item>
		</el-form>

		<JkNewTable
			ref="tableRef"
			:columns="Columns"
			:queryApi="porStaticApi.fgsData"
			:queryParms="form"
			:headerWidthObj="{ 16: 30, 17: 30, 20: 30, 21: 30 }"
			show-summary
			:summary-method="(v) => tool.getSummaries(v, sumCol)"
		></JkNewTable>
	</div>
</template>

<script setup lang="jsx">
	import { Columns } from './index'
	import porStaticApi from '@/api/projectLedger/porStaticApi'
	import moment from 'moment'
	import tool from '@/utils/tool'

	import { useTableColumns } from './useTableColumns'
	// -----------------------检索部分--------------------------

	const form = reactive({
		type: '按年度',
		year: moment().format('YYYY')
	})

	const tableRef = ref()
	const sumCol = [
		'sumAmount',
		'contractAmount',
		'jyAmount',
		'scAmount',
		'ysAmount',
		'hsAmount',
		'yfAmount',
		'hfAmount',
		'bmAmount',
		'lr1',
		'lr2'
	]

	function query() {
		tableRef.value.getList()
	}
	function reset() {
		tableRef.value.getList(true)
	}

	// -----------------------检索部分结束--------------------------

	async function exportExcel() {
		tableRef.value.toExcel(`产值汇总`)
	}
	onBeforeMount(() => {})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
