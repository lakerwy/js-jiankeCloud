<template>
	<div>
		<el-form :model="form" inline size="" label-width="auto">
			<div class="formArea">
				<el-row :gutter="80">
					<el-col :span="5">
						<el-form-item label="工程类别">
							<el-select
								style="width: 100%"
								value-key=""
								placeholder=""
								clearable
								filterable
								v-model="form.MainSecondLevel"
							>
								<el-option
									v-for="(item, index) in projectOptions"
									:key="index"
									:label="item.label"
									:value="item.label"
								></el-option>
							</el-select>
						</el-form-item>
						<el-form-item label="建筑面积">
							<el-input v-model="form.CoveredArea" placeholder="㎡"></el-input>
						</el-form-item>
						<el-form-item label="最大管径">
							<el-input v-model="form.pdMax" placeholder="mm"></el-input>
						</el-form-item>
						<el-form-item label="桥梁单跨跨度">
							<el-input v-model="form.BridgeSpan" placeholder="m"></el-input>
						</el-form-item>
						<el-form-item label="隧道断面尺寸(宽)">
							<el-input v-model="form.TunnelSSize" placeholder="m"></el-input>
						</el-form-item>
						<el-form-item label="隧道断面尺寸(高)">
							<el-input v-model="form.tunnelSSizeJ" placeholder="m"></el-input>
						</el-form-item>
					</el-col>
					<el-col :span="5">
						<el-form-item label="项目负责人">
							<el-input v-model="form.MainProjectLeader" placeholder=""></el-input>
						</el-form-item>
						<el-form-item label="建筑层数">
							<el-input v-model="form.BuildStorey" placeholder="层"></el-input>
						</el-form-item>
						<el-form-item label="景观面积">
							<el-input v-model="form.LandscapeArea" placeholder="㎡"></el-input>
						</el-form-item>

						<el-form-item label="桥梁总长度">
							<el-input v-model="form.BridgeTLength" placeholder="m"></el-input>
						</el-form-item>
						<el-form-item label="电力容量">
							<el-input v-model="form.Power" placeholder="MW"></el-input>
						</el-form-item>
						<el-form-item label="压力等级">
							<el-select
								style="width: 100%"
								value-key=""
								placeholder=""
								clearable
								filterable
								v-model="form.PressurRate"
							>
								<el-option
									v-for="(item, index) in powerOptions"
									:key="index"
									:label="item.label"
									:value="item.label"
								></el-option>
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :span="5">
						<el-form-item label="合同金额">
							<el-input v-model="form.MainContractAmount" placeholder="元"></el-input>
						</el-form-item>
						<el-form-item label="钢结构单跨跨度">
							<el-input v-model="form.SteelSpan" placeholder="m"></el-input>
						</el-form-item>
						<el-form-item label="垃圾处理规模">
							<el-input v-model="form.GarbageDScale" placeholder="吨/日"></el-input>
						</el-form-item>

						<el-form-item label="道路/公路等级">
							<el-input v-model="form.RoadLevels" placeholder=""></el-input>
						</el-form-item>
						<el-form-item label="供热面积">
							<el-input v-model="form.HeatsupplyArea" placeholder="万平方米"></el-input>
						</el-form-item>
					</el-col>
					<el-col :span="5">
						<el-form-item label="投资规模">
							<el-input v-model="form.MainInvestScale" placeholder="万元"></el-input>
						</el-form-item>
						<el-form-item label="水处理规模">
							<el-input v-model="form.WaterScale" placeholder="万立方米/日"></el-input>
						</el-form-item>
						<el-form-item label="管廊分类及等级">
							<el-input v-model="form.PipeType" placeholder=""></el-input>
						</el-form-item>

						<el-form-item label="道路总长度">
							<el-input v-model="form.RoadTLength" placeholder="m"></el-input>
						</el-form-item>
						<el-form-item label="热源规模">
							<el-input v-model="form.HeatsorceSize" placeholder="吨/时"></el-input>
						</el-form-item>
					</el-col>
					<el-col :span="5">
						<el-form-item label="项目规模描述">
							<el-input v-model="form.MainDescription" placeholder="万元"></el-input>
						</el-form-item>

						<el-form-item label="水处理规模(远期)">
							<el-input v-model="form.WaterFar" placeholder="万立方米/日"></el-input>
						</el-form-item>

						<el-form-item label="管廊断面尺寸(宽)">
							<el-input v-model="form.PipeSize" placeholder="m"></el-input>
						</el-form-item>
						<el-form-item label="管廊断面尺寸(高)">
							<el-input v-model="form.pipeSizeH" placeholder="m"></el-input>
						</el-form-item>

						<el-form-item label="道路红线宽度">
							<el-input v-model="form.RoadRedWidth" placeholder="m"></el-input>
						</el-form-item>
					</el-col>
				</el-row>
			</div>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<el-table
			:data="tableList"
			border
			table-layout="auto"
			class="tableAuto"
			@row-dblclick="(row) => toEdit(row, 'see')"
		>
			<el-table-column label="合同编号" prop="mainContractNo"> </el-table-column>
			<el-table-column label="合同名称" prop="mainProjectName" show-overflow-tooltip width="250"> </el-table-column>
			<el-table-column label="工程类别" prop="mainSecondLevel"> </el-table-column>
			<el-table-column label="投资规模" prop="mainInvestScale"> </el-table-column>
			<el-table-column label="合同金额" prop="mainContractAmount"> </el-table-column>
			<el-table-column label="项目规模描述" prop="mainDescription" show-overflow-tooltip width="300"> </el-table-column>
			<el-table-column label="项目负责人" prop="mainProjectLeader"> </el-table-column>
			<el-table-column label="操作" width="180">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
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

					<el-button type="primary" class="el-icon-printer" v-print="'#parametersArea'"> 打印</el-button>
				</div>
				<div id="parametersArea" style="width: 999px" class="printArea">
					<div flex="main:justify">
						<h2>合同建设参数表</h2>
						<div>
							<p style="margin-top: 25px">SN： {{ parametersInfo.sn || '--' }}</p>
						</div>
					</div>
					<div class="pra-line"></div>
					<h4>合同基本信息 Basic Information</h4>
					<el-form
						ref="vForm"
						label-position="top"
						label-width="80px"
						size="large"
						:model="parametersInfo"
						:disabled="actionType == 'see'"
					>
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同名称</div>
										</td>
										<td colspan="4">
											<el-input disabled clearable v-model="parametersInfo.mainProjectName"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同编号</div>
										</td>
										<td colspan="2">
											<el-input disabled clearable v-model="parametersInfo.mainContractNo"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">工程类别</div>
										</td>
										<td>
											<el-input disabled clearable v-model="parametersInfo.mainSecondLevel"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同金额(元)</div>
										</td>
										<td>
											<el-input disabled clearable v-model="parametersInfo.mainContractAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">投资规模(万元)</div>
										</td>
										<td>
											<el-input disabled clearable v-model="parametersInfo.mainInvestScale"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">项目负责人</div>
										</td>
										<td>
											<el-input disabled clearable v-model="parametersInfo.mainProjectLeader"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">项目规模描述</div>
										</td>
										<td colspan="7">
											<el-input
												disabled
												type="textarea"
												clearable
												rows="5"
												resize="none"
												v-model="parametersInfo.mainDescription"
											></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
						<h4>建设规模 Scale Of Construction</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">建筑面积(㎡)</div>
										</td>
										<td>
											<el-input clearable v-model="parametersInfo.coveredArea"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">建筑层数</div>
										</td>
										<td>
											<el-input clearable v-model="parametersInfo.buildStorey"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">钢结构单跨跨度(m)</div>
										</td>
										<td>
											<el-input clearable v-model="parametersInfo.steelSpan"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">最大管径(mm)</div>
										</td>
										<td>
											<el-input clearable v-model="parametersInfo.pdMax"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">景观面积(㎡)</div>
										</td>
										<td>
											<el-input clearable v-model="parametersInfo.landscapeArea"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">垃圾处理规模(吨/日)</div>
										</td>
										<td>
											<el-input clearable v-model="parametersInfo.garbageDScale"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">管廊分类及等级</div>
										</td>
										<td colspan="3">
											<el-input clearable v-model="parametersInfo.pipeType"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">桥梁单跨跨度(m)</div>
										</td>
										<td colspan="1">
											<el-input clearable v-model="parametersInfo.bridgeSpan"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">桥梁总长度(m)</div>
										</td>
										<td colspan="1">
											<el-input clearable v-model="parametersInfo.bridgeTLength"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">管廊断面尺寸(宽)</div>
										</td>
										<td colspan="1">
											<el-input type="text" clearable v-model="parametersInfo.pipeSize"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">管廊断面尺寸(高)</div>
										</td>
										<td colspan="1">
											<el-input type="text" clearable v-model="parametersInfo.pipeSizeH"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">道路/公路等级</div>
										</td>
										<td>
											<el-input clearable v-model="parametersInfo.roadLevels"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">道路总长度(m)</div>
										</td>
										<td>
											<el-input clearable v-model="parametersInfo.roadTLength"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">道路红线宽度(m)</div>
										</td>
										<td colspan="3">
											<el-input clearable v-model="parametersInfo.roadRedWidth"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">电力容量(MW)</div>
										</td>
										<td>
											<el-input clearable v-model="parametersInfo.power"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">供热面积(万平方米)</div>
										</td>
										<td>
											<el-input clearable v-model="parametersInfo.heatsupplyArea"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">热源规模(吨/时)</div>
										</td>
										<td>
											<el-input clearable v-model="parametersInfo.heatsorceSize"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">压力等级</div>
										</td>
										<td>
											<el-select value-key="" placeholder="" clearable filterable v-model="parametersInfo.pressurRate">
												<el-option
													v-for="(item, index) in powerOptions"
													:key="index"
													:label="item.label"
													:value="item.label"
												></el-option>
											</el-select>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">水处理规模(万吨/日)</div>
										</td>
										<td colspan="1">
											<el-input clearable v-model="parametersInfo.waterScale"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">远期水规模(万吨/日)</div>
										</td>
										<td colspan="1">
											<el-input clearable v-model="parametersInfo.waterFar"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">隧道断面尺寸(宽)</div>
										</td>
										<td colspan="1">
											<el-input type="text" clearable v-model="parametersInfo.tunnelSSize"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">隧道断面尺寸(高)</div>
										</td>
										<td colspan="1">
											<el-input type="text" clearable v-model="parametersInfo.tunnelSSizeJ"></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>

						<h4>收费标准及付费方式</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<jk-form-td label="合同类型">
											<el-input
												type="text"
												clearable
												v-model="parametersInfo.contractType"
												placeholder="自动带出"
												disabled
											></el-input
										></jk-form-td>
										<jk-form-td label="税率">
											<el-input clearable v-model.number="parametersInfo.taxRate" placeholder="请填写"
												><template #append> % </template></el-input
											></jk-form-td
										>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">收费标准及付费方式<br />合同原文</div>
										</td>
										<td colspan="5">
											<el-input
												type="textarea"
												clearable
												v-model="parametersInfo.recPayText"
												:autosize="{ minRows: 5, maxRows: 8 }"
											></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>

						<h4>收款计划</h4>
						<JkDynamicTable v-model="parametersInfo.recPlanList" :idFlag="false">
							<el-table-column label="款项性质" width="140" labelClassName="labelRequired">
								<template #default="scope">
									<el-select v-model="scope.row.feeType" placeholder="请选择">
										<el-option
											v-for="item in feeTypeOptions"
											:key="item.value"
											:label="item.label"
											:value="item.value"
										></el-option>
									</el-select>
								</template>
							</el-table-column>
							<el-table-column label="收款节点" width="140" labelClassName="labelRequired">
								<template #default="scope">
									<el-input placeholder="请填写" v-model="scope.row.recNode" size="small"></el-input>
								</template>
							</el-table-column>
							<el-table-column label="计划收款日期" width="120">
								<template #default="scope">
									<el-date-picker
										class="time-picker"
										type="date"
										v-model="scope.row.plannedRecDate"
										placeholder="选择日期"
										format="YYYY-MM-DD"
										style="width: 100%"
										size="small"
										value-format="YYYY-MM-DD"
									></el-date-picker>
								</template>
							</el-table-column>
							<el-table-column label="缓冲期(天)" width="100" labelClassName="labelRequired">
								<template #default="scope">
									<el-input placeholder="" v-model="scope.row.gracePeriod"></el-input>
								</template>
							</el-table-column>
							<el-table-column label="收款比例 %（按总价计算 )" width="100">
								<template #default="scope">
									<el-input-number
										placeholder="请填写"
										v-model="scope.row.recRatio"
										:max="100"
										size="small"
									></el-input-number>
								</template>
							</el-table-column>
							<el-table-column label="计划收款金额（元）" width="160">
								<template #default="scope">
									<el-input-number
										placeholder="请填写"
										v-model="scope.row.plannedRecAmount"
										size="small"
									></el-input-number>
								</template>
							</el-table-column>
							<el-table-column label="备注" width="200">
								<template #default="scope">
									<el-input
										type="textarea"
										placeholder=""
										v-model="scope.row.memo"
										:autosize="{ minRows: 2 }"
										size="small"
									></el-input>
								</template>
							</el-table-column>
						</JkDynamicTable>
					</el-form>
				</div>
			</div>
		</el-drawer>
	</div>
</template>

<script setup>
	import { onMounted } from 'vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import parametersApi from '@/api/crm/parametersApi'
	import { powerOptions, projectOptions } from '@/utils/argConstants'
	import { feeTypeOptions } from './constant'

	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		coveredArea: null,
		buildStorey: null,
		steelSpan: null,
		waterScale: null,
		waterFar: null,
		pdMax: null,
		landscapeArea: null,
		garbageDScale: null,
		pipeSize: null,
		bridgeSpan: null,
		bridgeTLength: null,
		roadTLength: null,
		roadLevels: null,
		pipeType: null,
		tunnelSSize: null,
		power: null,
		heatsupplyArea: null,
		heatsorceSize: null,
		pressurRate: null,
		mainSecondLevel: null,
		mainProjectLeader: null,
		mainContractAmount: null,
		mainInvestScale: null,
		mainDescription: null,
		roadRedWidth: null
	})

	const actionType = ref()
	const tableList = ref()
	async function getTableList() {
		let SearchEntity = { ...form.value }
		const ret = await parametersApi.listPage({
			...SearchEntity,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await parametersApi.delete([{ id }])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch(() => {})
	}
	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		query()
	}

	async function toEdit(row, type) {
		actionType.value = type
		resetParameters()
		parametersInfo.value.id = row.id
		await getParametersById(row.id)
		drawer.value = true
	}
	function resetParameters() {
		Object.keys(parametersInfo.value).forEach((key) => {
			parametersInfo.value[key] = null
		})
	}
	async function getParametersById(id) {
		const ret = await parametersApi.detailById({ id })
		if (ret.code == 200) {
			parametersInfo.value = ret.data
		}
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

	const parametersInfo = ref({
		sn: null,
		id: null,
		projectId: null,
		mainContractNo: null,
		mainProjectName: null,
		mainSecondLevel: null,
		mainContractAmount: null,
		mainInvestScale: null,
		mainProjectLeader: null,
		mainDescription: null,
		coveredArea: 0,
		buildStorey: 0,
		steelSpan: null,
		pdMax: null,
		landscapeArea: null,
		garbageDScale: null,
		pipeType: null,
		pipeSize: null,
		bridgeSpan: null,
		bridgeTLength: null,
		roadLevels: null,
		roadTLength: null,
		roadRedWidth: null,
		tunnelSSize: null,
		power: null,
		heatsupplyArea: null,
		heatsorceSize: null,
		pressurRate: null,
		waterScale: null,
		waterFar: null
	})
	const drawer = ref(false)
	// 设置文件

	function add() {
		resetInfo()
		actionType.value = ''
		drawer.value = true
	}
	async function save() {
		parametersInfo.value.sn = 'PRT'
		const rules = [
			{ prop: 'feeType', label: '款项性质' },
			{ prop: 'recNode', label: '收款节点' },
			{ prop: 'gracePeriod', label: '缓冲期' }
		]
		if (parametersInfo.value?.recPlanList?.length) {
			for (let item of parametersInfo.value.recPlanList) {
				tool.checkRequired(rules, item)
			}

			parametersInfo.value.recPlanList = parametersInfo.value.recPlanList.map((item) => {
				item.parametersId = parametersInfo.value.id
				item.hetongId = parametersInfo.value.projectId
				return item
			})
		}

		const ret = await parametersApi.edit(parametersInfo.value)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			drawer.value = false
			query()
		}
	}
	function resetInfo() {
		Object.keys(parametersInfo.value).forEach((key) => {
			parametersInfo.value[key] = null
		})
	}
	onMounted(() => {
		query()
	})
	defineExpose({
		query
	})
</script>

<style lang="scss" scoped>
	:deep(.tableAuto.el-table .cell) {
		white-space: nowrap !important;
	}
	@import '@/style/printClass.scss';
	.el-col {
		margin-right: -50px;
	}
	.formArea {
		display: flex;
		padding-top: 20px;
		height: 310px;
		background-color: #eeeeee;
	}

	:deep().el-input-number span {
		display: none;
	}
</style>
