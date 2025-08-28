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
		<!-- :headerWidthObj="{ 16: 30, 17: 30, 20: 30, 21: 30 }" -->
		<JkNewTable ref="tableRef" :columns="ColumunsLog" :queryApi="getLogPage" :queryParms="form" hasPage></JkNewTable>
	</div>
</template>

<script setup lang="jsx">
	import { getLogPage } from '@/api/webapp'
	import { fieldDict } from './constant'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	const userDictionary = tool.data.get('userDictionary')

	const ColumunsLog = [
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '姓名',

			render: (h, scope) => {
				return scope.row?.userId?.split(',')?.map((item) => {
					return <ElTag style="margin-right: 6px; margin-bottom: 10px">{userDictionary[item]?.name}</ElTag>
				})
			},
			width: 180
		},
		{
			label: '事项',
			prop: 'name',
			width: 120
		},
		{
			label: '操作类型',
			prop: 'category',
			width: 100
		},
		{
			label: '处理时间',
			prop: 'createTime',
			width: 100
		},
		{
			label: '处理人',
			prop: 'opUser',
			width: 100
		},
		{
			label: '所属年月',
			prop: 'yearMonth',
			width: 100
		},
		{
			label: '数据变化记录',
			prop: 'updateJson',
			render: (h, scope) => {
				let updatedFields = []
				if (scope.row.updateJson) {
					let updateJson = JSON.parse(scope.row.updateJson)
					updatedFields = updateJson?.updatedFields || []
				}
				return scope.row.category == '添加'
					? '添加一条考勤记录'
					: updatedFields?.map((item) => {
							return (
								<ElTag style="margin-right: 10px; margin-bottom: 10px">
									{fieldDict[item.fieldName]} <span style="margin-left: 6px;color: gray">{item.originalValue} </span> ->
									<span style="color: #67c23a">{item.updatedValue}</span>
								</ElTag>
							)
					  })
			}
		}
		// {
		// 	label: '请求参数',
		// 	prop: 'paramJson'
		// }
	]
	// -----------------------检索部分--------------------------

	const form = reactive({
		searchKey: '',
		name: '员工月度考勤(钉钉)'
	})

	const tableRef = ref()

	function query() {
		tableRef.value.getList()
	}
	function reset() {
		form.searchKey = ''
		tableRef.value.getList(true)
	}

	// -----------------------检索部分结束--------------------------

	// -----------------------抽屉部分--------------------------

	onBeforeMount(() => {
		nextTick(async () => {
			query()
		})
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
