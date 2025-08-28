<template>
	<div>
		<el-table
			:data="subTableList"
			border
			ref="multipleTableRef"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			@row-dblclick="(row) => toSubEdit(row.id)"
			@selection-change="handleSelectionChange"
			:row-key="
				(row) => {
					return row.id
				}
			"
			show-summary
			:summary-method="(v) => tool.getThousandSum(v, ['contractAmount'], '合计')"
		>
			<el-table-column type="selection" width="55" :reserve-selection="true" v-if="props.isShowSelected" />
			<el-table-column label="合同编号" prop="contractNo" width="140" show-overflow-tooltip>
				<template #default="scope">
					<div class="text-blue-400 cursor-pointer text-center" @click="toSubEdit(scope.row.id)">
						{{ scope.row.contractNo }}
					</div>
				</template>
			</el-table-column>
			<el-table-column label="合同名称" prop="projectName" show-overflow-tooltip> </el-table-column>
			<el-table-column label="分包类型" prop="secondLevel" v-if="!props.isShowSelected"> </el-table-column>
			<el-table-column label="合同金额(元)" prop="contractAmount"> </el-table-column>
			<el-table-column label="分包单位" prop="counterparty" show-overflow-tooltip> </el-table-column>
			<el-table-column label="责任部门" prop="companyOrDepartment" v-if="!props.isShowSelected"> </el-table-column>
			<el-table-column label="责任人" prop="owner" v-if="!props.isShowSelected"> </el-table-column>
			<el-table-column label="合同盖章日期" prop="sealDate"> </el-table-column>
			<el-table-column label="归档日期" prop="filingDate"> </el-table-column>
			<el-table-column label="原件归档" prop="isFiling"> </el-table-column>
		</el-table>

		<el-drawer v-model="subDrawer" :size="1080" @close="resetInfo" destroy-on-close show-close>
			<div style="padding: 10px 0 0 30px">
				<div style="width: 999px" id="printArea">
					<div flex="main:justify">
						<h2>分包合同详情</h2>
						<div>
							<p style="margin-top: 25px">分包合同编号： {{ subInfo.contractNo || '--' }}</p>
						</div>
					</div>
					<div class="pra-line"></div>
					<h4>基本信息 Basic Information</h4>
					<el-form ref="vForm" label-position="top" label-width="80px" size="large" disabled>
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同名称</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="subInfo.projectName"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">甲方</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="subInfo.firstparty"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">乙方</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="subInfo.counterparty"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">分包类型</div>
										</td>
										<td colspan="2">
											<el-select
												value-key=""
												placeholder=""
												clearable
												filterable
												v-model="subInfo.secondLevel"
												style="width: 260px"
											>
												<el-option
													v-for="(item, index) in subProjectOptions"
													:key="index"
													:label="item.label"
													:value="item.label"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">责任部门</div>
										</td>
										<td colspan="2">
											<el-select
												value-key=""
												placeholder=""
												clearable
												filterable
												style="width: 100%"
												v-model="subInfo.companyOrDepartment"
											>
												<el-option
													v-for="(item, index) in parList"
													:key="index"
													:label="item.name"
													:value="item.name"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">责任人</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="subInfo.owner"></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同金额</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="subInfo.contractAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同盖章日期</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="subInfo.sealDate"
												placeholder="选择日期"
												style="width: 128px"
												size="default"
												format="YYYY-MM-DD"
												class="time-picker"
												value-format="YYYY-MM-DD HH:mm:ss"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">归档日期</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="subInfo.filingDate"
												placeholder="选择日期"
												style="width: 100%"
												size="default"
												format="YYYY-MM-DD"
												class="time-picker"
												value-format="YYYY-MM-DD HH:mm:ss"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">原件归档</div>
										</td>
										<td>
											<el-select value-key="" placeholder="" clearable filterable v-model="subInfo.isFiling">
												<el-option
													v-for="(item, index) in isFileOptions"
													:key="index"
													:label="item.label"
													:value="item.label"
												></el-option>
											</el-select>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">费用性质</div>
										</td>
										<td>
											<el-select v-model="subInfo.expenseNature" placeholder="">
												<el-option
													v-for="item in subNatureOptions"
													:key="item.value"
													:label="item.label"
													:value="item.value"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">其他</div>
										</td>
										<td colspan="8">
											<el-input type="text" clearable v-model="subInfo.expenseNatureMemo"></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
						<h4>源合同信息 Source Contract Information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同名称</div>
										</td>
										<td colspan="7">
											<el-input disabled type="text" clearable v-model="subInfo.mainContractName"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同编号</div>
										</td>

										<td colspan="2">
											<el-select
												value-key="id"
												placeholder=""
												clearable
												style="width: 100%"
												filterable
												remote
												:filter-method="queryLazy"
												v-model="subInfo.mainContractNo"
											>
												<el-option
													v-for="(item, index) in selsetList"
													:key="index"
													:label="item.contractNo"
													:value="item"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同金额</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="subInfo.mainContractAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">工程类别</div>
										</td>
										<td colspan="2">
											<el-input clearable disabled resize="none" v-model="subInfo.mainContractSecondLevel"></el-input>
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
										<JkFormItem label="合同扫描件">
											<XnNewUpload v-model="subInfo.attachments"></XnNewUpload>
										</JkFormItem>
									</tr>
								</tbody>
							</table>
						</div>
						<h4>其它信息 Other information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">原件份数</div>
										</td>
										<td colspan="2">
											<el-input clearable v-model="subInfo.copys"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">页次</div>
										</td>
										<td colspan="5">
											<el-input clearable resize="none" v-model="subInfo.page"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">备注</div>
										</td>
										<td colspan="8">
											<el-input type="textarea" clearable rows="5" resize="none" v-model="subInfo.note"></el-input>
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
	import { subNatureOptions, subProjectOptions, isFileOptions } from '@/utils/argConstants'
	import hetongApi from '@/api/crm/hetongApi'
	import partnerApi from '@/api/info/partnerApi'
	import subcontractApi from '@/api/crm/subcontractApi'
	import moment from 'moment'
	import tool from '@/utils/tool'

	const subTableList = ref()
	const subDrawer = ref(false)
	const subInfo = ref({})
	const multipleSelection = ref()
	const multipleTableRef = ref()
	const handleSelectionChange = (val, index) => {
		multipleSelection.value = val
	}
	const props = defineProps({
		isShowSelected: {
			type: Boolean,
			default: false
		}
	})

	const getViewTable = async (mainSn) => {
		await getPartnerList()
		if (mainSn) {
			const ret = await subcontractApi.page({
				mainContractNo: mainSn
			})
			if (ret.code == 200) {
				subTableList.value = ret.data.records.map((v) => {
					v.sealDate = v.sealDate && moment(v.sealDate).format('YYYY-MM-DD')
					v.filingDate = v.filingDate && moment(v.filingDate).format('YYYY-MM-DD')
					return v
				})
			}
		}
	}

	const selsetList = ref([])
	async function queryLazy(query) {
		const ret = await hetongApi.page({
			searchKey: query,
			size: 20,
			current: 0
		})
		if (ret.code == 200) {
			selsetList.value = ret.data.records
		}
	}

	const parList = ref([])
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records
		}
	}
	async function toSubEdit(id) {
		subDrawer.value = true
		await getSubContractById(id)
	}
	async function getSubContractById(id) {
		const ret = await subcontractApi.detail({ id })
		if (ret.code == 200) {
			subInfo.value = { ...ret.data }
		}
	}

	async function resetInfo() {
		subInfo.value = {}
	}
	defineExpose({
		getViewTable,
		multipleSelection,
		multipleTableRef,
		subTableList
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
