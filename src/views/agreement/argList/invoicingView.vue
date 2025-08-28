<template>
	<div>
		<el-table
			:data="tableList"
			border
			@row-dblclick="(row) => toEdit(row.id, 'see')"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column label="流水号" prop="sn"> </el-table-column>
			<el-table-column label="合同名称" prop="contractName" show-overflow-tooltip> </el-table-column>
			<el-table-column label="合同编号" prop="contractNo"> </el-table-column>
			<el-table-column label="登记人" prop="opt"> </el-table-column>
			<el-table-column label="登记时间" prop="optDate"> </el-table-column>
			<el-table-column label="开票时间" prop="makeTime"> </el-table-column>
			<el-table-column label="开票金额" prop="makeAmount"> </el-table-column>
		</el-table>
		<el-drawer v-model="drawer" :with-header="false" :size="1100">
			<div style="padding: 10px 0 0 30px">
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>登记单详情</h2>
						<div>
							<p style="margin-top: 25px">SN： {{ subInfo.sn || '--' }}</p>
						</div>
					</div>
					<div class="pra-line"></div>
					<h4>合同开票登记单 Contract Invoicing Registration</h4>
					<el-form ref="vForm" label-position="top" label-width="80px" size="large" disabled>
						<!-- rowspan="1" colspan="1" -->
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
												placeholder=""
												clearable
												filterable
												:filter-method="queryLazy"
												v-model="subInfo.contractNo"
												style="width: 100%"
												@change="setItems"
											>
												<el-option
													v-for="(item, index) in selsetList"
													:key="index"
													:label="item.contractNo + ' 合同金额' + item.contractAmount + '元'"
													:value="item"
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
											<div class="static-content-item">应开票金额</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="subInfo.shouldAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">已开票金额</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="subInfo.invoiceAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">未开票金额</div>
										</td>
										<td>
											<el-input
												type="text"
												clearable
												disabled
												:model-value="subInfo.shouldAmount - subInfo.invoiceAmount || null"
											></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">开票时间</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="subInfo.makeTime"
												placeholder="选择日期"
												style="width: 100%"
												size="default"
												class="time-picker"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">开票金额</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="subInfo.makeAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">票号(或备注)</div>
										</td>
										<td colspan="3">
											<el-input type="text" clearable v-model="subInfo.note"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">发票扫描件</div>
										</td>
										<td colspan="7">
											<XnNewUpload  v-model="attachments"></XnNewUpload >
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
	import invoiceregisterApi from '@/api/crm/invoiceregisterApi'
	import moment from 'moment'
	const drawer = ref(false)
	const subInfo = ref({})
	const tableList = ref([])
	const getViewTable = async (mainSn) => {
		if (mainSn) {
			const ret = await invoiceregisterApi.page({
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
		const ret = await invoiceregisterApi.detail({ id })
		if (ret.code == 200) {
			subInfo.value = { ...ret.data }
		}
	}
	defineExpose({
		getViewTable
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
