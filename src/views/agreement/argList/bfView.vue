<template>
	<div>
		<el-table
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			:span-method="objectSpanMethod"
		>
			<el-table-column label="序号" type="index" width="80"> </el-table-column>
			<el-table-column label="分包合同编号" prop="subcontractNo">
				<template #default="scope">
					<div class="text-blue-400 cursor-pointer text-center" @click="toFlow(scope.row.subcontractProcessInstanceId)">
						{{ scope.row.subcontractNo || '-' }}
					</div></template
				>
			</el-table-column>
			<el-table-column label="分包合同金额" prop="subcontractAmount">
				<template #default="scope">
					<a-input-number
						:controls="false"
						:bordered="false"
						v-model:value="scope.row.subcontractAmount"
						:formatter="formatNumber"
						:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
						style="width: 100%"
						readonly
				/></template>
			</el-table-column>
			<el-table-column label="付款日期" prop="paymentDate"> </el-table-column>
			<el-table-column label="拨付金额" prop="allotmentAmount">
				<template #default="scope">
					<a-input-number
						:controls="false"
						:bordered="false"
						v-model:value="scope.row.allotmentAmount"
						:formatter="formatNumber"
						:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
						style="width: 100%"
						readonly
					/>
				</template>
			</el-table-column>
			<el-table-column label="拨付流水号" prop="allotmentSn">
				<template #default="scope">
					<div class="text-blue-400 cursor-pointer text-center" @click="toFlow(scope.row.allotmentProcessInstanceId)">
						{{ scope.row.allotmentSn || '-' }}
					</div></template
				>
			</el-table-column>
			<el-table-column label="分包合同状态" prop="">
				<template v-slot="scope"
					><el-tag :type="scope.row.statusType">{{ scope.row.subcontractStatus }}</el-tag></template
				>
			</el-table-column>
			<el-table-column label="分包结算流水号" prop="subcontractSettlementSn">
				<template #default="scope">
					<div
						class="text-blue-400 cursor-pointer text-center"
						@click="toFlow(scope.row.subcontractSettlementProcessInstanceId)"
					>
						{{ scope.row.subcontractSettlementSn || '-' }}
					</div></template
				>
			</el-table-column>
			<el-table-column label="结算金额" prop="settlementAmountTotal">
				<template #default="scope">
					{{ scope.row.settlementAmountTotal || '-' }}
				</template>
			</el-table-column>
		</el-table>

		<JkForm class="tableArea-footer">
			<tr>
				<JkFormItem label="分包合同金额合计" labelWidth="260">
					<jk-inputmoney v-model="subTotal" numberDisabled style="width: 100%" />
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="拨付金额合计">
					<jk-inputmoney v-model="bfTotal" numberDisabled style="width: 100%" />
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="结算金额合计">
					<jk-inputmoney v-model="settleTotal" numberDisabled style="width: 100%" />
				</JkFormItem></tr
		></JkForm>

		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import subSettlementApi from '@/api/crm/subSettlementApi'
	import { formatNumber } from '@/utils/common'
	import tool from '@/utils/tool'
	import moment from 'moment'
	import _ from 'lodash'

	const tableList = ref([])
	const subGroup = ref([])
	const settleGroup = ref([])

	const subTotal = ref(0)
	const bfTotal = ref(0)
	const settleTotal = ref(0)
	const statusDict = {
		未完结: 'danger',
		审核中: 'warning',
		已完结: 'success'
	}
	const getViewTable = async (hetongId) => {
		if (hetongId) {
			const ret = await subSettlementApi.allotmentList({
				hetongId
			})
			if (ret.code == 200) {
				// 分包
				subGroup.value = _(ret.data) // 按 subcontractNo 分组
					.groupBy('subcontractNo')
					.map((group) => group[0]) // 只取每组的第一个元素
					.value()

				subTotal.value = _.sumBy(subGroup.value, 'subcontractAmount')
				bfTotal.value = _.sumBy(ret.data, 'allotmentAmount')

				// 结算
				settleGroup.value = _(ret.data) // 按 subcontractSettlementSn 分组
					.groupBy('subcontractSettlementSn')
					.map((group) => group[0]) // 只取每组的第一个元素
					.value()
				settleTotal.value = _.sumBy(subGroup.value, 'settlementAmountTotal')

				tableList.value = ret.data?.map((v) => {
					v.statusType = statusDict[v.subcontractStatus] || 'primary'
					
					return v
				})
			}

			console.log('subGroup', tableList.value )
		}
	}

	function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
		//定义需要合并的列字段，有哪些列需要合并，就自定义添加字段即可
		const fields = ['subcontractNo', 'subcontractAmount']
		// 判断只合并定义字段的列数据
		if (row[column.property] && fields.includes(column.property)) {
			return tool.calculateRowspan(row, rowIndex, column.property, tableList.value)
		}
	}

	const processDetailRef = ref()
	async function toFlow(processInstanceId) {
		processDetailRef.value.onOpen({ id: processInstanceId })
	}
	defineExpose({
		getViewTable
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';

	:deep(.tableArea-footer .table-layout) {
		width: 100%;
	}
	:deep(.tableArea-footer .table-cell) {
		width: 200px;
		background-color: #f6f6f6;
		text-align: center;
	}

	:deep(.tableArea-footer td) {
		border: 1px solid #ebeef5;
	}
</style>
