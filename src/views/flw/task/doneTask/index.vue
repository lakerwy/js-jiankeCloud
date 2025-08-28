<template>
	<a-card :bordered="false" :body-style="{ 'padding-bottom': '0px' }" class="mb-2">
		<a-form ref="searchFormRef" name="advanced_search" :model="searchFormState" class="ant-advanced-search-form">
			<a-row :gutter="24">
				<a-col :span="4">
					<a-form-item name="sn" label="流水号">
						<a-input v-model:value="searchFormState.sn" placeholder="请输入流水号" allowClear />
					</a-form-item>
				</a-col>
				<a-col :span="6">
					<a-form-item name="initiatorProcessAbstract" label="摘要">
						<a-input v-model:value="searchFormState.initiatorProcessAbstract" placeholder="请输入摘要" allowClear />
					</a-form-item>
				</a-col>
				<a-col :span="6">
					<a-form-item name="name" label="流程名称">
						<a-input v-model:value="searchFormState.name" placeholder="请输入流程名称" allowClear />
					</a-form-item>
				</a-col>
				<a-col :span="6">
					<a-form-item name="initiatorName" label="发起人">
						<a-input v-model:value="searchFormState.initiatorName" placeholder="请输入发起人" allowClear />
					</a-form-item>
				</a-col>

				<a-col :span="6">
					<a-form-item name="name" label="时间范围">
						<a-range-picker v-model:value="optDate" valueFormat="YYYY-MM-DD" />
					</a-form-item>
				</a-col>
				<a-col :span="6">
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
	</a-card>
	<a-card :bordered="false">
		<s-table
			ref="table"
			:columns="columns"
			:data="loadData"
			:alert="false"
			bordered
			:row-key="(record) => record.id"
			:tool-config="toolConfig"
		>
			<template #bodyCell="{ column, record }">
				<template v-if="column.dataIndex === 'stateText'">
					<a-tag v-if="record.stateCode === 'ACTIVE'" color="#1890FF">{{ record.stateText }}</a-tag>
					<a-tag v-if="record.stateCode === 'SUSPENDED'" color="#FCC02E">{{ record.stateText }}</a-tag>
					<a-tag v-if="record.stateCode === 'COMPLETED'" color="#52C41A">{{ record.stateText }}</a-tag>
					<a-tag v-if="record.stateCode === 'END'" color="#FF5A5A">{{ record.stateText }}</a-tag>
					<a-tag v-if="record.stateCode === 'REVOKE'" color="#BFBFBF">{{ record.stateText }}</a-tag>
					<a-tag v-if="record.stateCode === 'REJECT'" color="#FF4D4F">{{ record.stateText }}</a-tag>
				</template>
				<template v-if="column.dataIndex === 'action'">
					<a v-if="record.stateText == '审批中'" @click="cuiban(record)">催办</a>
					<a-divider v-if="record.stateText == '审批中'" type="vertical" />
					<a @click="detailTaskRef.onOpen(record)">详情</a>
				</template>
			</template>
		</s-table>
		<detail-task ref="detailTaskRef" />
	</a-card>
</template>

<script setup name="flwDoneTask">
	import taskApi from '@/api/flw/taskApi'
	import DetailTask from './taskDetail.vue'
	import { ElMessage, ElMessageBox } from 'element-plus'

	const optDate = ref([])
	const searchFormState = ref({})
	const searchFormRef = ref()
	const table = ref()
	const detailTaskRef = ref()

	const toolConfig = { refresh: true, height: true, columnSetting: false, striped: false }
	const columns = [
		{
			title: '流水号',
			dataIndex: 'sn',
			width: '150px',
			ellipsis: true
		},
		{
			title: '流程名称',
			dataIndex: 'processDefinitionName',
			ellipsis: true,
			width: '100px'
		},
		{
			title: '摘要',
			dataIndex: 'abstractTitle',
			width: '500px',
			ellipsis: true
		},
		{
			title: '办理节点',
			dataIndex: 'doneActivityName',
			ellipsis: true
		},
		{
			title: '发起人',
			dataIndex: 'initiatorName'
		},
		// {
		// 	title: '发起人组织',
		// 	dataIndex: 'initiatorOrgName',
		// 	ellipsis: true
		// },
		// {
		// 	title: '发起人职位',
		// 	dataIndex: 'initiatorPositionName',
		// 	ellipsis: true
		// },
		{
			title: '状态',
			dataIndex: 'stateText',
			width: 80
		},
		{
			title: '发起时间',
			dataIndex: 'initiatorTime',
			ellipsis: true
		},
		{
			title: '办理时间',
			dataIndex: 'doneTime',
			ellipsis: true
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: 100
		}
	]
	const loadData = (parameter) => {
		return taskApi
			.taskDonePage(
				Object.assign(parameter, {
					...searchFormState.value,
					startOptDate: optDate.value.length > 0 ? optDate.value[0] : '',
					endOptDate: optDate.value.length > 0 ? optDate.value[1] : ''
				})
			)
			.then((res) => {
				return res
			})
	}

	// 催办
	const cuiban = async (record) => {
		ElMessageBox.confirm('确定要催办吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await taskApi.urge({ id: record.processInstanceId, comment: '审批催办！' })

				if (ret.code == 200) {
					ElMessage.success('催办成功')
				} else {
					ElMessage.error(ret.msg)
				}
			})
			.catch(() => {})
	}
	// 重置
	const reset = () => {
		searchFormRef.value.resetFields()
		optDate.value = []
		table.value.refresh(true)
	}
</script>
