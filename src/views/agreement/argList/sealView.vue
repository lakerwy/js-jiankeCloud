<template>
	<div>
		<el-table
			:data="tableList"
			border
			@row-dblclick="(row) => toSeal(row)"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column label="流水号" prop="sn" width="200"> </el-table-column>

			<el-table-column label="摘要" prop="abstractTitle"> </el-table-column>
			<el-table-column label="发起人" prop="initiatorName" width="200"> </el-table-column>
			<el-table-column label="发起时间" prop="startTime" width="200"> </el-table-column>
			<el-table-column label="操作" width="80">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toSeal(scope.row)" class="op_button_css"> 查看 </el-button>
				</template>
			</el-table-column>
		</el-table>

		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import processApi from '@/api/flw/processApi'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import _ from 'lodash'
	import moment from 'moment'

	const tableList = ref([])
	const ids = ref([])
	const getViewTable = async (row) => {
		ids.value = _.compact(row.sealProcessInstanceIdArr)

		if (ids.value && ids.value.length > 0) {
			let data = {
				processInstanceIdList: ids.value,
				current: 1,
				size: 200
			}
			const ret = await processApi.processMonitorPage(Object.assign(data))

			tableList.value = ret.records
		} else {
			tableList.value = []
		}
	}
	// 查看用印
	const processDetailRef = ref()
	async function toSeal(row) {
		processDetailRef.value.onOpen({ id: row.id })
	}
	defineExpose({
		getViewTable
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
