<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="ownerApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import ownerApi from '@/api/node/ownerApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { processStatusColor, processStatusFmt } from '@/utils/constants'
	import moment from 'moment'
	// -----------------------检索部分--------------------------
	const form = reactive({
		searchKey: ''
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '业主方单位名称',
			prop: 'ownerName'
		},
		{
			label: '业主方性质',
			prop: 'ownerNature'
		},
		{
			label: '经营范围',
			prop: 'businessScope'
		},
		{
			label: '成立时间',
			prop: 'startDate',
			formatter: (row) => (row.startDate ? moment(row.startDate).format('YYYY-MM-DD') : ''),
			// excelFmt格式化要导出的数据
			excelFmt: (val) => (val ? moment(val).format('YYYY-MM-DD') : '')
		},
		{
			label: '注册资本（万元）',
			prop: 'capital'
		},
		{
			label: '实缴资本（万元）',
			prop: 'paidCapital'
		},
		{
			label: '法定代表人',
			prop: 'legalRepresentative'
		},
		{
			label: '签约相对方是否具有独立的民事行为能力',
			prop: 'isIndependent'
		},
		{
			label: '签约相对方是否具备合同签订主体资格',
			prop: 'isQualification'
		},
		{
			label: '是否被列为重大税收违法失信主体',
			prop: 'isDishonesty'
		},
		{
			label: '业主及实际控制人是否被纳入国家失信被执行人名录',
			prop: 'isEnforcement'
		},
		{
			label: '业主及实际控制人是否存在涉诉案件',
			prop: 'isController'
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
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')} class="op_button_css">
							查看
						</ElButton>
					</div>
				)
			}
		}
	])
	function query() {
		tableRef.value.getList()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.getList(true)
	}
	const { del } = useDelete(ownerApi.delete, query)
	// -----------------------检索部分结束--------------------------
	const processDetailRef = ref()
	async function toEdit(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
