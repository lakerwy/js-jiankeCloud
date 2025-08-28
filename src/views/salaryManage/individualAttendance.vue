<template>
	<div>
		<el-form :model="form" inline>
			<el-form-item>
				<el-date-picker
					class="time-picker"
					type="year"
					placeholder="请选择日期"
					v-model="form.yearMonth"
					value-format="YYYY"
					@change="query"
				></el-date-picker>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			size="small"
			max-height="600"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			class="tableAuto"
			table-layout="auto"
		>
			<el-table-column v-for="item in Columns" v-bind="getColumnProps(item)" show-overflow-tooltip> </el-table-column>
		</el-table>
		<!-- 分页器 -->
	</div>
</template>

<script setup>
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import attendApi from '@/api/hr/salary/attendApi'
	import { attendanceColumns, getColumnProps } from './utils/constant'
	const form = reactive({
		yearMonth: moment().format('YYYY')
	})
	const Columns = computed(() => {
		return attendanceColumns.filter((v) => !['应计薪天数', '产假'].includes(v.title))
	})
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})

	const tableList = ref()

	async function getTableList() {
		let parms = {
			...form
		}
		const ret = await attendApi.empAttend(parms)
		if (ret.code == 200) {
			tableList.value = ret.data
		}
	}
	// -----------------------检索部分结束--------------------------
	// 抽屉部分

	function reset() {
		Object.keys(form).forEach((key) => {
			if (key == 'yearMonth') {
				form[key] = moment().format('YYYY')
			} else {
				form[key] = ''
			}
		})
		query()
	}

	async function toExcel(v) {
		let expList
		const tHeader = []
		const filterVal = []
		const ret = await attendApi.page({
			...form
		})
		expList = ret.data.records
		Object.keys(indexObj).forEach((key) => {
			tHeader.push(key)
			filterVal.push(indexObj[key])
		})
		const dictMap = {}
		let data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}

	function query() {
		queryParms.page = 1
		getTableList()
	}
	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped></style>
