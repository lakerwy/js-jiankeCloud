<template>
	<el-form ref="searchFormRef" name="advanced_search" :model="searchFormState" class="ant-advanced-search-form"  style="padding-top: 12px; padding-left: 12px;">
		<el-row :gutter="24">
			<el-col :span="8">
				<el-form-item label="名称关键词" name="searchKey">
					<el-input v-model="searchFormState.searchKey" placeholder="请输入名称关键词" />
				</el-form-item>
			</el-col>
			<el-col :span="8">
				<el-form-item label="分类" name="category">
					<el-select v-model="searchFormState.category" placeholder="请选择分类">
						<el-option
							v-for="item in categoryOptions"
							:key="item.value"
							:value="item.value"
							:label="item.label"
						></el-option>
					</el-select>
				</el-form-item>
			</el-col>
			<el-col :span="8">
				<el-space>
					<el-button type="primary" @click="table.refresh(true)">
						<template #icon><SearchOutlined /></template>
						查询
					</el-button>
					<el-button @click="reset">
						<template #icon><redo-outlined /></template>
						重置
					</el-button>
				</el-space>
			</el-col>
		</el-row>
	</el-form>

	<s-table
		ref="table"
		:columns="columns"
		:data="loadData"
		:alert="options.alert.show"
		bordered
		:row-key="(record) => record.id"
		:tool-config="toolConfig"
		:row-selection="options.rowSelection"
		style="padding-left: 12px;"
	>
		<template #operator class="table-operator">
			<el-space>
				<el-button type="primary" @click="form.onOpen()">
					<template #icon>
						<plus-outlined />
					</template>
					<span>新增</span>
				</el-button>
				<xn-batch-delete :selectedRowKeys="selectedRowKeys" @batchDelete="deleteBatchTemplateSn" />
			</el-space>
		</template>
		<template #bodyCell="{ column, record }">
			<template v-if="column.dataIndex === 'category'">
				{{ $TOOL.dictTypeData('TEMPLATE_SN_CATEGORY', record.category) }}
			</template>
			<template v-if="column.dataIndex === 'previewValue'">
				<ellipsis :length="10" tooltip>
					{{ record.previewValue }}
				</ellipsis>
			</template>
			<template v-if="column.dataIndex === 'action'">
				<el-space>
					<a @click="form.onOpen(record)">编辑</a>
					<el-divider direction="vertical" />

					<el-popconfirm title="确定要删除此流水号模板吗？" placement="top" @confirm="flwTemplateSn(record)">
						<template #reference><el-link :underline="false" type="danger"> 删除 </el-link></template>
					</el-popconfirm>
				</el-space>
			</template>
		</template>
	</s-table>

	<Form ref="form" @successful="table.refresh(true)" />
</template>

<script setup name="flwTemplateSn">
	import tool from '@/utils/tool'
	import Form from './form.vue'
	import templateSnApi from '@/api/flw/templateSnApi'
	let searchFormState = reactive({})
	const searchFormRef = ref()
	const table = ref()
	let form = ref()
	const toolConfig = { refresh: true, height: true, columnSetting: false, striped: false }
	const columns = [
		{
			title: '名称',
			dataIndex: 'name',
			ellipsis: true
		},
		{
			title: '分类',
			dataIndex: 'category'
		},
		{
			title: '年月格式',
			dataIndex: 'dateFormat',
			ellipsis: true
		},
		{
			title: '前缀',
			dataIndex: 'prefix'
		},
		{
			title: '显示值',
			dataIndex: 'previewValue'
		},
		{
			title: '后缀位数',
			dataIndex: 'suffixDigits'
		},
		{
			title: '后缀初始值',
			dataIndex: 'suffixInitialValue'
		},
		{
			title: '后缀增量',
			dataIndex: 'suffixIncrementalValue'
		},
		{
			title: '排序',
			dataIndex: 'sortCode',
			sorter: true
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: '150px'
		}
	]
	let selectedRowKeys = ref([])
	// 列表选择配置
	const options = {
		alert: {
			show: false,
			clear: () => {
				selectedRowKeys = ref([])
			}
		},
		rowSelection: {
			onChange: (selectedRowKey, selectedRows) => {
				selectedRowKeys.value = selectedRowKey
			}
		}
	}
	const loadData = (parameter) => {
		return templateSnApi.templateSnPage(Object.assign(parameter, searchFormState)).then((res) => {
			return res
		})
	}
	// 重置
	const reset = () => {
		searchFormState.searchKey = ''
		searchFormState.category = ''
		table.value.refresh(true)
	}
	// 删除
	const flwTemplateSn = (record) => {
		let params = [
			{
				id: record.id
			}
		]
		templateSnApi.templateSnDelete(params).then(() => {
			table.value.refresh(true)
		})
	}
	// 批量删除
	const deleteBatchTemplateSn = (params) => {
		templateSnApi.templateSnDelete(params).then(() => {
			table.value.clearRefreshSelected()
		})
	}
	// 分类
	const categoryOptions = tool.dictList('TEMPLATE_SN_CATEGORY')

</script>
