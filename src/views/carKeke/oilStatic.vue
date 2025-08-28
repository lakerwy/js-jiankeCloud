<template>
	<div class="app-container style-fmt">
		<el-form :model="form" label-width="80px" inline size="default">
			<el-form-item label="选择时间" size="default">
				<el-date-picker
					v-model="form.timeRange"
					type="daterange"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item label="" size="default">
				<el-button type="primary" @click="query">搜索</el-button>
				<el-button type="primary" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<h2>车辆平均油耗表</h2>
		<el-table :data="avgOilTable" border size="default" height="500px">
			<el-table-column type="index" label="序号" width="60"> </el-table-column>
			<el-table-column prop="quJian" label="时间区间"> </el-table-column>
			<el-table-column prop="licenseNo" label="车牌号码"> </el-table-column>

			<!-- <el-table-column prop="oilCardNumber" label="油卡号码"> </el-table-column> -->
			<el-table-column prop="subAmount" label="油卡充值合计金额(元)"> </el-table-column>
			<el-table-column prop="subApplyMileages" label="用车里程"> </el-table-column>
			<el-table-column prop="subEnterMileages" label="补登里程"> </el-table-column>
			<el-table-column prop="totalMileages" label="总里程"> </el-table-column>
			<el-table-column prop="avgOil" width="250px">
				<template #header>
					<div>每公里油耗(元/公里)</div>
					<div>=总加油金额/总里程名称</div>
				</template>
			</el-table-column>
		</el-table>
		<el-pagination :total="queryParams.LCtotal" layout="total" />

		<h2 style="margin-top: 50px">部门费用分摊表</h2>
		<el-table :data="avgOilDeptTable" border size="default" height="500px">
			<el-table-column type="index" label="序号" width="60"> </el-table-column>
			<el-table-column prop="quJian" label="时间区间"> </el-table-column>
			<el-table-column prop="dept" label="部门"> </el-table-column>
			<el-table-column prop="licenseNo" label="车牌号"> </el-table-column>
			<el-table-column prop="subApplyMileages" label="用车里程"> </el-table-column>
			<el-table-column prop="avgOil" label="每公里油耗(元/公里)"> </el-table-column>
			<el-table-column prop="subAmount">
				<template #header>
					<div>部门分摊油耗费用(元)</div>
					<div>=用车里程*每公里油耗</div>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<!-- <el-pagination
			:total="queryParams.total"
			:page-size="queryParams.size"
			:current-page="queryParams.page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/> -->

		<el-pagination :total="queryParams.total" layout="total" />
	</div>
</template>

<script setup>
	import { GetAvgOilChart } from '@/api/carKeke'
	import { getDeptUserRole } from '@/api/user'
	import { ElMessage } from 'element-plus'
	import { Swall } from '@/utils/common'
	import _ from 'lodash'
	import moment from 'moment'
	import tool from '@/utils/tool'

	const form = reactive({
		timeRange: []
	})
	const avgOilTable = ref([])
	const avgOilDeptTable = ref([])
	const deptInfo = ref({})
	deptInfo.value = tool.data.get('deptDictionary')
	const queryParams = reactive({
		page: 1,
		size: 10,
		total: 0,
		LCtotal: 0
	})
	// async function getDept() {
	//   const ret = await getDeptUserRole({
	//     IsNeedDept: true
	//   })
	//   if (ret.code !== 200) {
	//     ElMessage({
	//       type: 'warning',
	//       message: '请求失败'
	//     })
	//   }
	//   deptInfo.value = _.keyBy(ret.data.deptZTree, 'id')
	// }
	const timeFmt = (time) => {
		if (time) {
			return moment(time).format('YYYY-MM-DD HH:mm:ss')
		} else {
			return undefined
		}
	}
	async function getAvgOilChart() {
		const ret = await GetAvgOilChart({
			size: queryParams.size,
			current: queryParams.page,
			startDate: timeFmt(form.timeRange[0]),
			endDate: timeFmt(form.timeRange[1])
		})
		if (ret.code !== 200) {
			ElMessage({
				type: 'warning',
				message: '请求失败'
			})
		}
		avgOilTable.value = ret.data.avgOilCarResultDto.map((v) => {
			return v
		})
		queryParams.LCtotal = ret.data.avgOilCarResultDto.length
		avgOilDeptTable.value = ret.data.avgOilDeptResultDto.map((v) => {
			v.subAmount = v.subAmount.toFixed(2)
			v.dept = deptInfo.value[v.dept]?.name
			return v
		})
		queryParams.total = ret.data.avgOilDeptResultDto.length
	}
	function reset() {
		form.timeRange = []
		getAvgOilChart()
	}
	function query() {
		queryParams.page = 0
		getAvgOilChart()
	}
	function sizeChange(e) {
		queryParams.page = 0
		queryParams.size = e
		getAvgOilChart()
	}
	function pageChange(e) {
		queryParams.page = e
		getAvgOilChart()
	}
	onMounted(async () => {
		// await getDept()
		getAvgOilChart()
	})
</script>

<style></style>
