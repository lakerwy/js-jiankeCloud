<template>
	<div class="myTable">
		<div v-if="hasToExcel" style="float: right; margin: 0 0 5px 0">
			<!--			<sync-outlined class="iconClass mr-3" @click="getList(true)" />-->
			<download-outlined class="iconClass" @click="toExcel()" />
		</div>
		<el-table
			v-show="showTable"
			ref="tableRef"
			:span-method="objectSpanMethod"
			v-bind="$attrs"
			:data="tableList"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			border
			v-loading="loading"
			@selection-change="handleSelectionChange"
		>
			<ElColumn v-for="(column, index) in columns" :key="index" v-bind="column"></ElColumn>
			<template v-if="isAddColumn">
				<el-table-column align="center" width="70" fixed="right">
					<template #header>
						<el-button :disabled="addComputedConfig.disabled" type="primary" size="small" @click="addPay()"
							>添加</el-button
						>
					</template>
					<template #default="scope">
						<el-button
							:disabled="addComputedConfig.disabled || scope.row.noCanEdit"
							type="danger"
							size="small"
							@click="delPayment(scope.$index)"
							>删除</el-button
						>
					</template>
				</el-table-column>
			</template>
		</el-table>
		<slot name="tableFooter"></slot>
		<el-pagination
			v-if="hasPage"
			:total="pageParams.total"
			:page-size="pageParams.size"
			:current-page="pageParams.current"
			layout="total, prev, pager,jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
	</div>
</template>
<script setup lang="jsx">
	import { nextTick, onMounted } from 'vue'
	import moment from 'moment'
	import { ElMapExportTable } from 'table-excel'
	import SnowflakeId from 'snowflake-id'
	import { ElMessage } from 'element-plus'
	import tool from '@/utils/tool'
	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})

	//新增列表项默认配置
	const props = defineProps({
		// queryApi为请求表格数据接口，queryApi没传时表格数据接口为v-model的数据
		queryApi: Function,
		// queryParms请求参数
		queryParms: {
			type: Object,
			default: () => ({})
		},
		modelValue: {
			type: Array,
			default: () => []
		},
		// table 多选
		selectedIds: {
			type: Array,
			default: () => []
		},
		// 表格列
		columns: {
			type: Array,
			required: true,
			default: () => [
				// {
				// 	notExport: true, //不导出当前列
				// 	excelFmt: () => {} //格式化当前列导出的数据
				// }
			]
		},
		// 是否有分页
		hasPage: {
			type: Boolean,
			default: false
		},
		// 分页参数size
		pageSize: {
			type: Number,
			default: 10
		},
		// 是否有导出
		hasToExcel: {
			type: Boolean,
			default: false
		},
		//是否可以新增列表项
		isAddColumn: {
			type: Boolean,
			default: false
		},
		//新增列表项默认配置,默认使用下面defaultAddConfig配置
		addConfig: {
			type: Object,
			default: () => ({})
		},
		headerWidthObj: Object,
		isLoading: {
			type: Boolean,
			default: false
		},
		showTable: {
			type: Boolean,
			default: true
		},
		noQuery: {
			type: Boolean,
			default: false
		},
		// 是否合并行
		isSpanMethod: {
			type: Boolean,
			default: false
		},
		spanProps: {
			type: Array,
			default: () => []
		}
	})

	const tableList = ref([])
	/*----新增和删除table项----*/
	//新增列表项默认配置
	const defaultAddConfig = {
		idFlag: true,
		isSaveOne: false,
		disabled: false,
		tableObj: {}
	}
	const addComputedConfig = computed(() => {
		return Object.assign(defaultAddConfig, props.addConfig)
	})
	const emit = defineEmits(['update:modelValue', 'update:selectedIds'])
	watch(
		() => props.modelValue,
		(newValue, oldValue) => {
			if (!props.queryApi) {
				if (newValue) {
					nextTick(() => {
						tableList.value = newValue
					})
				} else {
					tableList.value = []
				}
			}
		},
		{
			deep: true,
			immediate: true
		}
	)
	function addPay() {
		nextTick(() => {
			let idStr = addComputedConfig.value.idFlag ? snowflake.generate() : undefined
			tableList.value.push({
				id: idStr,
				...addComputedConfig.value.tableObj
			})
			emit('update:modelValue', tableList.value)
		})
	}
	function delPayment(index) {
		nextTick(() => {
			if (addComputedConfig.value.isSaveOne && tableList.value.length == 1) {
				return ElMessage.warning('至少保留一条')
			}
			tableList.value.splice(index, 1)
			emit('update:modelValue', tableList.value)
		})
	}

	// 多选
	function handleSelectionChange(val) {
		let ids = val.map((item) => ({ id: item.id }))
		emit('update:selectedIds', ids)
	}
	/*-----业务-----*/
	const { columns } = toRefs(props)
	const RenderDom = (props) => {
		return props.render(h)
	}
	const slots = useSlots()
	const ElColumn = (props, { attrs }) => {
		const renderContent = () => {
			const temp = {}
			// 处理子列
			if (attrs.child?.length) {
				temp.default = () => attrs.child.map((childColumn, idx) => <ElColumn key={idx} {...childColumn} />)
			}
			// 处理自定义渲染
			if (attrs.render) {
				temp.default = (scope) => <RenderDom render={(h) => attrs.render(h, scope)} />
			}
			// 处理slot名为attrs.prop的插槽
			if (slots[attrs.prop]) {
				temp.default = (scope) => slots[attrs.prop](scope)
			}
			return temp
		}
		return !attrs.hidden ? <el-table-column {...attrs}>{renderContent()}</el-table-column> : null
	}
	const tableRef = ref(null)
	const pageParams = reactive({
		current: 1,
		size: 10,
		total: 0
	})
	// eslint-disable-next-line vue/no-setup-props-destructure
	if (props.pageSize) pageParams.size = props.pageSize
	const loading = ref(false)
	async function getList(isFirstCurrent) {
		if (props.isLoading) {
			loading.value = true
		}
		// 第一页开始查询
		if (isFirstCurrent) {
			pageParams.current = 1
		}

		let params = {
			...props.queryParms
		}
		if (props.hasPage) {
			params.current = pageParams.current
			params.size = pageParams.size
		}

		const ret = await props.queryApi(params)

		loading.value = false
		if (ret.code == 200) {
			if (ret.data?.records) {
				tableList.value = ret.data.records
				if (props.hasPage) pageParams.total = ret.data.total
			} else {
				tableList.value = ret.data
			}

			emit('update:modelValue', tableList.value)
		} else if (ret?.records?.length) {
			// 流程接口返回值没有 code
			tableList.value = ret.records
			if (props.hasPage) pageParams.total = ret.total
			emit('update:modelValue', tableList.value)
		} else {
			tableList.value = []
			pageParams.total = 0
			emit('update:modelValue', tableList.value)
			return []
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
	const toExcel = async (filename) => {
		let columnExcel = columns.value.filter((item) => item.excelFmt)
		let excelList = []
		let tempData = []
		if (props.queryApi && props.hasPage) {
			let params = { ...props.queryParms }
			params.size = 100000

			const ret = await props.queryApi(params)
			tempData = ret.data.records
		} else {
			tempData = tableList.value
		}
		excelList = tempData.map((item) => {
			let temp = {
				...item
			}
			if (columnExcel?.length > 0) {
				columnExcel.forEach((col) => {
					if (temp[col.prop]) temp[col.prop] = col.excelFmt(temp[col.prop], temp)
				})
			}

			return temp
		})
		// 格式化表头
		const Columuns = convertColumns(columns.value)
		let insParams = {
			column: Columuns,
			data: excelList,
			setColumnStyle({ columnIndex }) {
				if (props.headerWidthObj && props.headerWidthObj[columnIndex])
					return { width: props.headerWidthObj[columnIndex] }
			},
			childrenKey: 'child'
		}
		// 是否设置表头文件名
		if (filename) {
			const size = tool.flattenAndCount(columns.value)
			insParams.setInsertHeader = ({ sheetIndex }) => {
				return {
					cells: [
						{
							row: 0,
							col: 0,
							rowspan: 2,
							colspan: size,
							text: filename,
							style: {
								font: {
									size: 16, // 字体大小
									bold: true, // 字体加粗
									italic: true, // 字体倾斜
									color: { argb: 'FF000000' } // 字体颜色
								}
							}
						}
					]
				}
			}
		}

		let name = filename || 'Excel'
		const instance = new ElMapExportTable(insParams)

		instance.download(`${name}-${moment().format('YYYYMMDD')}`)
	}

	function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
		//定义需要合并的列字段，有哪些列需要合并，就自定义添加字段即可
		// 判断只合并定义字段的列数据
		if (props.isSpanMethod && props.spanProps?.length) {
			if (row[column.property] && props.spanProps.includes(column.property)) {
				return tool.calculateRowspan(row, rowIndex, column.property, tableList.value)
			}
		}
	}
	onMounted(() => {
		if (props.queryApi && !props.noQuery) getList()
	})
	defineExpose({
		getList,
		toExcel
	})
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.iconClass {
		font-size: 22px;
		cursor: pointer;
	}
	.el-pagination {
		float: none;
		justify-content: flex-end;
	}
</style>
