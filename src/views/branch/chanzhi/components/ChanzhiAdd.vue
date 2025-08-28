<template>
	<el-drawer v-model="drawerAdd" :with-header="false" :size="1100">
		<div style="padding: 20px 0 0 20px">
			<div id="printArea" style="width: 999px">
				<div class="item-add">
					<el-icon><Plus style="cursor: pointer" @click="add" /></el-icon>
					<el-button type="primary" class="el-icon-circle-check item-save" @click="save"> 保存</el-button>
				</div>

				<div flex="main:justify">
					<h2>建筑业产值填报</h2>
				</div>

				<div class="pra-line"></div>

				<!-- 表单 -->
				<el-form
					label-position="top"
					label-width="80px"
					size="large"
					v-for="(chan, index) in chanzhiData"
					:key="index"
					class="item-form"
				>
					<div class="table-container">
						<table class="table-layout">
							<tbody>
								<tr>
									<td class="table-cell height36">
										<div class="static-content-item">项目名称</div>
									</td>
									<td colspan="7">
										<el-select
											value-key="id"
											placeholder=""
											clearable
											remote
											filterable
											:remote-method="getHetongList"
											v-model="chan.projectName"
											style="width: 100%"
											@focus="onFocus(index)"
											@change="setItems"
										>
											<el-option
												v-for="(item, index) in argList"
												:key="index"
												:label="item.projectName"
												:value="item"
											></el-option>
										</el-select>
									</td>
								</tr>

								<tr>
									<td class="table-cell height36">
										<div class="static-content-item">项目编号</div>
									</td>
									<td>
										<el-input v-model="chan.contractNo" disabled></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">合同甲方名称</div>
									</td>
									<td colspan="5">
										<el-input v-model="chan.counterparty" disabled></el-input>
									</td>
								</tr>

								<tr>
									<td class="table-cell height36">
										<div class="static-content-item">责任部门</div>
									</td>
									<td>	<el-input v-model="chan.companyOrDepartment" disabled></el-input>
										</td>
									<td class="table-cell">
										<div class="static-content-item">项目类型</div>
									</td>
									<td> <el-input v-model="chan.secondLevel" disabled></el-input></td>
									<td class="table-cell">
										<div class="static-content-item">合同签订日期</div>
									</td>
									<td>
										<el-date-picker
											disabled
											type="date"
											v-model="chan.sealDate"
											placeholder="选择日期"
											format="YYYY-MM-DD"
											class="time-picker"
											value-format="YYYY-MM-DD HH:mm:ss"
										></el-date-picker>
									</td>
								</tr>

								<tr>
									<td class="table-cell height36">
										<div class="static-content-item"><span class="red-dot">*</span>项目所在省份</div>
									</td>
									<td>
										<!-- <el-input clearable v-model="chan.province"></el-input> -->
										<el-select v-model="chan.province" filterable placeholder="请选择">
											<el-option v-for="item in provinceEnum" :key="item" :label="item" :value="item" />
										</el-select>
									</td>
									<td class="table-cell">
										<div class="static-content-item"><span class="red-dot">*</span>项目竣工日期（预计）</div>
									</td>
									<td>
										<el-date-picker
											type="date"
											v-model="chan.preCompleDate"
											placeholder="选择日期"
											format="YYYY-MM-DD"
											class="time-picker"
											value-format="YYYY-MM-DD HH:mm:ss"
										></el-date-picker>
									</td>
									<td class="table-cell">
										<div class="static-content-item"><span class="red-dot">*</span>项目竣工日期(实际)</div>
									</td>
									<td>
										<el-date-picker
											type="date"
											v-model="chan.compleDate"
											placeholder="选择日期"
											format="YYYY-MM-DD"
											class="time-picker"
											value-format="YYYY-MM-DD HH:mm:ss"
										></el-date-picker>
									</td>
								</tr>

								<tr>
									<td class="table-cell">
										<div class="static-content-item">
											<span class="red-dot">*</span>截止{{ pastYear }}年12月<br />累计已完成产值（万元）
										</div>
									</td>
									<td>
										<el-input
											type="number"
											clearable
											v-model="chan.accCompletedOutput"
											@input="outputChange(index)"
											class="no-number"
										></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">本年度{{ pastYear + 1 }}<br />累计已完成产值（万元）</div>
									</td>
									<td>
										<el-input v-model="chan.yearOutput" disabled></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item">当前<br />累计已完成产值（万元）</div>
									</td>
									<td>
										<el-input v-model="chan.grosssOutput" disabled></el-input>
									</td>
								</tr>

								<!-- 季度产值 -->
								<tr>
									<td class="table-cell height36">
										<div class="static-content-item"><span class="red-dot">*</span>本年1季度产值（万元）</div>
									</td>
									<td>
										<el-input
											type="number"
											clearable
											v-model="chan.firstCompletedOutput"
											@input="outputChange(index)"
											class="no-number"
										></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item"><span class="red-dot">*</span>本年2季度产值（万元）</div>
									</td>
									<td>
										<el-input
											type="number"
											clearable
											v-model="chan.secondCompletedOutput"
											@input="outputChange(index)"
											class="no-number"
										></el-input>
									</td>
									<td class="table-cell">
										<div class="static-content-item"><span class="red-dot">*</span>签订合同金额（万元）</div>
									</td>
									<td>
										<el-input type="number" clearable v-model="chan.contractAmount" class="no-number"></el-input>
									</td>
								</tr>

								<tr>
									<td class="table-cell">
										<div class="static-content-item"><span class="red-dot">*</span>本年3季度产值（万元）</div>
									</td>
									<td>
										<el-input
											type="number"
											clearable
											v-model="chan.thirdCompletedOutput"
											@input="outputChange(index)"
											class="no-number"
										></el-input>
									</td>
									<td class="table-cell height36">
										<div class="static-content-item"><span class="red-dot">*</span>本年4季度产值（万元）</div>
									</td>
									<td>
										<el-input
											type="number"
											clearable
											v-model="chan.fourthCompletedOutput"
											@input="outputChange(index)"
											class="no-number"
										></el-input>
									</td>
								</tr>

								<tr>
									<td class="table-cell height36">
										<div class="static-content-item"><span class="red-dot">*</span>填报年份</div>
									</td>
									<td>
										<!-- <el-input clearable v-model="chan.year"></el-input> -->
										<el-date-picker v-model="chan.year" type="year" value-format="YYYY" placeholder="请选择年份" />
									</td>
									<td class="table-cell">
										<div class="static-content-item"><span class="red-dot">*</span>填报月份</div>
									</td>
									<td>
										<!-- <el-input clearable v-model="chan.month"></el-input> -->
										<el-select v-model="chan.month" filterable placeholder="请选择">
											<el-option v-for="item in monthEnum" :key="item" :label="item" :value="item" />
										</el-select>
									</td>
								</tr>
							</tbody>
						</table>
					</div>

					<div @click="del(index)" class="item-delete">
						<el-icon><Delete /></el-icon>
					</div>
				</el-form>
			</div>
		</div>
	</el-drawer>
</template>

<script setup>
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
	import { monthEnum, provinceEnum } from '@/utils/constants'

	const userInfo = tool.data.get('USER_INFO')
	const drawerAdd = ref(false)
	const pastYear = ref(moment().format('YYYY'))
	const activeIndex = ref(null)
	const chanzhiData = ref([])

	// 数据初始化
	let detail = {
		operator: userInfo.id,
		orgId: userInfo.orgId,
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
		firstCompletedOutput: 0,
		secondCompletedOutput: 0,
		thirdCompletedOutput: 0,
		fourthCompletedOutput: 0,
		yearOutput: 0,
		grosssOutput: 0
	}

	function add() {
		chanzhiData.value.push({
			operator: userInfo.id,
			orgId: userInfo.orgId,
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
			firstCompletedOutput: 0,
			secondCompletedOutput: 0,
			thirdCompletedOutput: 0,
			fourthCompletedOutput: 0,
			yearOutput: 0,
			grosssOutput: 0
		})
	}

	function del(index) {
		chanzhiData.value.splice(index, 1)
	}

	// 产值输入
	function outputChange(index) {
		console.log('out', index, chanzhiData.value[index])
		chanzhiData.value[index].grosssOutput =
			Number(chanzhiData.value[index].accCompletedOutput) +
			Number(chanzhiData.value[index].firstCompletedOutput) +
			Number(chanzhiData.value[index].secondCompletedOutput) +
			Number(chanzhiData.value[index].thirdCompletedOutput) +
			Number(chanzhiData.value[index].fourthCompletedOutput)

		chanzhiData.value[index].yearOutput =
			Number(chanzhiData.value[index].firstCompletedOutput) +
			Number(chanzhiData.value[index].secondCompletedOutput) +
			Number(chanzhiData.value[index].thirdCompletedOutput) +
			Number(chanzhiData.value[index].fourthCompletedOutput)
	}
	// 保存
	const emit = defineEmits(['itemSave'])
	const save = async () => {
		let data = chanzhiData.value.filter((item) => item.contractNo)

		const ret = await chanzhiApi.batchSave({ outputlist: data })
		if (ret.code == 200) {
			Swall('success', '保存成功')

			emit('itemSave')
			resetInfo()
			drawerAdd.value = false
		}
	}
	function resetInfo() {
		// Object.keys(detail.value).forEach((key) => {
		// 	detail.value[key] = null
		// 	if ((key = 'id')) {
		// 		detail.value[key] = undefined
		// 	}
		// })
		chanzhiData.value = [
			{
				operator: userInfo.id,
				orgId: userInfo.orgId,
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
				firstCompletedOutput: 0,
				secondCompletedOutput: 0,
				thirdCompletedOutput: 0,
				fourthCompletedOutput: 0,
				yearOutput: 0,
				grosssOutput: 0
			}
		]
	}

	// 搜索合同
	const argList = ref([])
	async function getHetongList(query) {
		let params = {
			current: 1,
			size: 20,
			// searchKey: query
			projectName: query
		}
		if (userInfo.category != 'DEPT') {
			params.companyOrDepartment = userInfo.orgName
		}
		const ret = await hetongApi.page(params)
		if (ret.code == 200) {
			argList.value = ret.data.records
		}
	}

	function onFocus(index) {
		activeIndex.value = index
	}
	function setItems(item) {
		console.log('item', item)
		chanzhiData.value[activeIndex.value].contractNo = item.contractNo
		chanzhiData.value[activeIndex.value].projectName = item.projectName
		chanzhiData.value[activeIndex.value].counterparty = item.counterparty
		chanzhiData.value[activeIndex.value].companyOrDepartment = item.companyOrDepartment
		chanzhiData.value[activeIndex.value].secondLevel = item.secondLevel
		chanzhiData.value[activeIndex.value].sealDate = item.sealDate

		chanzhiData.value[activeIndex.value].contractAmount = Number(item.contractAmount) / 10000
	}

	function cellClassName({ row, column, rowIndex, columnIndex }) {
		row.index = rowIndex
		column.index = columnIndex
	}
	async function handelCell(row, column, cell, event) {}
	async function handleRow(row, column, event) {}

	defineExpose({
		pastYear,
		drawerAdd,
		resetInfo
	})

	onMounted(async () => {
		chanzhiData.value = [detail]

		await getHetongList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.item-add {
		margin-bottom: 22px;
	}

	.item-save {
		margin-left: 22px;
	}

	.item-form {
		display: flex;
	}

	.item-delete {
		align-items: center;
		display: flex;
		margin-left: 6px;
		font-size: 20px;
	}
	.item-delete:hover {
		cursor: pointer;
		color: red;
	}

	.red-dot {
		color: red;
		padding-right: 2px;
	}
</style>
