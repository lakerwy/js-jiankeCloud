<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<!-- <el-button type="primary" plain @click="toExcel">导出Excel</el-button> -->
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			@row-dblclick="(row) => toEdit(row.id, 'see')"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column label="伙伴名称" prop="name"></el-table-column>
			<el-table-column label="伙伴类型" prop="partnerType"></el-table-column>
			<el-table-column label="所属大区" prop="region"></el-table-column>
			<el-table-column label="伙伴状态" prop="partnerStatus"></el-table-column>
			<el-table-column label="阶段" prop="stages"></el-table-column>
			<el-table-column label="大区经理" prop="regionalManager"></el-table-column>
			<el-table-column label="协同客服" prop="cservice"></el-table-column>
			<el-table-column label="主要联系人" prop="contact"></el-table-column>
			<el-table-column label="职务" prop="post"></el-table-column>
			<el-table-column label="伙伴性质" prop="partnerNature"></el-table-column>
			<el-table-column label="伙伴分级" prop="partnerLevel"></el-table-column>
			<el-table-column label="重要程度" prop="vitalLevel"></el-table-column>
			<el-table-column label="操作" width="180">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row.id, 'see')" class="op_button_css">
						查看
					</el-button>
					<el-button size="small" type="primary" @click="del(scope.row.id)" class="op_button_css"> 删除 </el-button>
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
		<el-drawer v-model="drawer" :with-header="false" :size="1700" destroy-on-close>
			<div flex="main:justify">
				<!-- 左侧 -->
				<div style="margin-top: 20px; padding: 0px 0 0 45px; padding-right: 2%; border-right: 2px dashed whitesmoke">
					<div>
						<el-button type="primary" class="el-icon-circle-check" @click="save" v-if="actionType !== 'see'">
							保存
						</el-button>
						<el-button type="warning" @click="actionType = 'see'" v-if="actionType !== 'see' && actionType !== ''">
							取消
						</el-button>
						<el-button
							type="primary"
							class="el-icon-circle-check"
							@click="actionType = 'edit'"
							v-show="actionType == 'see'"
						>
							编辑
						</el-button>
						<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印 </el-button>
					</div>
					<div id="printArea" style="width: 999px">
						<div flex="main:justify">
							<h2>伙伴详情</h2>
							<div>
								<p style="margin-top: 25px">伙伴编号： {{ parInfo.sn || '--' }}</p>
							</div>
						</div>
						<div class="pra-line"></div>
						<h4>基本信息 Basic Information</h4>
						<el-form
							ref="vForm"
							label-position="top"
							label-width="80px"
							size="large"
							:disabled="actionType == 'see'"
							:model="parInfo"
						>
							<div class="table-container">
								<table class="table-layout">
									<tbody>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">伙伴名称</div>
											</td>
											<td colspan="5">
												<el-input placeholder="" v-model="parInfo.name"></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">伙伴类型</div>
											</td>
											<td>
												<!-- <el-input type="text" clearable v-model="parInfo.partnerType"></el-input> -->
												<el-select value-key="" placeholder="" clearable filterable v-model="parInfo.partnerType">
													<el-option
														v-for="(item, index) in partnerTypeOptions"
														:key="index"
														:label="item.label"
														:value="item.label"
													></el-option>
												</el-select>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">实体</div>
											</td>
											<td colspan="5">
												<el-input type="text" clearable v-model="parInfo.entity"></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">所属大区</div>
											</td>
											<td>
												<!-- <el-input type="text" clearable v-model="parInfo.region"></el-input> -->

												<el-select value-key="" placeholder="" clearable filterable v-model="parInfo.region">
													<el-option
														v-for="(item, index) in regionOptions"
														:key="index"
														:label="item.label"
														:value="item.label"
													></el-option>
												</el-select>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">地址</div>
											</td>
											<td colspan="5">
												<el-input type="text" clearable v-model="parInfo.address"></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">电话</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="parInfo.telNumber"></el-input>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">伙伴状态</div>
											</td>
											<td>
												<el-select
													value-key=""
													placeholder=""
													clearable
													filterable
													v-model="parInfo.partnerStatus"
													style="width: 100%"
												>
													<el-option
														v-for="(item, index) in parStatusOptions"
														:key="index"
														:label="item.label"
														:value="item.label"
													></el-option>
												</el-select>
											</td>
											<td class="table-cell">
												<div class="static-content-item">阶段</div>
											</td>
											<td>
												<el-select value-key="" placeholder="" clearable filterable v-model="parInfo.stages">
													<el-option
														v-for="(item, index) in stagesOptions"
														:key="index"
														:label="item.label"
														:value="item.label"
													></el-option>
												</el-select>
											</td>
											<td class="table-cell">
												<div class="static-content-item">大区经理</div>
											</td>
											<td>
												<el-select
													value-key=""
													placeholder=""
													clearable
													filterable
													v-model="parInfo.regionalManager"
													style="width: 100%"
												>
													<el-option
														v-for="(item, index) in regionalManagerOptions"
														:key="index"
														:label="item.label"
														:value="item.value"
													></el-option>
												</el-select>
											</td>
											<td class="table-cell">
												<div class="static-content-item">协同客服</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="parInfo.cservice"></el-input>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">主要联系人</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="parInfo.contact"></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">手机号码</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="parInfo.phoneNumber"></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">职务</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="parInfo.post"></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">电子邮箱</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="parInfo.email"></el-input>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">伙伴性质</div>
											</td>
											<td>
												<el-select value-key="" placeholder="" clearable filterable v-model="parInfo.partnerNature">
													<el-option
														v-for="(item, index) in partnerNatureOptions"
														:key="index"
														:label="item.label"
														:value="item.label"
													></el-option>
												</el-select>
											</td>
											<td class="table-cell">
												<div class="static-content-item">伙伴分级</div>
											</td>
											<td>
												<el-select value-key="" placeholder="" clearable filterable v-model="parInfo.partnerLevel">
													<el-option
														v-for="(item, index) in degreeOptions"
														:key="index"
														:label="item.label"
														:value="item.label"
													></el-option>
												</el-select>
											</td>
											<td class="table-cell">
												<div class="static-content-item">重要程度</div>
											</td>
											<td>
												<el-select value-key="" placeholder="" clearable filterable v-model="parInfo.vitalLevel">
													<el-option
														v-for="(item, index) in importanceOptions"
														:key="index"
														:label="item.label"
														:value="item.value"
													></el-option>
												</el-select>
											</td>
											<td class="table-cell">
												<div class="static-content-item">当前管理费率</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="parInfo.currentRates"></el-input>
											</td>
										</tr>
									</tbody>
								</table>
							</div>
							<!-- <h4>收款信息 Payment Information</h4> -->
							<!-- <div flex="main:justify">
								<h4>收款信息 Payment Information</h4>
								<p>
									<el-button type="primary" size="default" @click="addPayment"> 添加 </el-button>
								</p>
							</div>
							<div class="table-container">
								<table
									class="table-layout"
									v-for="(item, index) in parInfo.partnerPayments"
									:key="index"
									style="position: relative; margin-bottom: 5px"
								>
									<tbody>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">收款类型</div>
											</td>
											<td colspan="3">
												<el-select v-model="item.type" placeholder="">
													<el-option value="项目款拨付"></el-option>
													<el-option value="往来款"></el-option>
												</el-select>
											</td>
											<td class="table-cell">
												<div class="static-content-item">开户银行</div>
											</td>
											<td colspan="3">
												<el-input type="text" clearable v-model="item.bankName"></el-input>
											</td>

											<div class="delIcon" :class="actionType == 'see' ? 'disabled' : ''">
												<delete-outlined @click="delPayment(index)" />
											</div>
										</tr>

										<tr>
											<td class="table-cell">
												<div class="static-content-item">账号</div>
											</td>
											<td colspan="3">
												<el-input type="text" clearable v-model="item.bankNumber"></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">收款单位</div>
											</td>
											<td colspan="3">
												<el-input clearable v-model="item.receivingUnits"></el-input>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">备注</div>
											</td>
											<td colspan="7">
												<el-input type="textarea" rows="3" clearable v-model="item.note"></el-input>
											</td>
										</tr>
									</tbody>
								</table>
							</div>

							<div flex="main:justify">
								<h4>管理费缴纳情况 Management Fee Payment</h4>
								<p>
									<el-button type="primary" size="default" @click="addFee"> 添加 </el-button>
								</p>
							</div>
							<div class="table-container">
								<table class="table-layout">
									<tbody>
										<div
											v-for="(item, index) in parInfo.partnerFees"
											:key="index"
											style="position: relative; margin-bottom: 5px"
										>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">考核分期区间</div>
												</td>
												<td colspan="2">
													<el-date-picker
														v-model="item.timeRange"
														@change=";(item.startTime = item.timeRange[0]), (item.endTime = item.timeRange[0])"
														type="daterange"
														range-separator="至"
														start-placeholder="开始时间"
														end-placeholder="结束时间"
														format="YYYY-MM-DD "
													></el-date-picker>
												</td>
												<td class="table-cell">
													<div class="static-content-item">管理费率</div>
												</td>
												<td>
													<el-input type="text" clearable v-model="item.reeRate"></el-input>
												</td>
												<td class="table-cell">
													<div class="static-content-item">保底管理费</div>
												</td>
												<td>
													<el-input type="text" clearable v-model="item.lineManageFee"></el-input>
												</td>
												<div class="delIcon" :class="actionType == 'see' ? 'disabled' : ''">
													<delete-outlined @click="delFee(index)" />
												</div>
											</tr>

											<tr>
												<td class="table-cell">
													<div class="static-content-item">已缴纳管理费</div>
												</td>
												<td>
													<el-input type="text" clearable v-model="item.paidManageFee"></el-input>
												</td>
												<td class="table-cell">
													<div class="static-content-item">备注</div>
												</td>
												<td colspan="5">
													<el-input clearable v-model="item.memo"></el-input>
												</td>
											</tr>
										</div>
									</tbody>
								</table>
							</div> -->
						</el-form>
					</div>
				</div>
				<!-- 右侧 -->
				<div class="infoRight">
					<!-- 维护记录 -->
					<div class="rowTitle">
						<span style="margin-right: 12px">维护记录</span>
						<span v-if="actionType != ''" @click="clickRecord" style="cursor: pointer"><plus-circle-outlined /></span>
					</div>

					<!-- 添加维护记录 -->
					<div class="recordAdd" v-if="preserveInfo.recordAddStatus">
						<el-form ref="formRecord" :model="record">
							<div class="rowItem">
								<el-form-item ref="recoredVisitor" prop="item" label="时间" class="itemOne">
									<el-date-picker
										v-model="record.optTime"
										type="date"
										style="width: 86%"
										placeholder="选择日期"
									></el-date-picker>
								</el-form-item>
							</div>
							<div class="rowItem">
								<el-form-item ref="recoredVisitor" prop="item" label="事项" class="itemOne">
									<el-input v-model="record.item" placeholder="请输入内容"></el-input>
								</el-form-item>
								<el-form-item prop="opt" label="操作人">
									<el-input v-model="record.opt" clearable />
								</el-form-item>
							</div>
							<el-form-item prop="content" label="内容">
								<el-input type="textarea" v-model="record.content" clearable />
							</el-form-item>
							<div>
								<el-button @click="cancelVisitRecord">取消</el-button>
								<el-button type="primary" class="btnSave" @click="addPreserveInfo()"> 保存 </el-button>
							</div>
						</el-form>
					</div>

					<!-- 维护记录列表 -->
					<div class="recordList">
						<div class="itemRecord">
							<div v-for="record in preserveList" :key="record.id" class="record">
								<div class="rowItem">
									<div class="itemOne">
										<div class="eleTitle">维护日期</div>
										<div class="eleContent">
											<el-date-picker
												size="small"
												v-if="record.id == preserveInfo.recordRowid"
												v-model="record.optTime"
												type="date"
											></el-date-picker>
											<div v-else style="margin-top: 6px">
												{{ record.optTime && $moment(record.optTime).format('YYYY-MM-DD') }}
											</div>
										</div>
									</div>
									<!-- 修改、删除维护记录 -->
									<div class="itemOne itemSub" style="margin-left: 22px">
										<div v-if="record.id == preserveInfo.recordRowid">
											<el-button @click="clickRecordCancel">取消</el-button>
											<el-button type="primary" @click="addPreserveInfo(record.id)"> 保存 </el-button>
										</div>
										<div v-else>
											<span class="iconAction" @click="clickRecordEdit(record)"><form-outlined /> </span>
											<span class="iconAction" @click="clickDel(record.id)"><delete-outlined /></span>
										</div>
									</div>
								</div>
								<div class="rowItem">
									<div class="itemOne itemSub">
										<div class="eleTitle">事项</div>
										<div class="eleContent">
											<el-input
												size="small"
												v-if="record.id == preserveInfo.recordRowid"
												v-model="record.item"
												placeholder="请输入内容"
											></el-input>
											<div style="margin-top: 6px" v-else>
												{{ record.item }}
											</div>
										</div>
									</div>

									<div class="itemOne itemSub">
										<div class="eleTitle">操作人</div>
										<div class="eleContent">
											<el-input
												size="small"
												v-if="record.id == preserveInfo.recordRowid"
												v-model="record.opt"
												clearable
											/>
											<div v-else style="margin-top: 6px">
												{{ record.opt }}
											</div>
										</div>
									</div>
								</div>

								<div class="rowItem">
									<div class="itemOne">
										<div class="eleTitle">内容</div>
										<div class="eleContent" style="width: 100%">
											<el-input
												v-if="record.id == preserveInfo.recordRowid"
												type="textarea"
												v-model="record.content"
												clearable
											/>
											<div v-else style="margin-top: 6px">
												{{ record.content }}
											</div>
										</div>
									</div>
								</div>
								<div class="rowItem">
									<div style="margin: 0 0 15px -13px">
										<!-- <FileUpoad ref="Upload" @success="setAttach"></FileUpoad> -->
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</el-drawer>
	</div>
</template>

<script setup>
	import partnerApi from '@/api/info/partnerApi'
	import partnerRecordApi from '@/api/info/partnerRecordApi'
	import {
		parTypeOptions,
		areaOptions,
		parStatusOptions,
		stagesOptions,
		characterOptions,
		degreeOptions,
		importanceOptions
	} from '@/utils/argConstants'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { statusFmt } from '@/utils/argConstants'
	import { ElMessageBox, ElMessage } from 'element-plus'
	import _ from 'lodash'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: ''
	})
	const regionalManagerOptions = tool.dictList('REGIONALLEADER')
	const regionOptions = tool.dictList('REGION')
	const partnerTypeOptions = tool.dictList('HBLX')
	const partnerNatureOptions = tool.dictList('PartnerNature')
	const actionType = ref()
	const tableList = ref()
	const Upload = ref()
	async function getTableList() {
		const ret = await partnerApi.page({
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.vitalLevel = _.keyBy(importanceOptions, 'value')[v.vitalLevel]?.label
				v.regionalManager = _.keyBy(regionalManagerOptions, 'value')[v.regionalManager]?.label
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await partnerApi.delete([{ id }])
				if (ret.code == 200) {
					Swal({
						icon: 'success',
						text: '操作成功',
						button: false,
						timer: 1000
					})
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

	async function toEdit(id, type) {
		actionType.value = type
		drawer.value = true
		await getPartner(id)
	}
	async function getPartner(id) {
		const ret = await partnerApi.detail({ id })
		if (ret.code == 200) {
			parInfo.value = { ...ret.data }

			preserveList.value = ret.data.partnerRecords
			if (!parInfo.value.partnerFees || parInfo.value.partnerFees.length == 0) {
				parInfo.value.partnerFees = [
					{
						timeRange: [],
						startTime: '',
						endTime: '',
						reeRate: '',
						lineManageFee: '',
						paidManageFee: '',
						memo: ''
					}
				]
			} else {
				parInfo.value.partnerFees.forEach((v) => {
					v.timeRange = [v.startTime, v.endTime]
				})
			}
		}
	}
	// 维护部分开始

	const record = ref({
		item: '',
		opt: '',
		optTime: '',
		memo: '',
		content: '',
		attach: ''
	})
	const preserveList = ref([])
	const preserveInfo = ref({
		recordAddStatus: false,
		recordRowid: 0,
		visitorSelected: ''
	})
	function clickRecord() {
		preserveInfo.value.recordAddStatus = true
		preserveInfo.value.recordRowid = 0
		preserveInfo.value.visitorSelected = ''
		record.value = {
			item: '',
			opt: '',
			optTime: '',
			memo: '',
			content: '',
			attach: ''
		}
	}
	function setAttach(obj) {
		record.value.attach = JSON.stringify(obj)
	}
	function cancelVisitRecord() {
		preserveInfo.value.recordAddStatus = false
	}
	async function addPreserveInfo(id) {
		record.value.infoId = parInfo.value.id
		const ret = id ? await partnerRecordApi.edit({ id, ...record.value }) : await partnerRecordApi.add(record.value)
		if (ret.code == 200) {
			await Swal({
				icon: 'success',
				text: '保存成功',
				button: false,
				timer: 1000
			})
			preserveInfo.value.recordAddStatus = false
			preserveInfo.value.recordRowid = 0
			getPartnerRecordPage()
		}
	}
	function clickRecordCancel() {
		preserveInfo.value.recordAddStatus = false
		preserveInfo.value.recordRowid = 0
	}
	async function getPartnerRecordPage() {
		const ret = await partnerRecordApi.page({
			infoId: parInfo.value.id
		})
		if (ret.code == 200) {
			preserveList.value = ret.data.records
		}
	}
	function clickRecordEdit(row) {
		preserveInfo.value.recordRowid = row.id
		record.value = row
	}
	async function clickDel(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await partnerRecordApi.delete([
					{
						id
					}
				])
				if (ret.code == 200) {
					await Swal({
						icon: 'success',
						text: '保存成功',
						button: false,
						timer: 1000
					})
					getPartnerRecordPage()
				}
			})
			.catch(() => {})
	}
	// 维护部分结束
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
	const parInfo = ref({
		sn: '',
		name: '',
		partnerType: '',
		entity: '',
		area: '',
		address: '',
		telNumber: '',
		partnerStatus: '',
		stages: '',
		regionalManager: '',
		cservice: '',
		contact: '',
		phone1: '',
		post: '',
		email: '',
		partnerNature: '',
		partnerLevel: '',
		vitalLevel: '',
		currentRates: null,
		partnerFees: [
			{
				timeRange: [],
				startTime: '',
				endTime: '',
				reeRate: '',
				lineManageFee: '',
				paidManageFee: '',
				memo: ''
			}
		],
		partnerPayments: [
			{
				bankName: '',
				bankNumber: '',
				receivingUnits: '',
				mailingAddress: '',
				type: '',
				note: '',
				extJson: ''
			}
		]
	})
	function addFee() {
		nextTick(() => {
			parInfo.value.partnerFees.push({
				timeRange: [],
				startTime: '',
				endTime: '',
				reeRate: '',
				lineManageFee: '',
				paidManageFee: '',
				memo: ''
			})
		})
	}
	function addPayment() {
		if (parInfo.value.partnerPayments.length >= 2) {
			return ElMessage.warning('最多两条收款信息')
		}
		nextTick(() => {
			parInfo.value.partnerPayments.push({
				bankName: '',
				bankNumber: '',
				receivingUnits: '',
				mailingAddress: '',
				type: '',
				note: '',
				extJson: ''
			})
		})
	}
	function delFee(index) {
		if (parInfo.value.partnerFees.length == 1) {
			return ElMessage.warning('至少保留一条')
		}
		parInfo.value.partnerFees.splice(index, 1)
	}
	function delPayment(index) {
		if (parInfo.value.partnerPayments.length == 1) {
			return ElMessage.warning('至少保留一条')
		}

		parInfo.value.partnerPayments.splice(index, 1)
	}
	const drawer = ref(false)

	function add() {
		resetInfo()
		preserveInfo.value.recordAddStatus = false
		actionType.value = ''
		drawer.value = true
	}
	async function save() {
		const ret = actionType.value == 'edit' ? await partnerApi.edit(parInfo.value) : await partnerApi.add(parInfo.value)
		if (ret.code == 200) {
			await Swal({
				icon: 'success',
				text: '保存成功',
				button: false,
				timer: 1000
			})
			drawer.value = false
			query()
		}
	}
	function resetInfo() {
		Object.keys(parInfo.value).forEach((key) => {
			parInfo.value[key] = null
			if ((key = 'id')) {
				parInfo.value[key] = undefined
			}
			if ((key = 'partnerFees')) {
				parInfo.value[key] = [
					{
						timeRange: [],
						startTime: '',
						endTime: '',
						reeRate: '',
						lineManageFee: '',
						paidManageFee: '',
						memo: ''
					}
				]
			}
			if ((key = 'partnerPayments')) {
				parInfo.value[key] = [
					{
						bankName: '',
						bankNumber: '',
						receivingUnits: '',
						mailingAddress: '',
						type: '',
						note: '',
						extJson: ''
					}
				]
			}
		})
	}
	const partnerOptions = ref([])
	async function getPartnerOptions() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			partnerOptions.value = ret.data.records
		}
	}
	function setPartnerItem(item) {
		nextTick(() => {
			parInfo.value.name = item.name
		})
	}
	onMounted(() => {
		getPartnerOptions()
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	$titleColor: #666666;
	.delIcon {
		margin: 3.5% 0 0 0.5%;
		position: absolute;
		cursor: pointer;
	}
	.disabled {
		cursor: not-allowed;
		pointer-events: none;
		opacity: 0.5; /* 可选：降低元素的不透明度，增加禁用的感知 */
	}

	.hezuoTable {
		font-size: 12px;

		.qualificationClass,
		.performanceClass {
			.cell {
				white-space: pre-wrap;
			}
		}
	}

	// 查看
	.formView,
	.itemRecord {
		font-size: 14px;
		.rowItem {
			.eleTitle {
				width: 92px;
				color: #666666;
				white-space: nowrap;
			}
			.eleContent {
				width: 65%;
				word-break: break-word;
				word-wrap: break-word;
				white-space: pre-wrap;
				letter-spacing: 1px;
			}
			.itemOne {
				display: -webkit-box;
			}
			.itemSub {
				width: 48%;
			}
		}
	}

	.itemRecord {
		.rowItem {
			margin-top: 12px;
		}

		.eleTitle {
			height: 20px;
			line-height: 20px;
			border-left: 2px solid #266db2;
			padding-left: 8px;
			margin-top: 6px;
		}

		.eleContent {
			line-height: 20px;
		}
	}

	// 基本信息查看
	.formView {
		.itemSpan {
			width: 100%;
			.el-form-item__content {
				width: 84%;
			}
		}

		.el-form-item__content {
			margin-left: 0px !important;
		}

		.el-select {
			width: 60%;
		}

		.el-cascader {
			width: 60%;
		}
	}
	.btnSave {
		margin-left: 16px;
	}
	.rowTitle {
		height: 22px;
		line-height: 22px;
		font-size: 16px;
		margin-bottom: 36px;
		color: $titleColor;
	}

	.rowItem {
		display: flex;
		.el-form-item {
			display: flex;
		}

		.itemOne {
			margin-right: 12px;
		}
	}

	.rowOne {
		.el-form-item {
			display: flex;

			.el-form-item__content {
				width: 88%;
			}
		}
	}

	.el-form-item__label {
		width: 92px;
		border-left: 2px solid #266db2;
		line-height: 20px;
		height: 20px;
		margin-top: 8px;
		text-align: left;
		padding-left: 8px;
	}

	.infoRight {
		padding-right: 1%;
		margin: 40px 0 66px 5px;
		width: 35%;
	}

	.linkTable {
		.cell {
			padding: 0px;
			text-align: center;
		}
		.el-input__inner {
			padding: 0px;
		}
	}

	.record {
		padding-bottom: 12px;
		border-bottom: 1px grey dashed;
	}

	.iconAction {
		font-size: 20px;
		margin-left: 12px;
		cursor: pointer;
	}
</style>
