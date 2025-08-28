<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="" size="default">
				<el-select v-model="form.partnerType" placeholder="请选择伙伴类型" size="large" @change="onChange" clear>
					<el-option v-for="(item, index) in partnerTypeOptions" :key="index" :label="item.label" :value="item.label" />
				</el-select>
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
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
			</el-form-item>
		</el-form>
		<el-tabs v-model="activeName" @tab-click="handleClick">
			<el-tab-pane :label="form.partnerType + '近一年收入合同清单'" name="yearArchive"></el-tab-pane>
			<el-tab-pane :label="form.partnerType + '超过3个月未归档合同数统计表'" name="quarterArchive"></el-tab-pane>
		</el-tabs>
		<!-- 部门年度合同统计表 -->
		<el-table
			v-loading="tableLoding"
			:data="tableDataList"
			:header-cell-style="{ 'text-align': 'center' }"
			:cell-style="{ 'text-align': 'center' }"
			style="width: 100%"
			:key="Math.random()"
			><el-table-column v-if="tableDataList.length > 0" type="index" label="序号" width="70" />
			<el-table-column
				v-for="(item, index) in columns"
				:prop="item.prop"
				:label="item.label"
				sortable
				show-overflow-tooltip
				:key="index"
			></el-table-column>
		</el-table>
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
	</div>
</template>

<script setup>
	import { timeFmt } from '@/utils'
	import moment from 'moment'
	import { ElMessage } from 'element-plus'
	import argment from '@/api/biz/argmentArchive.js'
	import tool from '@/utils/tool'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { isNull } from 'lodash'
	const { getBillReport } = argment
	const partnerTypeOptions = tool.dictList('HBLX')
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		timeRange: [],
		keyWord: '',
		// 1: 一年归档; 2: 三个月未归档
		type: 1,
		partnerType: partnerTypeOptions[1].label
	})
	const columnsTypeDict = {
		contractNo: '合同编号',
		projectName: '合同名称',
		secondLevel: '工程类别',
		contractAmount: '合同金额',
		counterparty: '甲方',
		secondparty: '乙方',
		// 投资规模(万元)
		investScale: '投资(万元)',
		// 合作伙伴责任单位
		companyOrDepartment: '合作单位',
		// 合作伙伴责任人
		owner: '单位责任人',
		register: '合同签订人',
		sealDate: '	盖章日期',
		filingDate: '归档日期',
		isFiling: '是否归档'
	}
	const activeName = ref('yearArchive')
	const tableLoding = ref(false)

	const columns = ref([])
	const tableDataList = ref([])
	function onChange(val) {
		form.value.partnerType = val
		getTableListData()
	}
	function handleClick(tab, event) {
		form.value.type = (Number(tab.index) % 2) + 1
		getTableListData()
	}
	const getTableListData = async () => {
		tableLoding.value = true
		columns.value = []
		let billReport
		try {
			billReport = await getBillReport({
				reportType: form.value.type,
				type: form.value.partnerType,
				searchKey: form.value.keyWord || undefined,
				size: queryParms.size,
				current: queryParms.page,
				startDate: timeFmt(form.value.timeRange && form.value.timeRange[0]),
				endDate: timeFmt(form.value.timeRange && form.value.timeRange[1])
			})
			queryParms.total = billReport.total
			console.log(billReport)
			tableDataList.value = billReport.records
			for (let dataItem of tableDataList.value) {
				dataItem.filingDate = isNull(dataItem.filingDate) ? '' : moment(dataItem.filingDate).format('YYYY-MM-DD')
				dataItem.sealDate = isNull(dataItem.sealDate) ? '' : moment(dataItem.sealDate).format('YYYY-MM-DD')
			}
			// 设置列名
			if (tableDataList.value[0]) {
				for (let item in tableDataList.value[0]) {
					columns.value.push({ prop: item, label: columnsTypeDict[item] })
				}
			}
			tableLoding.value = false
		} catch (error) {
			ElMessage.error('获取数据错误')
		}
	}
	// 导出Excel
	function toExcel() {
		// const tHeader = Object.values(tableCorrespondence)
		const tHeader = []
		columns.value.forEach((item) => {
			tHeader.push(item.label)
		})
		const data = []
		tableDataList.value.forEach((item) => {
			const value = Object.values(item)
			// value.shift()
			data.push(value)
		})
		const time = moment().format('YYYYMMDD')
		export_json_to_excel({
			header: tHeader, //表头
			data, //具体数据,二维数组
			filename: 'excel-list' + time, //非必填
			autoWidth: true, //非必填
			bookType: 'xlsx' //非必填
		})
	}
	function query() {
		queryParms.page = 1
		getTableListData()
	}
	function sizeChange(e) {
		queryParms.page = 1
		queryParms.size = e
		getTableListData()
	}
	function pageChange(e) {
		queryParms.page = e
		getTableListData()
	}
	function reset() {
		queryParms.page = 1
		activeName.value = 'yearArchive'
		form.value = {
			timeRange: [],
			type: 1,
			partnerType: partnerTypeOptions[1].label
		}
		query()
	}
	onMounted(async () => {
		await getTableListData()
	})
</script>

<style lang="scss" scoped></style>
