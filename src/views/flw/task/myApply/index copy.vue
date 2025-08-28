<template>
	<a-card :bordered="false" :body-style="{ 'padding-bottom': '0px' }" class="mb-2">
		<a-form ref="searchFormRef" name="advanced_search" :model="searchFormState" class="ant-advanced-search-form">
			<a-row :gutter="24">
				<a-col :span="4">
					<a-form-item name="sn" label="流水号">
						<a-input v-model:value="searchFormState.sn" placeholder="请输入流水号" />
					</a-form-item>
				</a-col>
				<a-col :span="6">
					<a-form-item name="initiatorProcessAbstract" label="摘要">
						<a-input v-model:value="searchFormState.initiatorProcessAbstract" placeholder="请输入摘要" />
					</a-form-item>
				</a-col>
				<a-col :span="6">
					<a-form-item name="name" label="流程名称">
						<a-input v-model:value="searchFormState.name" placeholder="请输入流程名称" />
					</a-form-item>
				</a-col>

				<a-col :span="6">
					<el-form-item name="stateCode" label="流程状态">
						<el-select v-model="searchFormState.stateCode" allowClear placeholder="请选择">
							<el-option value="ACTIVE" label="审批中"></el-option>
							<el-option value="SUSPENDED" label="已挂起"></el-option>
							<el-option value="COMPLETED" label="已完成"></el-option>
							<el-option value="END" label="已终止"></el-option>
							<el-option value="REVOKE" label="已撤回"></el-option>
							<el-option value="REJECT" label="已拒绝"></el-option>
						</el-select>
					</el-form-item>
				</a-col>
			</a-row>

			<a-row :gutter="24">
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
				</a-col></a-row
			>
		</a-form>
	</a-card>
	<a-card :bordered="false">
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
					buttonName="撤回"
					buttonDanger
					icon="rollback-outlined"
					:selectedRowKeys="selectedRowKeys"
					@batchCallBack="revokeBatchTaskMyApply"
				/>
			</template>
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
					<a @click="cuiban(record)" v-if="record.stateText == '审批中'">催办</a>
					<a-divider type="vertical" v-if="record.stateText == '审批中'" />
					<a @click="taskDetailRef.onOpen(record)">详情</a>
					<a-divider type="vertical" v-if="record.stateText !== '审批中'" />
					<a v-if="record.stateText !== '审批中'" @click="reStart(record)">重新发起</a>
					<a-divider type="vertical" v-if="record.state === '运行中'" />
					<a-popconfirm title="确定要撤回流程吗？" @confirm="revokeProcess(record)">
						<a-button type="link" danger size="small" v-if="record.state === '运行中'">撤回</a-button>
					</a-popconfirm>
				</template>
			</template>
		</s-table>
	</a-card>
	<task-detail ref="taskDetailRef" />
	<startProcess ref="startProcessRef" @startSuccess="table.refresh(true)" />
</template>

<script setup name="flwMyApply">
	import processMyApi from '@/api/flw/processMyApi'
	import taskApi from '@/api/flw/taskApi'
	import TaskDetail from './taskDetail.vue'
	import { ElMessage, ElMessageBox } from 'element-plus'

	let searchFormState = reactive({})
	const searchFormRef = ref()
	const table = ref()
	const taskDetailRef = ref()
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
			title: '当前节点',
			dataIndex: 'currentActivityNames',
			ellipsis: true,
			width: '120px'
		},
		{
			title: '下一节点',
			dataIndex: 'nextActivityNames',
			ellipsis: true,
			width: '120px'
		},
		{
			title: '状态',
			dataIndex: 'stateText',
			width: 80
		},
		{
			title: '发起时间',
			dataIndex: 'startTime',
			width: '150px',
			ellipsis: true
		},
		{
			title: '结束时间',
			dataIndex: 'endTime',
			width: '150px',
			ellipsis: true
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: 150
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
		return processMyApi.processMyPage(Object.assign(parameter, searchFormState)).then((res) => {
			return res
		})
	}
	// 重置
	const reset = () => {
		searchFormState.stateCode = ''
		searchFormRef.value.resetFields()
		table.value.refresh(true)
	}
	// 撤回
	const revokeProcess = (record) => {
		let params = [
			{
				id: record.id
			}
		]
		processMyApi.processRevoke(params).then(() => {
			table.value.refresh(true)
		})
	}

	// 批量撤回
	const revokeBatchTaskMyApply = (value) => {
		processMyApi.processRevoke(value).then(() => {
			table.value.clearRefreshSelected()
		})
	}
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import processApi from '@/api/flw/processApi'
	import { Swall } from '@/utils/common'
	import SnowflakeId from 'snowflake-id'
	import tool from '@/utils/tool'
	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})
	function reStart(record) {
		const param = {
			id: record.id
		}

		processApi.processDetail(param).then((data) => {
			let initiatorData = JSON.parse(data.initiatorDataJson)
			initiatorData.id = null
			// if (initiatorData.paramList && initiatorData.paramList.length > 0) {
			// 	initiatorData.paramList.forEach((v) => {
			// 		v.id = snowflake.generate()
			// 	})
			// }
			// if (initiatorData.flwParamList && initiatorData.flwParamList.length > 0) {
			// 	initiatorData.flwParamList.forEach((v) => {
			// 		v.id = snowflake.generate()
			// 	})
			// }
			toTask(initiatorData, data.modelId)
		})
	}
	const myModelList = ref([])
	const startProcessRef = ref()
	async function getModelList() {
		processMyApi.processMyModelList().then((data) => {
			myModelList.value = data
			// 加入展开的
		})
	}
	function toTask(data, id) {
		const model = myModelList.value.filter((v) => v.id == id)
		if (model && model.length > 0) {
			let tempData = tool.serializeOrDeserialize({ ...data }, false, true)
			// 重新发起打开发起流程
			startProcessRef.value.onOpen(model[0], 'NEW', row, tempData)
		} else {
			Swall('warning', '请先检查流程')
		}
	}

	// 催办
	async function cuiban(record) {
		ElMessageBox.confirm('确定要催办吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await taskApi.urge({ id: record.id, comment: '审批催办！' })
				if (ret.code == 200) {
					ElMessage.success('催办成功')
				} else {
					ElMessage.error(ret.msg)
				}
			})
			.catch((error) => {
				if (error === 'cancel') {
					ElMessage.warning('已取消操作')
				}
			})
	}

	onMounted(async () => {
		await getModelList()
	})
</script>
