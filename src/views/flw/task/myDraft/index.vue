<template>
    <a-card :bordered="false" :body-style="{ 'padding-bottom': '0px' }" class="mb-2">
	<div>
		<a-form ref="searchFormRef" name="advanced_search" :model="searchFormState" class="ant-advanced-search-form">
			<a-row :gutter="24">
				<a-col :span="8">
					<a-form-item name="name" label="流程名称">
						<a-input v-model:value="searchFormState.name" placeholder="请输入流程名称" />
					</a-form-item>
				</a-col>
				<a-col :span="8">
					<a-space>
						<a-button type="primary" @click="table.refresh(true)">
							<template #icon><SearchOutlined /></template>
							查询
						</a-button>
						<a-button @click="reset">
							<template #icon><redo-outlined /></template>
							重置
						</a-button>
					</a-space>
				</a-col>
			</a-row>
		</a-form>
		<s-table
			ref="table"
			:columns="columns"
			:data="loadData"
			:alert="options.alert.show"
			bordered
			:row-key="(record) => record.id"
			:tool-config="toolConfig"
			:row-selection="options.rowSelection"
		>
			<template #operator class="table-operator">
				<xn-batch-button
					buttonName="删除"
					buttonDanger
					icon="delete-outlined"
					:selectedRowKeys="selectedRowKeys"
					@batchCallBack="revokeBatchTaskMyDraft"
				/>
			</template>
			<template #bodyCell="{ column, record }">
				<template v-if="column.dataIndex === 'action'">
					<a @click="draftDetail(record)">编辑</a>
					<a-divider type="vertical" />
					<a-popconfirm title="确定要删除此草稿吗？" @confirm="deleteMyDraft(record)" placement="topRight">
						<a-button type="link" danger size="small">删除</a-button>
					</a-popconfirm>
				</template>
			</template>
		</s-table>
	</div>
    </a-card>

	<StartProcess ref="startProcessRef" @successful="table.refresh(true)" />
</template>

<script setup>
	import processMyApi from '@/api/flw/processMyApi'
	import StartProcess from '../newTask/startProcess.vue'

	const searchFormRef = ref(null)
	const startProcessRef = ref(null)
	const searchFormState = ref({})
	const selectedRowKeys = ref([])
	const toolConfig = { refresh: true, height: true, columnSetting: false, striped: false }
	const table = ref()
	// 列表选择配置
	const options = {
		alert: {
			show: false,
			clear: () => {
				selectedRowKeys.value = ref([])
			}
		},
		rowSelection: {
			onChange: (selectedRowKey, selectedRows) => {
				selectedRowKeys.value = selectedRowKey
			}
		}
	}
	const loadData = (parameter) => {
		return processMyApi.processMyDraftPage(Object.assign(parameter, searchFormState.value)).then((data) => {
			return data
		})
	}
	const columns = [
		{
			title: '流程名称',
			dataIndex: 'title',
			ellipsis: true
		},
		{
			title: '创建时间',
			dataIndex: 'createTime',
			ellipsis: true
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: 120
		}
	]
	// 重置
	const reset = () => {
		searchFormRef.value.resetFields()
		table.value.refresh(true)
	}
	// 删除
	const deleteMyDraft = (record) => {
		let params = [
			{
				id: record.id
			}
		]
		processMyApi.processDeleteDraft(params).then(() => {
			table.value.refresh(true)
		})
	}
	// 批量删除
	const revokeBatchTaskMyDraft = (value) => {
		processMyApi.processDeleteDraft(value).then(() => {
			table.value.clearRefreshSelected()
		})
	}
	// 查询详情
	const draftDetail = (record) => {
		// 获取详情
		const param = {
			id: record.id
		}
		processMyApi.processDraftDetail(param).then((data) => {
			// 这里设置打开窗口编辑草稿的id为模型id，因为要跟新发起一样
			// data.id = data.modelId
			startProcessRef.value.onOpen(data, 'DRAFT')
		})
	}
</script>

<style lang="scss" scoped></style>
