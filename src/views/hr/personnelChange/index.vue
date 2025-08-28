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
			:queryApi="becomeRegularApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import becomeRegularApi from '@/api/hr/becomeRegularApi'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { processStatus } from '@/utils/constants'

	const form = reactive({
		searchKey: ''
	})
	const tableRef = ref()
	const actionType = ref()
	const formData = ref({})
	const Columuns = ref([
		{
			label: '流水号',
			prop: 'sn',
			width: 140
		},
		{
			label: '姓名',
			prop: 'name',
			width: 140
		},
		{
			label: '部门',
			prop: 'dept',
			width: 140
		},
		{
			label: '职务',
			prop: 'duty',
		},
		{
			label: '入职日期',
			prop: 'hireDate',
		},
		{
			label: '转正时间',
			prop: 'positiveTime',
		},
		{
			label: '毕业院校',
			prop: 'graduateSchool',
		},
		{
			label: '最高学历',
			prop: 'highestEducation',
			width: 140
		},
		{
			label: '专业',
			prop: 'major',
			width: 140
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
			}
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200,
			fixed: 'right',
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
		const ret = await becomeRegularApi.detail({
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
