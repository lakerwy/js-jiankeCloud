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
			:queryApi="projectAllocationApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import projectAllocationApi from '@/api/crm/projectAllocationApi.js'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { processStatus } from '@/utils/constants'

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
			label: '总包合同编号',
			prop: 'htContractNo'
		},
		{
			label: '总包合同名称',
			prop: 'htProjectName'
		},
		{
			label: '申请日期',
			prop: 'applyDate'
		},
		{
			label: '申请部门',
			prop: 'dept'
		},
		{
			label: '审批发起时间',
			prop: 'createTime'
		},
		{
			label: '审批状态',
			prop: 'status',
			width: 90,
			render: (h, scope) => {
				return (
					<ElTag type={scope.row.status === processStatus.COMPLETED ? 'success' : 'warning'}>
						{scope.row.status === processStatus.COMPLETED ? '已办结' : '审核中'}
					</ElTag>
				)
			},
			// excelFmt格式化要导出的数据
			excelFmt: (val) => {
				return val === processStatus.COMPLETED ? '已办结' : '审核中'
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
	async function getDetail(id) {
		const ret = await projectAllocationApi.detail({
			id
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
			})
		}
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
