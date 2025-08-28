<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input v-model="form.searchKey" placeholder="搜合同名称、合同编号"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="valueAllocApi.page"
			:queryParms="form"
			hasPage
		></JkNewTable>

		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import valueAllocApi from '@/api/output/valueAllocApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { processStatus } from '@/utils/constants'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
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
			label: '合同编号',
			prop: 'contractNo',
			width: 140
		},
		{
			label: '合同名称',
			prop: 'contractName'
		},
		{
			label: '项目类型',
			prop: 'projectType',
			width: 100
		},
		{
			label: '行业分类',
			prop: 'industryClassification'
		},
		{
			label: '建科所占额（元）',
			prop: 'contractAmount',
			width: 140
		},
		{
			label: '备注',
			prop: 'memo'
		},
		{
			label: '状态',
			width: 100,
			render: (h, scope) => {
				return (
					<div>
						<ElTag type={scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'}>
							{scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'}
						</ElTag>
					</div>
				)
			}
		},
		{
			label: '操作',
			width: 100,
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'edit')}>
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
	const { del } = useDelete(valueAllocApi.delete, query)

	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------

	const formData = ref({})
	const processDetailRef = ref()
	async function toEdit(row, type) {
		if (row.processInstanceId) {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		} else {
			Swall('warning', '信息错误')
		}
	}

	function resetInfo() {
		formData.value = {}
	}
	// -----------------------抽屉部分结束--------------------------
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
