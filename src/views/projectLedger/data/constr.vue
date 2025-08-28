<template>
	<div class="app-container style-fmt">
		<!-- construction -->
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="搜索合同名称、合同编号" v-model="form.searchKey"></el-input>
			</el-form-item>

			<el-form-item label="合同签订日期">
				<TimeStartEnd ref="refStartEnd" v-model:startTime="form.startDay" v-model:endTime="form.endDay"></TimeStartEnd>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="success" @click="exportExcel">导出Excel</el-button>
			</el-form-item>
		</el-form>

		<JkNewTable
			ref="tableRef"
			:columns="constrColumns"
			:queryApi="porStaticApi.sgPage"
			:queryParms="form"
			:headerWidthObj="{ 16: 30, 17: 30, 20: 30, 21: 30 }"
			show-summary
			:summary-method="(v) => tool.getSummaries(v, sumCol)"
		></JkNewTable>
	</div>
</template>

<script setup lang="jsx">
	import porStaticApi from '@/api/projectLedger/porStaticApi'
	import moment from 'moment'
	import tool from '@/utils/tool'

	import { useTableColumns } from './useTableColumns'
	// -----------------------检索部分--------------------------

	const form = reactive({
		searchKey: '',
		startDay: null,
		endDay: null
	})

	const tableRef = ref()
	const sumCol = [
		'sumAmount',
		'ysSum',
		'jgJsSum',
		'ysAmount',
		'qualityBondAmount',
		'srHzJsAmount',
		'srHzHsAmount',
		'srJsAmount1',
		'srHsAmount1',
		'srJsAmount2',
		'srHsAmount2',
		'srJsAmount3',
		'srHsAmount3',
		'srJsAmount4',
		'srHsAmount4',
		'srJsAmount5',
		'srHsAmount5',
		'srJsAmount6',
		'srHsAmount6',
		'srJsAmount7',
		'srHsAmount7',
		'srJsAmount8',
		'srHsAmount8',
		'srJsAmount9',
		'srHsAmount9',
		'srJsAmount10',
		'srHsAmount10',
		'srJsAmount11',
		'srHsAmount11',
		'srJsAmount12',
		'srHsAmount12',
		'signYsAmount',
		'signSsAmount',
		'zcHzYfAmount',
		'zcHzSfAmount',
		'zcTaxSfAmount',
		'zcJyfYfAmount',
		'zcJyfSfAmount',
		'zcFbHjJsAmount',
		'zcFbHjFkAmount',
		'zcFbJsAmount1',
		'zcFbFkAmount1',
		'zcFbJsAmount2',
		'zcFbFkAmount2',
		'zcFbJsAmount3',
		'zcFbFkAmount3',
		'zcFbJsAmount4',
		'zcFbFkAmount4',
		'zcFbJsAmount5',
		'zcFbFkAmount5',
		'zcFbJsAmount6',
		'zcFbFkAmount6',
		'zcFbJsAmount7',
		'zcFbFkAmount7',
		'zcFbJsAmount8',
		'zcFbFkAmount8',
		'zcFbJsAmount9',
		'zcFbFkAmount9',
		'zcFbJsAmount10',
		'zcFbFkAmount10',
		'zcFbJsAmount11',
		'zcFbFkAmount11',
		'zcFbJsAmount12',
		'zcFbFkAmount12',
		'zcXcHjAmount',
		'zcXcAmount1',
		'zcXcAmount2',
		'zcXcAmount3',
		'zcXcAmount4',
		'zcXcAmount5',
		'zcXcAmount6',
		'zcXcAmount7',
		'zcXcAmount8',
		'zcXcAmount9',
		'zcXcAmount10',
		'zcXcAmount11',
		'zcXcAmount12'
	]

	function query() {
		tableRef.value.getList()
	}
	const refStartEnd = ref()
	function reset() {
		refStartEnd.value.reset()
		form.searchKey = ''
		form.startDay = null
		form.endDay = null

		tableRef.value.getList(true)
	}

	const { constrColumns } = useTableColumns({ form })

	// -----------------------检索部分结束--------------------------

	async function exportExcel() {
		tableRef.value.toExcel(`施工`)
	}
	onBeforeMount(() => {})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
