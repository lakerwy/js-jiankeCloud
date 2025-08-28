<template>
	<div class="app-container style-fmt fomt">
		<el-form>
			<el-form-item>
				<el-icon><Plus style="cursor: pointer" @click="add" /></el-icon>
				<el-button type="success" @click="save" style="margin-left: 32px">提交</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border :cell-class-name="cellClassName" @row-click="handleRow">
			<el-table-column fixed label="序号" width="60">
				<template #default="scope">{{ scope.$index + 1 }}</template>
			</el-table-column>
			<el-table-column fixed label="项目编号" prop="contractNo" width="120"> </el-table-column>
			<el-table-column fixed label="项目名称" show-overflow-tooltip width="360">
				<template #default="scope">
					<el-select
						value-key="id"
						placeholder=""
						clearable
						remote
						filterable
						:remote-method="getHetongList"
						v-model="scope.row.projectName"
						style="width: 100%"
						@focus="onFocus(scope.$index)"
						@change="setItems"
					>
						<el-option
							v-for="(item, index) in argList"
							:key="index"
							:label="item.projectName"
							:value="item"
						></el-option>
					</el-select>
				</template>
			</el-table-column>

			<el-table-column fixed width="160">
				<template #header>
					<div>项目竣工日期</div>
					<div>(预计)</div>
				</template>
				<template #default="scope">
					<el-date-picker
						type="date"
						v-model="scope.row.preCompleDate"
						placeholder="选择日期"
						style="width: 128px"
						size="default"
						class="time-picker"
					></el-date-picker>
				</template>
			</el-table-column>
			<el-table-column width="160">
				<template #header>
					<div>项目竣工日期</div>
					<div>(实际)</div>
				</template>
				<template #default="scope">
					<el-date-picker
						type="date"
						v-model="scope.row.compleDate"
						placeholder="选择日期"
						style="width: 128px"
						size="default"
						class="time-picker"
					></el-date-picker>
				</template>
			</el-table-column>

			<el-table-column width="180">
				<template #header>
					<div>截止2022年12月</div>
					<div>累计已完成产值（万元）</div>
				</template>
				<template #default="scope">
					<el-input type="number" v-model="scope.row.accCompletedOutput" clearable class="no-number"></el-input>
				</template>
			</el-table-column>
			<el-table-column width="160">
				<template #header>
					<div>2023年1季度</div>
					<div>完成产值（万元）</div>
				</template>
				<template #default="scope">
					<el-input type="number" v-model="scope.row.tmpCompletedOutput" clearable class="no-number"></el-input>
				</template>
			</el-table-column>

			<el-table-column label="填报年份" width="100">
				<template #default="scope">
					<el-input v-model="scope.row.year" clearable></el-input>
				</template>
			</el-table-column>

			<el-table-column label="填报月份" width="100">
				<template #default="scope">
					<el-input v-model="scope.row.month" clearable></el-input>
				</template>
			</el-table-column>

			<el-table-column label="项目累计产值（万元）" width="120">
				<template #default="scope">
					{{ Number(scope.row.accCompletedOutput) + Number(scope.row.tmpCompletedOutput) }}
				</template>
			</el-table-column>
			<!-- <el-table-column fixed label="项目形象进度" prop="jindu"> </el-table-column> -->

			<el-table-column label="合同甲方名称" prop="counterparty" show-overflow-tooltip width="200"> </el-table-column>
			<el-table-column label="责任部门" prop="companyOrDepartment" width="120"> </el-table-column>
			<el-table-column label="项目所在省份" prop="province" width="120"> </el-table-column>
			<el-table-column label="项目类型" prop="secondLevel" width="120"> </el-table-column>
			<el-table-column label="合同签订日期" prop="sealDate" width="120"> </el-table-column>
			<el-table-column label="合同签订金额（万元）" prop="contractAmount" width="120"> </el-table-column>

			<el-table-column fixed="right" label="操作" width="120">
				<template #default="scope">
					<span @click="del(scope.$index)" style="cursor: pointer"
						><el-icon><Delete /></el-icon
					></span>
				</template>
			</el-table-column>
		</el-table>
	</div>
</template>

<script setup name="chanzhiAdd">
	import router from '@/router'
	import chanzhiApi from '@/api/branch/chanzhiApi'
	import hetongApi from '@/api/crm/hetongApi'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Delete, Plus } from '@element-plus/icons'
	import _ from 'lodash'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import { timeFmt } from '@/utils'
	import tool from '@/utils/tool'

	const userInfo = tool.data.get('USER_INFO')
	const activeIndex = ref(null)
	const tableList = ref([])

	// 数据初始化
	let detail = {
		operator: userInfo.id,
		orgId: userInfo.userInfo,
		contractNo: null,
		projectName: null,
		counterparty: null,
		companyOrDepartment: null,
		province: null,
		secondLevel: null,
		sealDate: null,
		contractAmount: null,
		preCompleDate: null,
		compleDate: null,
		year: null,
		month: null,
		accCompletedOutput: 0,
		tmpCompletedOutput: 0
	}

	const actionType = ref()

	function add() {
		tableList.value.push({
			operator: userInfo.id,
			orgId: userInfo.userInfo,
			contractNo: null,
			projectName: null,
			counterparty: null,
			companyOrDepartment: null,
			province: null,
			secondLevel: null,
			sealDate: null,
			contractAmount: null,
			preCompleDate: null,
			compleDate: null,
			year: null,
			month: null,
			accCompletedOutput: 0,
			tmpCompletedOutput: 0
		})
	}

	function del(index) {
		tableList.value.splice(index, 1)
	}
	const save = async () => {
		console.log('tableList', tableList)
		let data = tableList.value.filter((item) => item.contractNo)
		console.log('data', data)
		const ret = await chanzhiApi.batchSave({ outputlist: data })
		if (ret.code == 200) {
			Swall('success', '保存成功')
			router.push({ path: '/chanzhi' })
		}
	}
	function resetInfo() {
		Object.keys(detail.value).forEach((key) => {
			detail.value[key] = null
			if ((key = 'id')) {
				detail.value[key] = undefined
			}
		})
	}

	// 搜索合同
	const argList = ref([])
	async function getHetongList(query) {
		const ret = await hetongApi.page({
			current: 1,
			size: 20,
			searchKey: query
		})
		if (ret.code == 200) {
			argList.value = ret.data.records
		}
	}

	function onFocus(index) {
		activeIndex.value = index
	}
	function setItems(item) {
		console.log('item', item)
		tableList.value[activeIndex.value].contractNo = item.contractNo
		tableList.value[activeIndex.value].projectName = item.projectName
		tableList.value[activeIndex.value].counterparty = item.counterparty
		tableList.value[activeIndex.value].companyOrDepartment = item.companyOrDepartment
		tableList.value[activeIndex.value].secondLevel = item.secondLevel
		tableList.value[activeIndex.value].sealDate = item.sealDate ? moment(item.sealDate).format('YYYY-MM-DD') : null

		tableList.value[activeIndex.value].contractAmount = item.contractAmount / 10000
	}

	function cellClassName({ row, column, rowIndex, columnIndex }) {
		row.index = rowIndex
		column.index = columnIndex
	}
	async function handelCell(row, column, cell, event) {}
	async function handleRow(row, column, event) {}
	onMounted(async () => {
		tableList.value = [detail]

		await getHetongList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
