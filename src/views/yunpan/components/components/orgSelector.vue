<template>
	<div class="table-operator" style="margin-bottom: 10px">
		<a-form ref="searchFormRef" name="advanced_search" class="ant-advanced-search-form" :model="searchFormState">
			<a-row :gutter="24">
				<a-col :span="12">
					<a-form-item name="searchKey">
						<a-input v-model:value="searchFormState.searchKey" placeholder="请输入机构名" />
					</a-form-item>
				</a-col>
				<a-col :span="12">
					<a-button type="primary" class="primarySele" @click="loadData()"> 查询 </a-button>
					<a-button class="snowy-buttom-left" @click="() => reset()"> 重置 </a-button>
				</a-col>
			</a-row>
		</a-form>
	</div>
	<div class="org-table">
		<a-table
			ref="table"
			size="small"
			:columns="commons"
			:data-source="tableData"
			:expand-row-by-click="true"
			:loading="pageLoading"
			bordered
			:pagination="false"
		>
			<template #title>
				<span>待选择列表 {{ tableRecordNum }} 条</span>
				<div style="float: right">
					<a-button type="dashed" size="small" @click="addAllPageRecord">添加当前数据</a-button>
				</div>
			</template>
			<template #bodyCell="{ column, record }">
				<template v-if="column.dataIndex === 'category'">
					{{ $TOOL.dictTypeData('ORG_CATEGORY', record.category) }}
				</template>
				<template v-if="column.dataIndex === 'action'">
					<a-button type="dashed" size="small" @click="addRecord(record)">添加</a-button>
				</template>
			</template>
		</a-table>
		<div class="mt-2">
			<a-pagination
				v-if="!isEmpty(tableData)"
				v-model:current="current"
				v-model:page-size="pageSize"
				:total="total"
				size="small"
				showSizeChanger
				@change="paginationChange"
			/>
		</div>
	</div>
</template>

<script setup name="orgSelectorRight">
	import { message } from 'ant-design-vue'
	import { remove, isEmpty } from 'lodash-es'
	import { onMounted } from 'vue'
	// 定义一个函数，用于获取回调函数
	const emit = defineEmits(['getCallBack', 'getAllCallBack'])
	// 主表格common
	const commons = [
		{
			title: '机构名',
			dataIndex: 'name',
			ellipsis: true
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center'
		}
	]
	// 主表格的ref 名称
	const table = ref()
	// 选中表格的ref 名称
	const tableRecordNum = ref()
	const searchFormState = ref({})
	const searchFormRef = ref()
	const pageLoading = ref(false)
	const selectedTableListLoading = ref(false)

	const tableData = ref([])
	// 点击添加后的数据
	const selectedData = ref([])
	const recordIds = ref()
	const props = defineProps(['orgPageApi', 'orgTreeApi', 'checkedOrgListApi'])

	// 分页相关
	const current = ref(0) // 当前页数
	const pageSize = ref(20) // 每页条数
	const total = ref(0) // 数据总数

	// 打开
	onMounted((ids) => {
		recordIds.value = ids
		searchFormState.value.size = pageSize.value
		searchFormState.value.current = current.value
		loadData()
		if (props.checkedOrgListApi) {
			if (isEmpty(recordIds.value)) {
				return
			}
			const param = {
				idList: recordIds.value
			}
			selectedTableListLoading.value = true
			props
				.checkedOrgListApi(param)
				.then((data) => {
					selectedData.value = data
				})
				.finally(() => {
					selectedTableListLoading.value = false
				})
		}
	})
	// 查询主表格数据
	const loadData = () => {
		pageLoading.value = true
		props
			.orgPageApi(searchFormState.value)
			.then((data) => {
				current.value = data.current
				total.value = data.total
				// 重置、赋值
				tableData.value = []
				tableRecordNum.value = 0
				tableData.value = data.records
				if (data.records) {
					tableRecordNum.value = data.records.length
				} else {
					tableRecordNum.value = 0
				}
			})
			.finally(() => {
				pageLoading.value = false
			})
	}
	// pageSize改变回调分页事件
	const paginationChange = (page, pageSize) => {
		searchFormState.value.current = page
		searchFormState.value.size = pageSize
		loadData()
	}
	// 添加记录
	const addRecord = (record) => {
		emit('getCallBack', record)
	}
	// 添加全部
	const addAllPageRecord = () => {
		emit('getAllCallBack', tableData.value)
	}

	// 重置
	const reset = () => {
		delete searchFormState.value.searchKey
		loadData()
	}
	onBeforeUnmount(() => {
		searchFormState.value = {}
		tableRecordNum.value = 0
		tableData.value = []
		current.value = 0
		pageSize.value = 20
		total.value = 0
	})
	defineExpose()
</script>

<style lang="less" scoped>
	.selectorTreeDiv {
		max-height: 500px;
		overflow: auto;
	}
	.cardTag {
		margin-left: 10px;
	}
	.primarySele {
		margin-right: 10px;
	}
	.ant-form-item {
		margin-bottom: 0 !important;
	}
	.org-table {
		overflow: auto;
		max-height: 450px;
	}
</style>
