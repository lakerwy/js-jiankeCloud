<template>
	<div class="app-container style-fmt">
		<el-form inline size="default">
			<el-form-item v-if="props.jkConfig.isSearch">
				<el-input placeholder="请输入关键词" v-model="searchKey"></el-input>
			</el-form-item>
			<el-form-item v-if="props.jkConfig.isSearch">
				<el-button type="primary" @click="search(searchKey)">查询</el-button>
				<el-button @click="handleReset">重置</el-button>
			</el-form-item>
			<slot name="tableHeader"> </slot>
			<el-form-item v-if="props.jkConfig.isToExcel" style="float: right; margin-right: 0px">
				<el-button type="primary" plain @click="toExcel(props.columns, props.handleExcellData)">导出Excel</el-button>
			</el-form-item>
		</el-form>
		<el-table
			ref="tableRef"
			v-bind="$attrs"
			:data="processTableData"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			border
		>
			<slot />
			<template v-for="column in tableColumns" :key="column">
				<el-table-column v-bind="column">
					<template #default="scope" v-if="!!$slots[column.prop]">
						<slot :name="column.prop" v-bind="scope" />
					</template>
					<template #header="scope" v-if="!!$slots[column.prop + 'Header']">
						<slot :name="column.prop + 'Header'" v-bind="scope" />
					</template>
				</el-table-column>
			</template>
			<!-- 插入表格最后一行之后的插槽 -->
			<template #append>
				<slot name="append" />
			</template>
		</el-table>
		<el-pagination
			v-if="props.jkConfig.isPageable"
			:total="state.pageParams.total"
			:page-size="state.pageParams.size"
			:current-page="state.pageParams.page"
			layout="total, prev, pager,jumper, next, sizes"
			@size-change="handleSizeChange"
			@current-change="handleCurrentChange"
		/>
	</div>
</template>
<script setup>
	import { onMounted } from 'vue'
	import useTable from './hooks/useTableData'
	const tableRef = ref()
	const props = defineProps({
		columns: {
			type: Array,
			required: true,
			default: () => []
		},
		// page的api
		requestApi: {
			type: Function,
			default: () => {}
		},
		// 处理table的数据
		handlePageData: {
			type: Function
		},
		// 错误处理
		handlePageError: {
			type: Function,
			default: (error) => {
				console.error(error)
				return
			}
		},
		// 对导出的数据进行处理
		handleExcellData: {
			type: Function
		},

		jkConfig: {
			type: Object,
			default: () => {
				return {
					// 初始化page参数
					initParam,
					// 是否显示分页
					isPageable: true,
					// 是否显示导出按钮
					isToExcel: false,
					// 是否显示搜索框
					isSearch: false,
					// 搜索重置 初始参数 一般为空
					initSearchParam
				}
			}
		}
	})

	const tableColumns = reactive(props.columns)
	const searchKey = ref('')
	const { state, search, reset, getTableList, handleSizeChange, handleCurrentChange, toExcel } = useTable(
		props.requestApi,
		props.jkConfig.initParam,
		props.handlePageData,
		props.handlePageError
	)

	onMounted(() => {
		getTableList()
	})

	const handleReset = () => {
		searchKey.value = ''
		reset(props.jkConfig.initSearchParam)
	}
	// 处理表格数据
	const processTableData = computed(() => {
		return state.tableData
	})
	defineExpose({
		element: tableRef,
		getTableList,
		search,
		reset,
		handleSizeChange,
		handleCurrentChange
	})
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
