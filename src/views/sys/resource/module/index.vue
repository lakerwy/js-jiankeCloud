<template>
	<el-form ref="formRef" name="advanced_search" class="ant-advanced-search-form" style="padding-top: 12px; padding-left: 12px;">
		<el-row :gutter="24">
			<el-col :span="8">
				<el-form-item label="名称关键词" name="searchKey">
					<el-input v-model="searchFormState.searchKey" placeholder="请输入模块名称关键词" />
				</el-form-item>
			</el-col>
			<el-col :span="8">
				<el-button type="primary" @click="table.refresh(true)">查询</el-button>
				<el-button style="margin: 0 8px" @click="reset">重置</el-button>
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
					<template #icon><plus-outlined /></template>
					新增模块
				</el-button>
				<xn-batch-delete :selectedRowKeys="selectedRowKeys" @batchDelete="deleteBatchModule" />
			</el-space>
		</template>
		<template #bodyCell="{ column, record }">
			<template v-if="column.dataIndex === 'icon'">
				<el-tag :color="record.color">
					<component :is="record.icon" />
				</el-tag>
			</template>
			<template v-if="column.dataIndex === 'action'">
				<el-space>
					<el-link :underline="false" type="primary" @click="form.onOpen(record)">{{
						$t('common.editButton')
					}}</el-link>
					<el-divider direction="vertical" />
					<el-popconfirm :title="$t('user.popconfirmDeleteUser')" placement="top" @confirm="deleteModule(record)">
						<template #reference
							><el-link :underline="false" type="danger">
								{{ $t('common.removeButton') }}
							</el-link></template
						>
					</el-popconfirm>
				</el-space>
			</template>
		</template>
	</s-table>

	<Form ref="form" @successful="table.refresh(true)" />
</template>

<script setup name="sysModule">
	import Form from './form.vue'
	import moduleApi from '@/api/sys/resource/moduleApi'
	let searchFormState = reactive({})
	const formRef = ref()
	const table = ref()
	let form = ref()
	const toolConfig = { refresh: true, height: true, columnSetting: false, striped: false }
	const columns = [
		{
			title: '显示名称',
			dataIndex: 'title'
		},
		{
			title: '图标',
			dataIndex: 'icon'
		},
		{
			title: '排序',
			dataIndex: 'sortCode',
			sorter: true
		},
		{
			title: '创建时间',
			dataIndex: 'createTime',
			sorter: true
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: '200px'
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
		return moduleApi.modulePage(Object.assign(parameter, searchFormState)).then((res) => {
			return res
		})
	}
	// 重置
	const reset = () => {
		searchFormState.searchKey = ''
		table.value.refresh(true)
	}
	// 删除
	const deleteModule = (record) => {
		let params = [
			{
				id: record.id
			}
		]
		moduleApi.moduleDelete(params).then(() => {
			table.value.refresh(true)
		})
	}
	// 批量删除
	const deleteBatchModule = (params) => {
		moduleApi.moduleDelete(params).then(() => {
			table.value.clearRefreshSelected()
		})
	}
</script>
