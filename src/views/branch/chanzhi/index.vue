<template>
	<div class="app-container style-fmt fomt">
		<el-form :model="form" inline>
			<el-form-item label="填报年份">
				<el-date-picker
					@change="query"
					v-model="form.year"
					type="year"
					value-format="YYYY"
					placeholder="请选择填报年份"
				/>
			</el-form-item>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item label="">
				<el-input v-model="form.companyOrDepartment" placeholder="请输入责任部门"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
				<el-button type="primary" plain>Primary</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border @row-dblclick="(row) => toEdit(row.id, 'see')">
			<el-table-column fixed label="序号" type="index" width="80"></el-table-column>
			<el-table-column fixed label="项目编号" prop="contractNo" width="120"> </el-table-column>
			<el-table-column fixed label="项目名称" prop="projectName" show-overflow-tooltip width="300"> </el-table-column>
			<el-table-column label="合同甲方名称" prop="counterparty" show-overflow-tooltip width="200"> </el-table-column>
			<el-table-column label="责任部门" prop="companyOrDepartment" width="120"> </el-table-column>
			<el-table-column label="所在省份" prop="province" width="100"> </el-table-column>
			<el-table-column label="签订合同金额（万元）" prop="contractAmount" width="120"> </el-table-column>

			<el-table-column width="180">
				<template #header>
					<div>截止{{ form.year - 1 }} 年12月</div>
					<div>累计已完成产值（万元）</div>
				</template>
				<template #default="scope">
					{{ scope.row.accCompletedOutput }}
				</template>
			</el-table-column>
			<el-table-column label="本年季度完成产值（万元）" align="center">
				<el-table-column label="第1季度" prop="firstCompletedOutput"></el-table-column>
				<el-table-column label="第2季度" prop="secondCompletedOutput"></el-table-column>
				<el-table-column label="第3季度" prop="thirdCompletedOutput"></el-table-column>
				<el-table-column label="第4季度" prop="fourthCompletedOutput"></el-table-column>
			</el-table-column>
			<el-table-column width="180">
				<template #header>
					<div>本年度</div>
					<div>累计已完成产值（万元）</div>
				</template>
				<template #default="scope">
					{{ scope.row.yearOutput }}
				</template>
			</el-table-column>
			<el-table-column width="180">
				<template #header>
					<div>当前</div>
					<div>累计已完成产值（万元）</div>
				</template>
				<template #default="scope">
					{{ scope.row.grosssOutput }}
				</template>
			</el-table-column>
			<el-table-column label="项目形象进度">
				<template #default="scope">
					<el-tag v-if="scope.row.jindu == '100%'" type="success">{{ scope.row.jindu }}</el-tag>
					<span v-else>{{ scope.row.jindu }}</span>
				</template>
			</el-table-column>

			<el-table-column label="填报年份" prop="year" width="100"> </el-table-column>
			<el-table-column label="填报月份" prop="month" width="100"> </el-table-column>

			<el-table-column width="160">
				<template #header>
					<div>项目竣工日期</div>
					<div>预计 / 实际</div>
				</template>
				<template #default="scope">
					<div v-if="scope.row.preCompleDate">
						<el-tag type="info">预计 {{ scope.row.preCompleDate }}</el-tag>
					</div>
					<div v-if="scope.row.compleDate" style="margin-top: 6px">
						<el-tag type="success">实际 {{ scope.row.compleDate }}</el-tag>
					</div>
				</template>
			</el-table-column>

			<el-table-column label="合同签订日期" prop="sealDate" width="120"> </el-table-column>

			<el-table-column fixed="right" label="操作" width="120">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row.id, 'see')" class="op_button_css"
						>查看</el-button
					>
					<el-button size="small" type="primary" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>

		<!-- 抽屉 start -->
		<el-drawer v-model="drawer" :with-header="false" :size="1100">
			<div style="padding: 20px 0 0 45px">
				<div>
					<el-button type="primary" class="el-icon-circle-check" @click="save" v-if="actionType !== 'see'">
						保存</el-button
					>
					<el-button type="warning" @click="actionType = 'see'" v-if="actionType !== 'see' && actionType !== ''">
						取消</el-button
					>
					<el-button
						type="primary"
						class="el-icon-circle-check"
						@click="actionType = 'edit'"
						v-show="actionType == 'see'"
					>
						编辑</el-button
					>
					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
				</div>
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>建筑业产值明细表（含施工产值）</h2>
					</div>
					<div class="pra-line"></div>
					<el-form ref="vForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell height36">
											<div class="static-content-item">项目名称</div>
										</td>
										<td colspan="7">
											<el-input v-model="detail.projectName" disabled></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell height36">
											<div class="static-content-item">项目编号</div>
										</td>
										<td>
											<el-input v-model="detail.contractNo" disabled></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同甲方名称</div>
										</td>
										<td colspan="5">
											<el-input v-model="detail.counterparty" disabled></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell height36">
											<div class="static-content-item">责任部门</div>
										</td>
										<td><el-input v-model="detail.companyOrDepartment" disabled></el-input></td>
										<td class="table-cell">
											<div class="static-content-item">项目类型</div>
										</td>
										<td><el-input v-model="detail.secondLevel" disabled></el-input></td>
										<td class="table-cell">
											<div class="static-content-item">合同签订日期</div>
										</td>
										<td>
											<el-date-picker
												disabled
												type="date"
												v-model="detail.sealDate"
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
											<!-- <el-input clearable v-model="detail.province"></el-input> -->
											<el-select v-model="detail.province" filterable placeholder="请选择">
												<el-option v-for="item in provinceEnum" :key="item" :label="item" :value="item" />
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item"><span class="red-dot">*</span>项目竣工日期（预计）</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="detail.preCompleDate"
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
												v-model="detail.compleDate"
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
												<span class="red-dot">*</span>截止{{ yearDetail - 1 }}年12月<br />累计已完成产值（万元）
											</div>
										</td>
										<td>
											<el-input
												type="number"
												clearable
												v-model="detail.accCompletedOutput"
												@input="outputChange"
												class="no-number"
											></el-input>
										</td>

										<td class="table-cell">
											<div class="static-content-item">本年度{{ yearDetail }}<br />累计已完成产值（万元）</div>
										</td>
										<td>
											<el-input disabled v-model="detail.yearOutput"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">当前<br />累计已完成产值（万元）</div>
										</td>
										<td><el-input disabled v-model="detail.grosssOutput"></el-input></td>
									</tr>

									<!-- 季度产值 -->
									<tr>
										<td class="table-cell">
											<div class="static-content-item"><span class="red-dot">*</span>本年第1季度产值（万元）</div>
										</td>
										<td>
											<el-input
												type="number"
												clearable
												v-model="detail.firstCompletedOutput"
												@input="outputChange"
												class="no-number"
											></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item"><span class="red-dot">*</span>本年第2季度产值（万元）</div>
										</td>
										<td>
											<el-input
												type="number"
												clearable
												v-model="detail.secondCompletedOutput"
												@input="outputChange"
												class="no-number"
											></el-input>
										</td>

										<td class="table-cell">
											<div class="static-content-item"><span class="red-dot">*</span>签订合同金额（万元）</div>
										</td>
										<td>
											<el-input type="number" clearable v-model="detail.contractAmount" class="no-number"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item"><span class="red-dot">*</span>本年第3季度产值（万元）</div>
										</td>
										<td>
											<el-input
												type="number"
												clearable
												v-model="detail.thirdCompletedOutput"
												@input="outputChange"
												class="no-number"
											></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item"><span class="red-dot">*</span>本年第4季度产值（万元）</div>
										</td>
										<td>
											<el-input
												type="number"
												clearable
												v-model="detail.fourthCompletedOutput"
												@input="outputChange"
												class="no-number"
											></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item"><span class="red-dot">*</span>填报年份</div>
										</td>
										<td>
											<el-date-picker v-model="detail.year" type="year" value-format="YYYY" placeholder="请选择年份" />
										</td>
										<td class="table-cell">
											<div class="static-content-item"><span class="red-dot">*</span>填报月份</div>
										</td>
										<td>
											<!-- <el-input clearable v-model="detail.month"></el-input> -->
											<el-select v-model="detail.month" filterable placeholder="请选择">
												<el-option v-for="item in monthEnum" :key="item" :label="item" :value="item" />
											</el-select>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</el-form>
				</div>
			</div>
		</el-drawer>

		<!-- 新增 start -->
		<ChanzhiAdd ref="refChanzhiAdd" @itemSave="itemSave"></ChanzhiAdd>
	</div>
</template>

<script setup name="chanzhi">
	import ChanzhiAdd from '@/views/branch/chanzhi/components/ChanzhiAdd.vue'
	import router from '@/router'
	import chanzhiApi from '@/api/branch/chanzhiApi'
	import partnerApi from '@/api/info/partnerApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Plus } from '@element-plus/icons'
	import _ from 'lodash'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import { monthEnum, provinceEnum } from '@/utils/constants'

	const userInfo = tool.data.get('USER_INFO')
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		year: moment().format('YYYY'),
		keyWord: '',
		companyOrDepartment: '',
		timeRange: ''
	})
	const yearDetail = ref()

	// 列表
	const tableList = ref()
	const getTableList = async () => {
		// 缓存大区经理字典，登录时有获取，过几天删掉
		const resp = await partnerApi.listGroup({
			isAll: 1
		})
		if (resp.code == 200) {
			resp.data.map((item) => {
				if (item.region === '全部') {
					let infoList = item.infoList

					let managerDict = infoList.reduce((result, item) => {
						const key = item.regionalManager
						if (!result[key]) {
							result[key] = []
						}
						result[key].push(item)
						return result
					}, {})

					tool.data.set('regionalManagerDictionary', managerDict)
				}
			})
		}

		let params = {
			searchKey: form.value.keyWord || undefined,
			companyOrDepartment: form.value.companyOrDepartment || undefined,
			year: form.value.year || undefined,
			size: queryParms.size,
			current: queryParms.page
		}

		if (!hasPerm('Outputvalue')) {
			// todo 大区经理看下辖分公司产值填报
			if (userInfo.firstOrgName === '市场经营中心') {
				let regionalManagerDictionary = tool.data.get('regionalManagerDictionary')
				if (
					regionalManagerDictionary &&
					regionalManagerDictionary[userInfo.id] &&
					regionalManagerDictionary[userInfo.id].length
				) {
					let ids = _.map(regionalManagerDictionary[userInfo.id], 'orgId')

					params.orgId = _.compact(ids)
					// 大区经理看分公司和自己
					params.orgId.push(userInfo.orgId)
					console.log('ids', ids, params.orgId)
				} else {
					params.orgId = [userInfo.orgId]
				}
			} else {
				params.orgId = [userInfo.orgId]
			}
		}
		const ret = await chanzhiApi.page(params)
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.preCompleDate = v.preCompleDate && moment(v.preCompleDate).format('YYYY-MM-DD')
				v.compleDate = v.compleDate && moment(v.compleDate).format('YYYY-MM-DD')

				let grosssOutput =
					Number(v.accCompletedOutput) +
					Number(v.firstCompletedOutput) +
					Number(v.secondCompletedOutput) +
					Number(v.thirdCompletedOutput) +
					Number(v.fourthCompletedOutput)
				v.grosssOutput = grosssOutput.toFixed(2)

				let yearOutput =
					Number(v.firstCompletedOutput) +
					Number(v.secondCompletedOutput) +
					Number(v.thirdCompletedOutput) +
					Number(v.fourthCompletedOutput)
				v.yearOutput = yearOutput.toFixed(2)
				// 形象进度
				let jinduNum = Number(v.contractAmount) > 0 ? v.grosssOutput / Number(v.contractAmount) : 0
				let jinduPercent = jinduNum ? jinduNum * 100 : ''
				v.jindu = jinduPercent ? jinduPercent.toFixed(0) + '%' : ''

				return v
			})
			queryParms.total = ret.data.total
		}
	}

	// 导出 excel
	const toExcel = async () => {
		// 拿所有数据，不能传 size 和 page
		let params = {
			searchKey: form.value.keyWord || undefined,
			year: form.value.year || undefined
		}
		const authNames = ['冷磊', '叶勇', '吴琦', '王宁平']
		if (!authNames.includes(userInfo.name) && userInfo.orgName !== '经营管理部') {
			if (userInfo.firstOrgName === '市场经营中心') {
				let regionalManagerDictionary = tool.data.get('regionalManagerDictionary')
				if (
					regionalManagerDictionary &&
					regionalManagerDictionary[userInfo.id] &&
					regionalManagerDictionary[userInfo.id].length
				) {
					let ids = _.map(regionalManagerDictionary[userInfo.id], 'orgId')

					params.orgId = _.compact(ids)
				} else {
					params.orgId = [userInfo.orgId]
				}
			} else {
				params.orgId = [userInfo.orgId]
			}
		}
		const pastYear = form.value.year - 1
		const ret = await chanzhiApi.page(params)
		if (ret.code === 200) {
			const chanzhiList = ret.data.records.map((v) => {
				v.year = v.year ? v.year : ''
				v.month = v.month ? v.month : ''
				v.yearOutput =
					Number(v.firstCompletedOutput) +
					Number(v.secondCompletedOutput) +
					Number(v.thirdCompletedOutput) +
					Number(v.fourthCompletedOutput)

				v.grosssOutput =
					Number(v.accCompletedOutput) +
					Number(v.firstCompletedOutput) +
					Number(v.secondCompletedOutput) +
					Number(v.thirdCompletedOutput) +
					Number(v.fourthCompletedOutput)

				// 形象进度
				let jinduNum = Number(v.contractAmount) > 0 ? v.grosssOutput / Number(v.contractAmount) : 0
				let jinduPercent = jinduNum ? jinduNum * 100 : ''
				v.jindu = jinduPercent ? jinduPercent.toFixed(0) + '%' : ''

				return v
			})
			const tHeader = [
				'合同编号',
				'项目名称',
				'合同甲方名称',
				'责任部门',
				'项目所在省份',
				'合同签订日期',
				'项目竣工日期（预计）',
				'项目竣工日期(实际)',
				'签订合同金额（万元',
				`截止${pastYear}年12月累计已完成产值（万元）`,
				'本年度累计已完成产值（万元）',
				'当前累计已完成产值（万元）',
				'项目形象进度',
				'第1季度产值（万元）',
				'第2季度产值（万元）',
				'第3季度产值（万元）',
				'第4季度产值（万元）',
				'填报月份',
				'填报月份'
			]

			const filterVal = [
				'contractNo',
				'projectName',
				'counterparty',
				'companyOrDepartment',
				'province',
				'sealDate',
				'preCompleDate',
				'compleDate',
				'contractAmount',
				'accCompletedOutput',
				'yearOutput',
				'grosssOutput',
				'jindu',
				'firstCompletedOutput',
				'secondCompletedOutput',
				'thirdCompletedOutput',
				'fourthCompletedOutput',
				'year',
				'month'
			]

			const dictMap = {}
			const data = chanzhiList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))

			export_json_to_excel({
				header: tHeader,
				data,
				filename: `建筑业产值报表-${moment().format('YYYYMMDD')}`
			})
		} else {
			Swall('error', ret.msg)
		}
	}

	// 删除
	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await chanzhiApi.delete([{ id }])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch((error) => {
				ElMessage.warning('已取消操作')
			})
	}
	function reset() {
		form.value = {
			year: moment().format('YYYY'),
			keyWord: ''
		}
		query()
	}

	// 查看
	const detail = ref({
		id: null,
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
		accCompletedOutput: 0,
		firstCompletedOutput: 0,
		secondCompletedOutput: 0,
		thirdCompletedOutput: 0,
		fourthCompletedOutput: 0,
		grosssOutput: 0,
		yearOutput: 0,
		year: '',
		month: ''
	})

	async function toEdit(id, type) {
		actionType.value = type
		drawer.value = true
		await getDetail(id)
	}
	async function getDetail(id) {
		const ret = await chanzhiApi.detail({ id })

		if (ret.code == 200) {
			detail.value = { ...ret.data }
			yearDetail.value = ret.data.year
			detail.value.year = String(ret.data.year)

			detail.value.sealDate = ret.data.sealDate && moment(ret.data.sealDate).format()
			detail.value.preCompleDate = ret.data.preCompleDate && moment(ret.data.preCompleDate).format()
			detail.value.compleDate = ret.data.compleDate && moment(ret.data.compleDate).format()

			let grosssOutput =
				Number(ret.data.accCompletedOutput) +
				Number(ret.data.firstCompletedOutput) +
				Number(ret.data.secondCompletedOutput) +
				Number(ret.data.thirdCompletedOutput) +
				Number(ret.data.fourthCompletedOutput)

			detail.value.grosssOutput = grosssOutput.toFixed(2)

			let yearOutput =
				Number(ret.data.firstCompletedOutput) +
				Number(ret.data.secondCompletedOutput) +
				Number(ret.data.thirdCompletedOutput) +
				Number(ret.data.fourthCompletedOutput)
			detail.value.yearOutput = yearOutput.toFixed(2)
		}
	}

	// 产值输入
	function outputChange() {
		let grosssOutput =
			Number(detail.value.accCompletedOutput) +
			Number(detail.value.firstCompletedOutput) +
			Number(detail.value.secondCompletedOutput) +
			Number(detail.value.thirdCompletedOutput) +
			Number(detail.value.fourthCompletedOutput)
		detail.value.grosssOutput = grosssOutput.toFixed(2)

		let yearOutput =
			Number(detail.value.firstCompletedOutput) +
			Number(detail.value.secondCompletedOutput) +
			Number(detail.value.thirdCompletedOutput) +
			Number(detail.value.fourthCompletedOutput)
		detail.value.yearOutput = yearOutput.toFixed(2)
	}

	function query() {
		queryParms.page = 1
		getTableList()
	}
	function sizeChange(e) {
		queryParms.page = 1
		queryParms.size = e
		getTableList()
	}
	function pageChange(e) {
		queryParms.page = e
		getTableList()
	}

	// 抽屉部分

	const drawer = ref(false)

	const actionType = ref()
	// 建筑业产值填报
	const refChanzhiAdd = ref()
	function add() {
		console.log('aa', form.value.year)
		refChanzhiAdd.value.pastYear = form.value.year - 1
		refChanzhiAdd.value.drawerAdd = true
	}
	function itemSave() {
		query()
	}

	// 编辑
	const save = async () => {
		const ret = actionType.value == 'edit' ? await chanzhiApi.edit(detail.value) : await chanzhiApi.add(detail.value)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			drawer.value = false
			query()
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
	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.red-dot {
		color: red;
		padding-right: 2px;
	}
</style>
