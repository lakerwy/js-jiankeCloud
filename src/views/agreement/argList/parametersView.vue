<template>
	<div class="parameters-view">
		<!-- 合同建设参数表 -->
		<el-drawer v-model="parametersDrawer" :with-header="false" :size="1100" destroy-on-close>
			<div style="padding: 10px 0 0 30px">
				<div style="margin-bottom: 10px">
					<el-button type="primary" class="el-icon-circle-check" @click="savePar" v-if="actionParType !== 'see'">
						保存
					</el-button>
					<el-button
						type="warning"
						@click="actionParType = 'see'"
						v-if="actionParType !== 'see' && actionParType !== ''"
					>
						取消
					</el-button>
					<el-button
						type="primary"
						class="el-icon-circle-check"
						@click="actionParType = 'edit'"
						v-show="actionParType == 'see'"
					>
						编辑
					</el-button>

					<el-button type="primary" class="el-icon-printer" v-print="'#parametersArea'"> 打印 </el-button>
					<!-- <el-button
            style="margin-top: 17px"
            type="primary"
            @click="resetSubInfo"
            v-show="actionType !== 'see'"
          >
            重置</el-button
          > -->
				</div>
				<div id="parametersArea" class="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>合同建设参数表</h2>
						<div>
							<p style="margin-top: 25px">分包合同编号： {{ parametersInfo.contractNo || '--' }}</p>
						</div>
					</div>
					<div class="arg-line"></div>
					<h4>合同基本信息 Basic Information</h4>
					<el-form ref="vForm" label-position="top" label-width="80px" size="large" :disabled="actionParType == 'see'">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同名称</div>
										</td>
										<td colspan="4">
											<el-input disabled type="text" clearable v-model="parametersInfo.projectName"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同编号</div>
										</td>
										<td colspan="2">
											<el-input disabled type="text" clearable v-model="parametersInfo.contractNo"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">工程类别</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="parametersInfo.secondLevel"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同金额(元)</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="parametersInfo.contractAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">投资规模(万元)</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="parametersInfo.investScale"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">项目负责人</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="parametersInfo.projectLeader"></el-input>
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
												v-model="parametersInfo.description"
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
											<el-input type="text" clearable v-model="parametersInfo.coveredArea"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">建筑层数</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="parametersInfo.buildStorey"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">钢结构单跨跨度(m)</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="parametersInfo.steelSpan"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">最大管径(mm)</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="parametersInfo.pdMax"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">景观面积(㎡)</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="parametersInfo.landscapeArea"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">垃圾处理规模(吨/日)</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="parametersInfo.garbageDScale"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">管廊分类及等级</div>
										</td>
										<td colspan="3">
											<el-input type="text" clearable v-model="parametersInfo.pipeType"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">桥梁单跨跨度(m)</div>
										</td>
										<td colspan="1">
											<el-input type="text" clearable v-model="parametersInfo.bridgeSpan"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">桥梁总长度(m)</div>
										</td>
										<td colspan="1">
											<el-input type="text" clearable v-model="parametersInfo.bridgeTLength"></el-input>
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
											<el-input type="text" clearable v-model="parametersInfo.roadLevels"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">道路总长度(m)</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="parametersInfo.roadTLength"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">道路红线宽度(m)</div>
										</td>
										<td colspan="3">
											<el-input type="text" clearable v-model="parametersInfo.roadRedWidth"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">电力容量(MW)</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="parametersInfo.power"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">供热面积(万平方米)</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="parametersInfo.heatsupplyArea"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">热源规模(吨/时)</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="parametersInfo.heatsorceSize"></el-input>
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
										<!-- <td class="table-cell">
											<div class="static-content-item">水处理规模(万吨/日)</div>
										</td>
										<td colspan="1">
											<el-input type="text" clearable v-model="parametersInfo.waterScale"></el-input>
										</td>
						
										<td class="table-cell">
											<div class="static-content-item">远期水规模(万吨/日)</div>
										</td>
										<td colspan="1">
											<el-input type="text" clearable v-model="parametersInfo.waterFar"></el-input>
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
										</td> -->

										<jk-form-td label="水处理规模(万吨/日)" colspan="1">
											<el-input type="text" clearable v-model="parametersInfo.waterScale"></el-input
										></jk-form-td>
										<jk-form-td label="远期水规模(万吨/日)" colspan="1">
											<el-input type="text" clearable v-model="parametersInfo.waterFar"></el-input
										></jk-form-td>
										<jk-form-td label="隧道断面尺寸(宽)" colspan="1">
											<el-input type="text" clearable v-model="parametersInfo.tunnelSSize"></el-input
										></jk-form-td>
										<jk-form-td label="隧道断面尺寸(高)" colspan="1">
											<el-input type="text" clearable v-model="parametersInfo.tunnelSSizeJ"></el-input
										></jk-form-td>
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
							<el-table-column label="收款比例 %（按总价计算)" width="100">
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
	import parametersApi from '@/api/crm/parametersApi'
	import { powerOptions } from '@/utils/argConstants'
	import { feeTypeOptions } from './constant'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	const actionParType = ref()
	const parametersDrawer = ref(false)
	// 参数录入部分
	const parametersInfo = ref({
		sn: null,
		projectId: null,
		coveredArea: null,
		buildStorey: null,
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
	async function addPar(row) {
		actionParType.value = 'see'
		resetParameters()
		const { projectName, contractNo, secondLevel, contractAmount, investScale, projectLeader, description } = { ...row }
		parametersInfo.value = {
			...parametersInfo.value,
			...{
				projectName,
				contractNo,
				secondLevel,
				contractAmount,
				investScale,
				projectLeader,
				description
			}
		}
		parametersInfo.value.projectId = row.id
		await getParametersByHetongId(row.id)
		parametersDrawer.value = true
	}

	function resetParameters() {
		Object.keys(parametersInfo.value).forEach((key) => {
			parametersInfo.value[key] = null
		})
	}

	async function getParametersByHetongId(id) {
		const ret = await parametersApi.detailByHetongId({ hetongId: id })
		if (ret.code == 200) {
			parametersInfo.value = { ...parametersInfo.value, ...ret.data }

			console.log('	parametersInfo.value', parametersInfo.value)
		}
	}

	const emit = defineEmits(['toSuccess'])
	const savePar = async () => {
		parametersInfo.value.sn = 'PRT'
		if (!parametersInfo.value.id) {
			parametersInfo.value.id = undefined
		}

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
		const ret = parametersInfo.value.id
			? await parametersApi.edit(parametersInfo.value)
			: await parametersApi.add(parametersInfo.value)

		if (ret.code == 200) {
			Swall('success', '保存成功')
			emit('toSuccess')
			parametersDrawer.value = false
		}
	}

	defineExpose({
		addPar
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	@import '@/style/printClass.scss';

	#printArea {
		padding-bottom: 20px;
	}

	.time-picker {
		:deep(.el-input--default > .el-input__inner) {
			height: 36px !important;
			line-height: 36px !important;
		}
		:deep(.el-input--default .el-input__icon) {
			line-height: 22px;
			margin-top: 2px;
		}
	}

	:deep().el-input-number span {
		display: none;
	}
</style>
