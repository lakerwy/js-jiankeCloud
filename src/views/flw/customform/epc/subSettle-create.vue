<template>
	<div>
		<JkFormArea type="flow" title="分包合同结算审批" :sn="formData.sn" :disabled="isDisabled">
			<h4>主合同信息 Source Contract Information</h4>
			<JkForm>
				<tr>
					<JkFormItem label="主合同名称" required>
						<el-select
							value-key="id"
							placeholder=""
							clearable
							style="width: 100%"
							filterable
							remote
							:filter-method="queryLazy"
							v-model="formData.mainContractName"
							@change="setItems"
						>
							<el-option
								v-for="(item, index) in selsetList"
								:key="index"
								:label="item.label"
								:value="item.value"
							></el-option>
						</el-select>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="主合同编号">
						<el-input type="text" v-model="formData.contractNo" disabled></el-input>
					</JkFormItem>
					<JkFormItem label="建科所占金额">
						<el-input type="text" v-model="formData.contractAmount" disabled>
							<template #append> 元 </template></el-input
						>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="行业分类">
						<el-input type="text" v-model="formData.industryClassification" disabled></el-input>
					</JkFormItem>
					<JkFormItem label="项目类型">
						<el-input type="text" v-model="formData.projectType" disabled></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="备注">
						<el-input type="textarea" v-model="formData.note" :autosize="{ minRows: 2 }" disabled></el-input>
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>项目前期拨付情况</h4>
			<JkNewTable
				ref="tableRef"
				v-model="formData.allotmentHisJson"
				:columns="pastColumuns"
				:span-method="objectSpanMethod"
			></JkNewTable>

			<!-- 	:value="{ value: item, idx: scope.row.$index }" -->
			<h4 style="margin-top: 22px">本次申请结算分包合同</h4>
			<JkDynamicTable v-model="formData.subcontractSettlementItemList" isSerial>
				<el-table-column label="分包合同编号" prop="name" labelClassName="labelRequired" width="150">
					<template #default="scope">
						<el-select
							value-key="subcontractId"
							placeholder=""
							clearable
							style="width: 100%"
							filterable
							v-model="scope.row.subcontractNo"
							@change="setSubitems(scope.$index, scope.row)"
						>
							<el-option
								v-for="(item, index) in notList"
								:key="index"
								:label="item.subcontractNo"
								:value="item"
								:disabled="item.disabled"
							></el-option>
						</el-select>
					</template>
				</el-table-column>

				<el-table-column label="分包合同名称" prop="subcontractName"></el-table-column>
				<el-table-column label="包合同乙方" prop="counterparty"></el-table-column>
				<el-table-column label="分包合同金额" prop="subcontractAmount"></el-table-column>
				<el-table-column label="结算金额（累计已拨付）" prop="settlementAmountTotal">
					<template #default="scope">
						<el-input-number
							:controls="false"
							v-model="scope.row.settlementAmountTotal"
							placeholder="请填写"
						></el-input-number>
					</template>
				</el-table-column>
				<el-table-column label="结算时间" prop="settlementTime" labelClassName="labelRequired" width="120">
					<template #default="scope">
						<el-date-picker
							type="date"
							class="time-picker"
							v-model="scope.row.settlementTime"
							placeholder="选择日期"
							style="width: 100%"
							size="small"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</template>
				</el-table-column>
				<el-table-column label="结算说明" prop="settlementDesc" labelClassName="labelRequired" width="160">
					<template #default="scope">
						<el-input
							type="textarea"
							:autosize="{ minRows: 3 }"
							clearable
							v-model="scope.row.settlementDesc"
							placeholder="请填写"
							size="small"
						></el-input
					></template>
				</el-table-column>
				<el-table-column label="附件" prop="attachments" width="220">
					<template #default="scope">
						<XnNewUpload v-model="scope.row.attachments"></XnNewUpload>
					</template>
				</el-table-column>
			</JkDynamicTable>
		</JkFormArea>

		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import hetongApi from '@/api/crm/hetongApi'
	import subSettlementApi from '@/api/crm/subSettlementApi'
	import processApi from '@/api/flw/processApi'
	import { indexSettle } from './index'
	import { useTableColumns } from './useTableColumns'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { processStatus } from '@/utils/constants'
	import { Swall, errorAlert } from '@/utils/common'
	import tool from '@/utils/tool'
	import moment from 'moment'
	import _ from 'lodash'
	import { processCopy } from '@/utils/index'

	const { pastColumuns } = useTableColumns({ toFlow })

	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
		},
		buttonInfo: {
			type: Array,
			default: () => []
		},
		rowData: {
			type: Object,
			default: () => {}
		}
	})

	const formData = ref({})
	const formDataFmt = ref({})
	const selsetList = ref([])
	const notList = ref([])

	async function queryLazy(query) {
		const ret = await hetongApi.page({
			searchKey: query,
			size: 20,
			current: 0
		})
		if (ret.code == 200) {
			nextTick(() => {
				selsetList.value = ret.data.records
					.filter((v) => v.status == processStatus.COMPLETED)
					.map((item) => ({
						label: item.projectName,
						value: item
					}))
			})
		}
	}

	async function getHis(hetongId) {
		const ret = await subSettlementApi.allotmentHis({
			hetongId
		})
		if (ret.code == 200) {
			const groupSums = _(ret.data)
				.groupBy('subcontractNo')
				.mapValues((group) => _.sumBy(group, (item) => item.allotmentAmount || 0))
				.value()

			formData.value.allotmentHisJson = ret.data.map((item) => ({
				...item,
				settlementAmountTotal: groupSums[item.subcontractNo] || 0
			}))
		} else {
			Swall('error', ret.msg)
		}
	}

	async function getSubList(hetongId) {
		const ret = await subSettlementApi.notSettlementList({
			hetongId
		})
		if (ret.code == 200) {
			notList.value = ret.data.map((item) => {
				return item
			})
		} else {
			Swall('error', ret.msg)
		}
	}

	// 选择主合同
	function setItems(item) {
		nextTick(() => {
			formData.value.hetongId = item.id
			formData.value.contractNo = item.contractNo
			formData.value.mainContractName = item.projectName
			formData.value.contractAmount = item.contractAmount
			formData.value.industryClassification = item.industryClassification
			formData.value.projectType = item.bizProjectType
			formData.value.note = item.note

			formData.value.htProcessInstanceId = item.processInstanceId

			getHis(item.id)
			getSubList(item.id)
		})
	}

	// 选择本次申请结算合同
	function setSubitems(idx, item) {
		nextTick(() => {
			let rowData = item?.subcontractNo
			rowData.subcontractNo = item?.subcontractNo?.subcontractNo
			formData.value.subcontractSettlementItemList[idx] = { ...rowData }

			const subIds = _.map(formData.value.subcontractSettlementItemList, 'subcontractId')

			notList.value.forEach((subEl) => {
				if (subIds.includes(subEl.subcontractId)) {
					subEl.disabled = true
				} else {
					subEl.disabled = false
				}
				return subEl
			})
			// console.log('setSubitems', {
			// 	rowData,
			// 	subIds,
			// 	notList: notList.value,
			// 	aaa: formData.value.subcontractSettlementItemList
			// })
		})
	}

	function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
		//定义需要合并的列字段，有哪些列需要合并，就自定义添加字段即可
		const fields = ['subcontractNo', 'subcontractAmount', 'settlementAmountTotal']
		// 判断只合并定义字段的列数据
		if (row[column.property] && fields.includes(column.property)) {
			return tool.calculateRowspan(row, rowIndex, column.property, formData.value.allotmentHisJson)
		}
	}

	const processDetailRef = ref()
	async function toFlow(processInstanceId) {
		if (processInstanceId) {
			processDetailRef.value.onOpen({ id: processInstanceId })
		} else {
			Swall('error', '流程不存在')
		}
	}

	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)

	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			console.log('formData.value', formData.value)
			if (!isDisabled.value) {
				if (formData.value.hetongId) getSubList(formData.value.hetongId)
			}
		},
		{ immediate: true }
	)

	watch(
		() => formData.value.subcontractSettlementItemList,
		(newVal, oldVal) => {
			nextTick(() => {
				let subIds
				if (newVal?.length) {
					subIds = _.map(newVal, 'subcontractId')

					notList.value.forEach((subEl) => {
						if (subIds.includes(subEl.subcontractId)) {
							subEl.disabled = true
						} else {
							subEl.disabled = false
						}
						return subEl
					})
				}
				// console.log('watch', {
				// 	subIds,
				// 	newVal,
				// 	oldVal,
				// 	'notList.value': notList.value
				// })
			})
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	let rules = [{ label: '主合同名称', prop: 'hetongId' }]

	//
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			tool.checkRequired(rules, formData.value)

			if (!isDisabled.value) {
				if (!formData.value.subcontractSettlementItemList?.length) {
					return Swall('error', '请添加结算分包合同')
				}

				formData.value.subcontractSettlementItemList.map((item) => {
					tool.checkRequired(
						[
							{ prop: 'subcontractNo', label: '分包合同编号' },
							{ prop: 'settlementTime', label: '结算时间' },
							{ prop: 'settlementDesc', label: '结算说明' }
						],
						item
					)
				})

				const ret = await subSettlementApi.check({ hetongId: formData.value.hetongId })
				if (ret.code != 200) {
					return errorAlert(ret.msg)
				}
			}

			formDataFmt.value = {
				...formData.value
			}

			formDataFmt.value.allotmentHisJson = formData.value.allotmentHisJson?.length
				? JSON.stringify(formData.value.allotmentHisJson)
				: null
			resolve(formDataFmt.value)
		})
	}

	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value

			const ret = isDisabled.value
				? await subSettlementApi.edit(formDataFmt.value)
				: await subSettlementApi.add(formDataFmt.value)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	/*-------------流程代码结束-------------*/

	const userInfo = tool.data.get('USER_INFO')

	onBeforeMount(async () => {
		const element = document.querySelector('#btn-print')
		if (element) element.style.display = 'none'

		formData.value.indexDetailOption = indexSettle
		nextTick(() => {
			if (!isDisabled.value) {
				queryLazy()
			}
		})
	})

	defineExpose({
		initData,
		getData,
		resetForm,
		handelBusiness,
		isDisabled
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(.el-table--small tbody .cell) {
		.el-input--large .el-input__wrapper {
			padding: 1px 8px;
		}
	}
</style>
