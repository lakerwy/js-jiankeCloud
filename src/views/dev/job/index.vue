<template>
	<el-form ref="searchFormRef" name="advanced_search" :model="searchFormState" class="ant-advanced-search-form">
		<el-row :gutter="24">
			<el-col :span="6">
				<el-form-item label="关键字" name="searchKey">
					<el-input v-model="searchFormState.searchKey" placeholder="请输入关键字" />
				</el-form-item>
			</el-col>
			<el-col :span="6">
				<el-form-item label="分类" name="category">
					<el-select v-model="searchFormState.category" placeholder="请选择分类">
						<el-option v-for="item in categoryOptions" :key="item.value" :label="item.label" :value="item.value" />
					</el-select>
				</el-form-item>
			</el-col>
			<el-col :span="6">
				<el-form-item label="状态" name="jobStatus">
					<el-select v-model="searchFormState.jobStatus" placeholder="请选择状态">
						<el-option v-for="item in jobStatusOptions" :key="item.value" :label="item.label" :value="item.value"
					/></el-select>
				</el-form-item>
			</el-col>
			<el-col :span="6">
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
	>
		<template #operator class="table-operator">
			<el-space>
				<el-button type="primary" @click="form.onOpen()">
					<template #icon><plus-outlined /></template>
					新增
				</el-button>
				<xn-batch-delete :selectedRowKeys="selectedRowKeys" @batchDelete="deleteBatchJob" />
			</el-space>
		</template>
		<template #bodyCell="{ column, record }">
			<template v-if="column.dataIndex === 'category'">
				{{ $TOOL.dictTypeData('JOB_CATEGORY', record.category) }}
			</template>
			<template v-if="column.dataIndex === 'jobStatus'">
				<el-badge status="processing" v-if="record.jobStatus === 'RUNNING'" />
				<el-badge status="default" v-else />
				{{ $TOOL.dictTypeData('JOB_STATUS', record.jobStatus) }}
			</template>
			<template v-if="column.dataIndex === 'jobStatusUpdate'">
				<el-switch :loading="statusLoading" v-model="record.status" @change="editJobStatus(record)" />
			</template>
			<template v-if="column.dataIndex === 'action'">
				<el-link :underline="false" type="primary" @click="immediatelyRun(record)"> 立即运行 </el-link>
				<el-divider direction="vertical" />

				<el-link :underline="false" type="primary" @click="form.onOpen(record)"> 编辑 </el-link>
				<el-divider direction="vertical" />

				<el-popconfirm title="确定要删除此定时任务吗？" placement="top" @confirm="deleteJob(record)">
					<template #reference><el-link :underline="false" type="danger"> 删除 </el-link></template>
				</el-popconfirm>
			</template>
		</template>
	</s-table>

	<Form ref="form" @successful="table.refresh(true)" />
</template>

<script setup name="devJob">
	import tool from '@/utils/tool'
	import Form from './form.vue'
	import jobApi from '@/api/dev/jobApi'
	let searchFormState = reactive({})
	const searchFormRef = ref()
	const table = ref()
	let form = ref()
	const statusLoading = ref(false)
	const toolConfig = { refresh: true, height: true, columnSetting: false, striped: false }
	const columns = [
		{
			title: '名称',
			dataIndex: 'name'
		},
		{
			title: '任务类名',
			dataIndex: 'actionClass',
			ellipsis: true
		},
		{
			title: '表达式',
			dataIndex: 'cronExpression',
			ellipsis: true
		},
		{
			title: '状态',
			dataIndex: 'jobStatus',
			width: '100px'
		},
		{
			title: '启停',
			dataIndex: 'jobStatusUpdate',
			width: '120px'
		},
		{
			title: '排序',
			dataIndex: 'sortCode',
			sorter: true,
			width: '80px'
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: '220px'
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
		return jobApi.jobPage(Object.assign(parameter, searchFormState)).then((data) => {
			let records = data?.records?.map((item) => {
				item.status = item.jobStatus == 'RUNNING'

				return item
			})

			data.records = records

			return data
		})
	}
	// 重置
	const reset = () => {
		searchFormRef.value.resetFields()
		table.value.refresh(true)
	}
	// 启停
	const editJobStatus = (record) => {
		statusLoading.value = true
		if (record.jobStatus === 'RUNNING') {
			jobApi
				.jobStopJob(record)
				.then(() => {
					table.value.refresh()
				})
				.finally(() => {
					statusLoading.value = false
				})
		} else {
			jobApi
				.jobRunJob(record)
				.then(() => {
					table.value.refresh()
				})
				.finally(() => {
					statusLoading.value = false
				})
		}
	}
	// 立即运行
	const immediatelyRun = (record) => {
		const params = {
			id: record.id
		}
		jobApi.jobRunJobNow(params).then(() => {
			table.value.refresh(true)
		})
	}
	// 删除
	const deleteJob = (record) => {
		let params = [
			{
				id: record.id
			}
		]
		jobApi.jobDelete(params).then(() => {
			table.value.refresh(true)
		})
	}
	// 批量删除
	const deleteBatchJob = (params) => {
		jobApi.jobDelete(params).then(() => {
			table.value.clearRefreshSelected()
		})
	}
	// 分类
	const categoryOptions = tool.dictList('JOB_CATEGORY')
	// 状态
	const jobStatusOptions = tool.dictList('JOB_STATUS')
	console.log('jobStatusOptions', {
		jobStatusOptions: jobStatusOptions,
		categoryOptions: categoryOptions
	})
</script>
