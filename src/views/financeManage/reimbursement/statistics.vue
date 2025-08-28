<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-date-picker v-model="form.yearMonth" type="month" placeholder="选择月份" value-format="YYYY-MM" />
			</el-form-item>
			<!-- <el-form-item label="报销类型">
				<el-select v-model="form.expType">
					<el-option label="费用报销单" value="FEE"></el-option>
					<el-option label="差旅费用报销单" value="TRAVEL"></el-option>
				</el-select>
			</el-form-item> -->
			<el-form-item label="公司">
				<el-select clearable v-model="form.company">
					<el-option v-for="(item, index) in subsidiaryList" :key="index" :value="item.value"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="部门">
				<el-select clearable filterable v-model="form.deptName" value-key="id" @change="setItems">
					<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.name"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="费用类型">
				<el-cascader
					:collapse-tags="true"
					:max-collapse-tags="2"
					filterable
					collapse-tags-tooltip
					v-model="form.expItemId"
					@change="setKemu"
					:options="subjectList"
					:props="{
						multiple: false,
						expandTrigger: 'hover',
						value: 'id',
						label: 'name',
						checkStrictly: true
					}"
					placeholder="请选择"
					clearable
				>
					<template #default="{ node, data }">
						<span>{{ data.name }}</span>
						<span v-if="!node.isLeaf"> ({{ data.children.length }}) </span>
					</template>
				</el-cascader>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			class="tableArea"
			v-model="tableList"
			:columns="Column"
			:span-method="objectSpanMethod"
			show-summary
			:summary-method="(v) => tool.getSummaries(v, ['amount'])"
		></JkNewTable>
	</div>
</template>

<script setup lang="jsx">
	import { subsidiaryList } from '@/views/flw/customform/reimburse/debit.js'
	import tool from '@/utils/tool'
	import { getDictList } from '@/api/webapp'
	import _ from 'lodash'
	import expenseApi from '@/api/reimburse/expenseApi'
	import moment from 'moment'

	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	// 明细科目列表
	const subjectList = tool.dictTypeList('FINCATE')
	function setItems(item) {
		nextTick(() => {
			// form.value.orgId = item.id
			// form.value.deptName = item.id
		})
	}
	const form = ref({
		yearMonth: moment().format('YYYY-MM')
	})
	const subjectDict = ref({})
	async function getSubjectList() {
		const ret = await getDictList({ type: 'FINCATE' })
		subjectDict.value = _.keyBy(ret.data, 'id')
		getParentDictOptions(ret.data)
	}
	const parentDictOptions = ref()
	function getParentDictOptions(val) {
		let obj = {}
		val.forEach((item) => {
			if (!Object.keys(obj).includes(item.parentId)) {
				obj[item.parentId] = item.parentDictLabel
			}
		})
		parentDictOptions.value = obj
	}
	function setKemu(val) {
		if (val?.length == 1) {
			form.value.expItem = parentDictOptions.value[val[0]]
		} else if (val?.length == 2) {
			let itemName = subjectDict.value[form.value.expItemId?.[1]]
			form.value.expItem = itemName?.parentDictLabel
			form.value.secondExpItem = itemName?.dictLabel
		} else {
			form.value.expItem = ''
			form.value.secondExpItem = ''
		}
		console.log(form.value, 'form.value')
	}
	const tableList = ref([])
	const Column = ref([
		{
			label: '公司',
			prop: 'company'
		},
		{
			label: '费用承担部门',
			prop: 'deptName'
		},
		{
			label: '费用类型（一级）',
			prop: 'expItem'
		},
		{
			label: '费用类型（二级）',
			prop: 'secondExpItem'
		},
		{
			label: '金额',
			prop: 'amount'
		}
	])
	async function query() {
		let params = {
			...form.value
		}
		delete params.expItemId
		let res = await expenseApi.monthTotal(params)
		if (res.code == 200) {
			tableList.value = res.data
		}
	}
	function reset() {
		form.value = {
			yearMonth: moment().format('YYYY-MM')
		}
		query()
	}
	function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
		//定义需要合并的列字段，有哪些列需要合并，就自定义添加字段即可
		const fields = ['company', 'deptName', 'expItem']
		// 判断只合并定义字段的列数据
		if (row[column.property] && fields.includes(column.property)) {
			return tool.calculateRowspan(row, rowIndex, column.property, tableList.value)
		}
	}
	onBeforeMount(() => {
		getSubjectList()
		query()
	})
</script>

<style scoped lang="scss"></style>
