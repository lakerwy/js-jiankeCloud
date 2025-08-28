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
			:queryApi="onlineCodeApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
	</div>
</template>

<script setup lang="jsx">
	import onlineCodeApi from '@/api/node/onlineCode/onlineCodeApi'
	import { useDelete } from '@/utils/hooks/useDelete'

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
			label: '姓名',
			prop: 'name'
		},
		{
			label: '电话',
			prop: 'phone'
		},
		{
			label: '单位',
			prop: 'unit'
		},
		{
			label: '来访时间',
			prop: 'createTime',
			formatter: (row) => (row.createTime ? moment(row.createTime).format('YYYY-MM-DD HH:mm:ss') : '')
		},
		{
			label: '来访事由',
			prop: 'reason'
		},
		{
			label: '接待人员',
			prop: 'person'
		},
		{
			label: '备注',
			prop: 'memo'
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
						<ElButton size="small" type="danger" onClick={() => del(scope.row.id)} class="op_button_css">
							删除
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
	const { del } = useDelete(onlineCodeApi.delete, query)
	// -----------------------检索部分结束--------------------------
	const processDetailRef = ref()
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
