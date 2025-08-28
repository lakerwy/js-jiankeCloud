<template>
	<div>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="myProjectApi.getSubListByPrjId"
			:queryParms="form"
		></JkNewTable>
		<SubListDialog ref="subListDialogRef" @success="query" />
	</div>
</template>

<script setup lang="jsx">
	import SubListDialog from '../component/SubListDialog.vue'
	import { processStatus } from '@/utils/constants'
	import myProjectApi from '@/api/projectLedger/myProjectApi'

	const detailId = inject('detailId')
	const form = reactive({
		porProjectId: detailId.value
	})
	const tableRef = ref()
	function query() {
		nextTick(() => {
			tableRef.value.getList()
		})
	}
	const Columuns = ref([
		{
			label: '分包合同编号',
			prop: 'contractNo'
		},
		{
			label: '甲方',
			prop: 'firstparty'
		},
		{
			label: '乙方',
			prop: 'counterparty'
		},
		{
			label: '分包类型',
			prop: 'subType'
		},
		{
			label: '合同金额（元）',
			prop: 'contractAmount'
		},
		{
			label: '责任部门',
			prop: 'companyOrDepartment'
		},
		{
			label: '责任人',
			prop: 'owner'
		},
		{
			label: '合同盖章日期',
			prop: 'sealDate'
		},
		{
			label: '归档日期',
			prop: 'filingDate'
		},
		{
			label: '原件归档',
			prop: 'isFiling'
		},
		{
			label: '审批状态',
			prop: 'status',
			width: 90,
			render: (h, scope) => {
				return (
					<el-tag type={scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'}>
						{scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'}
					</el-tag>
				)
			},
			excelFmt: (val) => {
				return processStatusFmt[val] || '审核中'
			}
		},
		{
			label: '操作',
			prop: 'controls',
			width: 100,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toDetail(scope.row, 'see')}>
							查看
						</ElButton>
					</div>
				)
			}
		}
	])
	// -----------------------抽屉部分--------------------------
	const subListDialogRef = ref()
	async function toDetail(row, type) {
		subListDialogRef.value.open(row, type)
	}
	// -----------------------抽屉部分结束--------------------------
</script>

<style scoped lang="scss"></style>
