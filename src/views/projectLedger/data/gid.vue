<template>
	<div class="app-container style-fmt">
		<!-- geotechnical investigation and design -->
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
			:columns="gidColumns"
			:queryApi="porStaticApi.fsgPage"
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
		'contractAmount',
		'srYsAmount',
		'srHsAmount',
		'srDsAmount',
		'zrSjAmount',
		'signYsAmount',
		'signHsAmount',
		'zcHzYfAmount',
		'zcHzYfAmount',
		'zcJyfYfAmount',
		'zcJyfSfAmount',
		'zcFbYfAmount',
		'zcFbSfAmount',
		'reportRate1',
		'reportRate2',
		'reportRate3',
		'reportRate4',
		'reportRate5',
		'reportRate6',
		'reportRate7',
		'reportRate8',
		'reportRate9',
		'reportRate10',
		'reportRate11',
		'reportRate12'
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

	const { gidColumns } = useTableColumns({ form })

	// -----------------------检索部分结束--------------------------

	async function exportExcel() {
		tableRef.value.toExcel('非施工')
	}
	onBeforeMount(() => {})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
