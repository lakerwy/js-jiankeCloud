<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="tableRef.getList()">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="goodsApplayApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import goodsApplayApi from '@/api/hr/goodsApplayApi'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { processStatusColor, processStatusFmt } from '@/utils/constants'

	const form = reactive({
		searchKey: ''
		// status: 1
	})
	const tableRef = ref()
	const actionType = ref()
	const formData = ref({})
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '领用部门',
			prop: 'deptName'
		},
		{
			label: '申请时间',
			prop: 'optTime'
		},
		{
			label: '领用人',
			prop: 'optName'
		},
		{
			label: '申领物资名称',
			prop: 'goodsApplyStr'
		},
		{
			label: '审批状态',
			prop: 'status',
			width: 90,
			render: (h, scope) => {
				return (
					<ElTag type={processStatusColor[scope.row.status] || 'warning'}>
						{processStatusFmt[scope.row.status] || '审核中'}
					</ElTag>
				)
			},
			// excelFmt格式化要导出的数据
			excelFmt: (val) => {
				return processStatusFmt[val] || '审核中'
			}
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')} class="op_button_css">
						查看
					</ElButton>
				)
			}
		}
	])
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.getList(true)
	}
	// -----------------------检索部分结束--------------------------
	const processDetailRef = ref()
	async function toEdit(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
