<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
			</el-form-item>
			<JkNewTable
				ref="tableRef"
				v-model="tableList"
				:columns="Columuns"
				:queryApi="valueAllocApi.page"
				:queryParms="form"
				hasPage
				noQuery
			></JkNewTable>
		</el-form>

		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import valueAllocApi from '@/api/output/valueAllocApi'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	const userInfo = ref(tool.data.get('USER_INFO'))

	const form = reactive({
		searchKey: ''
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '合同编号',
			prop: 'contractNo',
			width: 100
		},
		{
			label: '合同名称',
			prop: 'contractName'
		},
		{
			label: '项目类型',
			prop: 'projectType'
		},
		{
			label: '行业分类',
			prop: 'industryClassification'
		},
		{
			label: '建科所占额（元）',
			prop: 'contractAmount'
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
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')}>
							详情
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

	const tableList = ref([])
	// -----------------------抽屉部分--------------------------

	const processDetailRef = ref()
	async function toEdit(row, type) {
		if (row.processInstanceId) {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		} else {
			Swall('warning', '信息错误')
		}
	}

	// -----------------------抽屉部分结束--------------------------
</script>

<style scoped lang="scss"></style>
