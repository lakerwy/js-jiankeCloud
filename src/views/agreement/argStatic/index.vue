<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default">
			<el-form-item label="" size="default">
				<el-date-picker v-model="form.year" type="year" placeholder="查询年度" value-format="YYYY"> </el-date-picker>
			</el-form-item>

			<el-form-item>
				<el-date-picker
					v-model="form.timeRange"
					type="daterange"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-tabs v-model="activeName" @tab-click="handleClick">
			<el-tab-pane label="部门年度合同统计表" name="deptReport"></el-tab-pane>
			<el-tab-pane label="零星年度合同统计表" name="starReport"></el-tab-pane>
			<el-tab-pane label="分公司(注册)合同统计表" name="agentReport"></el-tab-pane>
			<el-tab-pane label="分公司年度合同统计表" name="branhReport"></el-tab-pane>
		</el-tabs>
		<!-- 部门年度合同统计表 -->
		<el-table
			v-loading="tableLoding"
			v-model:data="tableDataList"
			:header-cell-style="{ 'text-align': 'center' }"
			:cell-style="{ 'text-align': 'center' }"
			style="width: 100%"
			:key="Math.random()"
		>
			<el-table-column
				v-for="(item, index) in columns"
				v-model:prop="item.prop"
				v-model:label="item.label"
				:key="index"
				width="150"
				:fixed="index == 0"
				show-overflow-tooltip
			>
				<el-table-column
					v-if="item.children && item.children.length > 0"
					v-for="(i, index) in item.children"
					:label="i.label"
					:key="index"
					width="150"
				>
					<template #default="scope">
						{{ scope.row[i.prop].indexOf('.') > -1 ? Number(scope.row[i.prop]).toFixed(2) : scope.row[i.prop] }}
					</template>
				</el-table-column>
			</el-table-column>
		</el-table>
		<!-- <el-pagination
      :total="queryParms.total"
      :page-size="queryParms.size"
      :current-page="queryParms.page"
      layout="total, prev, pager, next, sizes"
      @size-change="sizeChange"
      @current-change="pageChange"
    /> -->
	</div>
</template>

<script setup>
	import { timeFmt } from '@/utils'
	import moment from 'moment'
	// import {listReport} from "@api/agreement/listReport"
	import reportApi from '../../../api/agreement/listReport'

	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		timeRange: [],
		year: moment().format('YYYY'),
		type: '公司部门'
	})
	const activeName = ref('deptReport')
	const tableLoding = ref(false)
	const tableList = ref({})
	const columns = ref([])
	const tableDataList = ref([])
	function handleClick(tab, event) {
		switch (tab.index) {
			case '0':
				form.value.type = '公司部门'
				break
			case '1':
				form.value.type = '零星'
				break
			case '2':
				form.value.type = '分公司（注册）'
				break
			case '3':
				form.value.type = '分公司'
				break
		}
		console.log(form.value.type)

		getTableList()
	}
	const getTableList = async () => {
		tableLoding.value = true
		const ret = await reportApi.listReport({
			year: form.value.year,
			startDate: timeFmt(form.value.timeRange && form.value.timeRange[0]),
			endDate: timeFmt(form.value.timeRange && form.value.timeRange[1]),
			type: form.value.type
		})
		console.log(ret)

		if (ret.code == 200) {
			nextTick(() => {
				tableList.value = ret.data
				columns.value = tableList.value.columns
				tableDataList.value = tableList.value.tableDataList
			})
			tableLoding.value = false
		}
	}

	function query() {
		getTableList()
	}

	function reset() {
		activeName.value = 'deptReport'
		form.value = {
			timeRange: [],
			year: moment().format('YYYY')
		}
		query()
	}

	onMounted(async () => {
		await getTableList()
	})
</script>

<style lang="scss" scoped></style>
