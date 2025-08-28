<template>
	<div>
		<el-table
			:data="tableList"
			border
			@row-dblclick="(row) => toEdit(row.id)"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column label="流水号" prop="sn"> </el-table-column>
			<el-table-column label="合同名称" prop="contractName" show-overflow-tooltip> </el-table-column>
			<el-table-column label="责任部门" prop="companyOrDepartment"> </el-table-column>
			<el-table-column label="合同编号" prop="contractNo"> </el-table-column>
			<el-table-column label="登记人" prop="opt"> </el-table-column>
			<el-table-column label="登记时间" prop="optDate"> </el-table-column>
			<el-table-column label="收款时间" prop="collectDate"> </el-table-column>
			<el-table-column label="收款金额" prop="collectAmount"> </el-table-column>
		</el-table>
		<el-drawer v-model="drawer" :with-header="false" :size="1100">
			<div style="padding: 10px 0 0 30px">
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>登记单详情</h2>
						<div>
							<p>SN： {{ subInfo.sn || '--' }}</p>
						</div>
					</div>
					<div class="pra-line"></div>
					<el-form ref="vForm" label-position="top" label-width="80px" size="large" disabled>
						<h4>合同收款登记单 Contract Collection Registration</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同编号</div>
										</td>
										<td colspan="2">
											<el-select
												value-key="id"
												clearable
												placeholder="请输入合同编号"
												ref="mySelect"
												remote
												filterable
												:remote-method="remoteMethod"
												v-model="subInfo.contractNo"
												style="width: 100%"
												@change="setItems"
											>
												<el-option
													v-for="(item, index) in selsetList"
													:key="index"
													:label="item.label"
													:value="item.value"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同名称</div>
										</td>
										<td colspan="4">
											<el-input type="text" disabled clearable v-model="subInfo.projectName"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同金额</div>
										</td>
										<td>
											<el-input type="text" disabled clearable v-model="subInfo.contractAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">应收金额</div>
										</td>
										<td>
											<el-input type="text" disabled clearable v-model="subInfo.shouldAmount"> </el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">已收金额</div>
										</td>
										<td>
											<el-input type="text" clearable disabled v-model="subInfo.haveAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">未收金额</div>
										</td>
										<td>
											<el-input
												type="text"
												clearable
												disabled
												:model-value="subInfo.shouldAmount - subInfo.haveAmount || null"
											></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">收款时间</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="subInfo.collectDate"
												placeholder="选择日期"
												size="default"
												class="time-picker"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">收款金额</div>
										</td>
										<td colspan="5">
											<el-input type="text" clearable v-model="subInfo.collectAmount"></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>

						<h4>附件信息 Attachment information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同扫描件</div>
										</td>
										<td colspan="7">
											<XnNewUpload  v-model="subInfo.attachments"></XnNewUpload >
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</el-form>
				</div>
			</div>
		</el-drawer>
	</div>
</template>

<script setup>
	import contractrrApi from '@/api/crm/contractrrApi'
	import moment from 'moment'
	const drawer = ref(false)
	const subInfo = ref({})
	const tableList = ref([])
	const getViewTable = async (mainSn) => {
		if (mainSn) {
			const ret = await contractrrApi.page({
				contractNo: mainSn
			})
			if (ret.code == 200) {
				tableList.value = ret.data.records.map((v) => {
					v.collectDate = v.collectDate && moment(v.collectDate).format('YYYY-MM-DD')
					v.optDate = v.optDate && moment(v.optDate).format('YYYY-MM-DD')
					return v
				})
			}
		}
	}
	async function toEdit(id) {
		drawer.value = true
		await getDetailInfo(id)
	}
	async function getDetailInfo(id) {
		const ret = await contractrrApi.detail({ id })
		if (ret.code == 200) {
			nextTick(() => {
				const { projectName, contractAmount, shouldAmount, haveAmount } = ret.data.hetongInfo ?? {}
				subInfo.value = {
					...ret.data,
					projectName,
					contractAmount,
					shouldAmount,
					haveAmount
				}
			})
		}
	}
	defineExpose({
		getViewTable
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
