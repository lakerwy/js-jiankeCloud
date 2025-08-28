<template>
	<div>
		<div v-if="props.isToExcel" style="float: right; margin: 0 0 5px 0">
			<sync-outlined class="iconClass mr-3" @click="refresh()" />
			<download-outlined class="iconClass" @click="toExcel(props.columns)" />
		</div>
		<el-table
			ref="tableRef"
			v-bind="$attrs"
			:data="tableList"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			border
			:key="isKey ? Math.random() : ''"
		>
			<el-table-column v-if="props.isSelect" type="selection" width="40" align="center" fixed="left" />
			<el-table-column
				v-if="props.isSerial"
				label="序号"
				type="index"
				:width="$attrs.size == 'small' ? 50 : 60"
				align="center"
				fixed
			></el-table-column>
			<template v-for="column in tableColumns" :key="column">
				<el-table-column v-bind="column">
					<template v-if="column.child && column.child.length > 0">
						<Ecolumn v-for="childColumn in column.child" v-bind="childColumn"> </Ecolumn>
					</template>
					<template #default="scope" v-if="column.render">
						<render-dom :render="(h) => column.render(h, scope)"></render-dom>
					</template>
					<template #default="scope" v-else-if="!!$slots[column.prop]">
						<slot :name="column.prop" v-bind="scope" />
					</template>
				</el-table-column>
			</template>
			<slot />
		</el-table>
		<el-pagination
			v-if="props.isPageable"
			:total="pageParams.total"
			:page-size="pageParams.size"
			:current-page="pageParams.current"
			layout="total, prev, pager,jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
	</div>
</template>
<script setup>
	import { onMounted } from 'vue'
	import moment from 'moment'
	import { ElMapExportTable } from 'table-excel'
	import Ecolumn from './Ecolumn.vue'
	const tableRef = ref()
	const RenderDom = defineComponent({
		props: {
			render: Function
		},
		render(props) {
			// Vue 3的render函数只接受一个参数，其中包含props、slots、attrs等
			return props.render(h)
		}
	})
	const props = defineProps({
		columns: {
			type: Array,
			required: true,
			default: () => []
		},
		isSerial: {
			type: Boolean,
			default: true
		},
		isSelect: {
			type: Boolean,
			default: false
		},
		isPageable: {
			type: Boolean,
			default: true
		},
		isToExcel: {
			type: Boolean,
			default: true
		},
		isKey: {
			type: Boolean,
			default: false
		},
		loadData: {
			type: Function,
			default: () => {}
		},

		jkConfig: {
			type: Object,
			default: () => {
				return {
					// 初始化page参数
					initParam: {
						size: 10,
						page: 1,
						total: 0
					}
				}
			}
		}
	})
	const pageParams = reactive({
		current: 1,
		size: props.jkConfig?.initParam?.size || 10,
		total: props.jkConfig?.initParam?.total || 0
	})
	const tableColumns = reactive(props.columns)

	const tableList = ref([])
	async function getList() {
		const ret = await props.loadData(pageParams)
		if (ret && ret.records) {
			tableList.value = ret.records
			pageParams.total = ret.total
		} else {
			tableList.value = ret
		}
	}
	function sizeChange(e) {
		pageParams.current = 1
		pageParams.size = e
		getList()
	}
	function pageChange(e) {
		pageParams.current = e
		getList()
	}
	function refresh(isFirstCurrent) {
		if (isFirstCurrent) {
			pageParams.current = 1
		}
		getList()
	}
	function convertColumns(columns) {
		if (!columns || !Array.isArray(columns)) {
			return []
		}

		return columns.reduce((acc, column) => {
			if (!column || column.notExport === true) {
				return acc // 如果column不存在或者notExport为true，直接返回当前累积的结果acc
			}

			const newColumn = { ...column }

			if (newColumn.label) {
				newColumn.title = newColumn.label
				delete newColumn.label
			}
			if (newColumn.prop) {
				newColumn.dataIndex = newColumn.prop
				delete newColumn.prop
			}

			if (newColumn.child && newColumn.child.length > 0) {
				newColumn.child = convertColumns(newColumn.child)
			}

			acc.push(newColumn)
			return acc
		}, [])
	}

	const toExcel = async (columns) => {
		let excelList = []
		const ret = await props.loadData({})
		excelList = ret.records || ret
		// 格式化表头
		const Columuns = convertColumns(columns)
		const instance = new ElMapExportTable({ column: Columuns, data: excelList, childrenKey: 'child' })
		instance.download(`Excel-${moment().format('YYYYMMDD')}`)
	}

	onMounted(() => {})

	defineExpose({
		element: tableRef,
		tableList,
		refresh
	})
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';

	.iconClass {
		font-size: 22px;
		cursor: pointer;
	}
</style>
