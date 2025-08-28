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
	</div>
</template>

<script setup>
	import { timeFmt } from '@/utils'
	import moment from 'moment'
	import { ElMessage } from 'element-plus'
	import argment from '@/api/biz/argmentArchive.js'
	import { isNull } from 'lodash'
	import tool from '@/utils/tool'
	import { export_json_to_excel } from '@/utils/export2Excel'
	const { getFilingReport } = argment
	const partnerTypeOptions = tool.dictList('HBLX')
	console.log(partnerTypeOptions)
	const form = ref({
		timeRange: [],
		year: moment().format('YYYY'),
		// 1: 一年归档; 2: 三个月未归档
		type: 1,
		partnerType: partnerTypeOptions[1].label
	})
	const columnsTypeDict = {
		partnerId: '责任部门id',
		partnerName: '责任部门',
		totalNum: '合同总数',
		filingNum: '归档数',
		unFilingNum: '未归档数',
		filingRate: '近一年合同归档率(90%合格)',
		threeUnFilingNum: '超过3个月未归档数',
		partnerType: '伙伴类型'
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
	function formatRate(rate) {
		return (rate * 100).toFixed(2) + '%'
	}
	const getTableListData = async () => {
		tableLoding.value = true
		columns.value = []
		let filingReport
		try {
			filingReport = await getFilingReport({
				reportType: form.value.type,
				partnerType: form.value.partnerType,
				startDate: timeFmt(form.value.timeRange && form.value.timeRange[0]),
				endDate: timeFmt(form.value.timeRange && form.value.timeRange[1])
			})
			tableDataList.value = filingReport
			for (let dataItem of tableDataList.value) {
				delete dataItem.partnerType
				delete dataItem.partnerId
				if (form.value.type == 1) {
					dataItem.filingRate = formatRate(dataItem.filingRate)
				}
			}

			tableLoding.value = false
			if (filingReport[0]) {
				for (let item in filingReport[0]) {
					if (!isNull(filingReport[0][item])) {
						columns.value.push({ prop: item, label: columnsTypeDict[item] })
					}
				}
			}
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
		const preData = []
		tableDataList.value.forEach((item) => {
			const value = Object.values(item)

			preData.push(value)
		})
		const time = moment().format('YYYYMMDD')

		let data = preData.map((item) => {
			item = item.filter((v) => v !== null)
			return item
		})

		export_json_to_excel({
			header: tHeader, //表头
			data, //具体数据,二维数组
			filename: 'excel-list' + time, //非必填
			autoWidth: true, //非必填
			bookType: 'xlsx' //非必填
		})
	}
	function query() {
		getTableListData()
	}
	function reset() {
		activeName.value = 'yearArchive'
		form.value = {
			timeRange: [],
			year: moment().format('YYYY'),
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
