<template>
	<el-form
		ref="searchFormRef"
		name="advanced_search"
		class="ant-advanced-search-form"
		style="padding-top: 12px; padding-left: 12px"
	>
		<el-row :gutter="24" style="margin-bottom: 22px">
			<el-col :span="4">
				<el-form-item name="sn" label="流水号">
					<el-input v-model="searchFormState.sn" placeholder="请输入流水号" />
				</el-form-item>
			</el-col>
			<el-col :span="4">
				<el-form-item name="initiatorProcessAbstract" label="摘要">
					<el-input v-model="searchFormState.initiatorProcessAbstract" placeholder="请输入摘要" />
				</el-form-item>
			</el-col>

			<el-col :span="4" v-if="!props.name">
				<el-form-item name="name" label="流程名称">
					<el-input v-model="searchFormState.name" placeholder="请输入流程名称" />
				</el-form-item>
			</el-col>
			<el-col :span="4">
				<el-form-item name="initiatorName" label="发起人">
					<el-input v-model="searchFormState.initiatorName" placeholder="" />
				</el-form-item>
			</el-col>
			<el-col :span="4">
				<el-form-item name="assignees" label="当前办理人">
					<el-input v-model="searchFormState.assignees" placeholder="" />
				</el-form-item>
			</el-col>
			<el-col :span="6">
				<el-form-item label="时间范围">
					<el-date-picker
						v-model="optDate"
						type="daterange"
						range-separator="-"
						start-placeholder="开始日期"
						end-placeholder="结束日期"
					>
					</el-date-picker>
				</el-form-item>
			</el-col>

			<el-col :span="4">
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
			</el-col>

			<el-col :span="4">
				<el-space>
					<el-button type="primary" @click="table.refresh(true)">
						<template #icon>
							<SearchOutlined />
						</template>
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
		style="padding-left: 12px"
	>
		<template #operator class="table-operator">
			<el-space>
				<xn-batch-button
					v-if="hasPerm('flwProcessBatchRevoke')"
					buttonName="撤回"
					buttonType="primary"
					color="#BFBFBF"
					icon="rollback-outlined"
					:selectedRowKeys="selectedRowKeys"
					@batchCallBack="revokeBatchProcess"
				/>
				<xn-batch-button
					v-if="hasPerm('flwProcessBatchEnd')"
					buttonName="终止"
					color="#FF4D4F"
					icon="close-outlined"
					:selectedRowKeys="selectedRowKeys"
					@batchCallBack="endBatchProcess"
				/>
				<xn-batch-button
					v-if="hasPerm('flwProcessBatchActive')"
					buttonName="激活"
					color="#1890FF"
					icon="redo-outlined"
					:selectedRowKeys="selectedRowKeys"
					@batchCallBack="activeBatchProcess"
				/>
				<xn-batch-button
					v-if="hasPerm('flwProcessBatchSuspend')"
					buttonName="挂起"
					color="#FCC02E"
					icon="stop-outlined"
					:selectedRowKeys="selectedRowKeys"
					@batchCallBack="suspendBatchProcess"
				/>
				<xn-batch-button
					v-if="hasPerm('flwProcessBatchDelete')"
					buttonName="删除"
					icon="delete-outlined"
					buttonDanger
					:selectedRowKeys="selectedRowKeys"
					@batchCallBack="deleteBatchProcess"
				/>
			</el-space>
		</template>
		<template #bodyCell="{ column, record }">
			<template v-if="column.dataIndex === 'title'">
				<ellipsis :length="50" tooltip>
					{{ record.title }}
				</ellipsis>
			</template>
			<template v-if="column.dataIndex === 'abstractTitle'">
				<ellipsis :length="60" tooltip>
					{{ record.abstractTitle }}
				</ellipsis>
			</template>
			<template v-if="column.dataIndex === 'stateText'">
				<el-tag v-if="record.stateCode === 'ACTIVE'" type="">{{ record.stateText }}</el-tag>
				<el-tag v-if="record.stateCode === 'SUSPENDED'" tyep="warning">{{ record.stateText }}</el-tag>
				<el-tag v-if="record.stateCode === 'COMPLETED'" type="success">{{ record.stateText }}</el-tag>
				<el-tag v-if="record.stateCode === 'END'" type="danger">{{ record.stateText }}</el-tag>
				<el-tag v-if="record.stateCode === 'REVOKE'" type="info">{{ record.stateText }}</el-tag>
				<el-tag v-if="record.stateCode === 'REJECT'" type="danger">{{ record.stateText }}</el-tag>
			</template>
			<template v-if="column.dataIndex === 'action'">
				<!-- <a @click="processDetailRef.onOpen(record)" v-if="hasPerm('flwProcessDetail')">详情</a> -->
				<a @click="processDetailRef.onOpen(record)">详情</a>
				<!-- <el-divider direction="vertical" v-if="hasPerm('flwProcessDetail')" /> -->

				<el-divider direction="vertical" v-if="hasPerm('flwProcessVariable')" />

				<a v-if="hasPerm('flwProcessDelete')" @click="processRecordDelete(record)" style="color: #f56c6c">删除</a>

				<el-divider direction="vertical" v-if="hasPerm('flwProcessDelete')" />

				<el-dropdown
					trigger="click"
					v-if="
						hasPerm([
							'flwProcessEnd',
							'flwProcessActiveSuspend',
							'flwProcessRevoke',
							'flwProcessTurn',
							'flwProcessJump',
							'flwProcessRestart',
							'flwProcessMigrate'
						])
					"
					style="margin-top: 4px"
				>
					<el-link :underline="false" type="primary" class="">
						{{ $t('common.more') }}
						<DownOutlined />
					</el-link>

					<template #dropdown>
						<el-dropdown-menu>
							<el-dropdown-item
								v-if="
									hasPerm('flwProcessActiveSuspend') &&
									(record.stateCode === 'ACTIVE' || record.stateCode === 'SUSPENDED')
								"
							>
								<el-icon v-if="record.stateCode === 'ACTIVE'" style="color: #fcc02e" size="14"><StopTwoTone /></el-icon>

								<el-icon v-if="record.stateCode === 'SUSPENDED'" style="color: #1890ff" size="14"
									><RedoOutlined
								/></el-icon>

								<div v-if="record.stateCode === 'ACTIVE'" @click="editActiveSuspendStatus(record, '确定挂起此流程？')">
									挂起
								</div>

								<div
									v-if="record.stateCode === 'SUSPENDED'"
									@click="editActiveSuspendStatus(record, '确定激活此流程？')"
								>
									激活
								</div>
							</el-dropdown-item>

							<el-dropdown-item v-if="hasPerm('flwProcessRevoke') && record.stateCode === 'ACTIVE'">
								<div style="display: flex">
									<el-icon style="color: #bfbfbf; margin-top: 4px" size="14"><RollbackOutlined /></el-icon>
									<div @click="processRecordRevoke(record)">撤回</div>
								</div>
							</el-dropdown-item>

							<el-dropdown-item v-if="hasPerm('flwProcessEnd') && record.stateCode === 'ACTIVE'">
								<div style="display: flex">
									<el-icon style="color: #ff5a5a; margin-top: 4px" size="14"><RollbackOutlined /></el-icon>
									<div @click="processRecordEnd(record)">终止</div>
								</div>
							</el-dropdown-item>

							<el-dropdown-item v-if="hasPerm('flwProcessTurn') && record.stateCode === 'ACTIVE'">
								<div style="display: flex">
									<el-icon style="color: #1890ff; margin-top: 4px" size="14"><UserSwitchOutlined /></el-icon>
									<div @click="processTurnFormRef.onOpen(record)">转办</div>
								</div>
							</el-dropdown-item>

							<el-dropdown-item v-if="hasPerm('flwProcessJump') && record.stateCode === 'ACTIVE'">
								<div style="display: flex">
									<el-icon style="color: #1890ff; margin-top: 4px" size="14"><UngroupOutlined /></el-icon>
									<div @click="processJumpFormRef.onOpen(record)">跳转</div>
								</div>
							</el-dropdown-item>

							<el-dropdown-item
								v-if="
									(hasPerm('flwProcessRestart') && record.stateCode === 'COMPLETED') ||
									record.stateCode === 'END' ||
									record.stateCode === 'REJECT' ||
									record.stateCode === 'REVOKE'
								"
							>
								<div style="display: flex">
									<el-icon style="color: #52c41a; margin-top: 4px" size="14"><UngroupOutlined /></el-icon>
									<div @click="processRestartFormRef.onOpen(record)">复活</div>
								</div>
							</el-dropdown-item>

							<el-dropdown-item v-if="hasPerm('flwProcessMigrate') && record.stateCode === 'ACTIVE'">
								<div style="display: flex">
									<el-icon style="color: #7265e6; margin-top: 4px" size="14"><RotateRightOutlined /></el-icon>
									<div @click="processMigrateFormRef.onOpen(record)">迁移</div>
								</div>
							</el-dropdown-item>
							<el-dropdown-item>
								<div style="display: flex">
									<el-icon style="color: #7265e6; margin-top: 4px" size="14"><PoweroffOutlined /></el-icon>
									<div @click="processVariableFormRef.onOpen(record)" v-if="hasPerm('flwProcessVariable')">变量</div>
								</div>
							</el-dropdown-item>
						</el-dropdown-menu>
					</template>
				</el-dropdown>
			</template>
		</template>
	</s-table>
	<process-detail ref="processDetailRef" />
	<process-turn-form ref="processTurnFormRef" @successful="table.refresh()" />
	<process-migrate-form ref="processMigrateFormRef" @successful="table.refresh()" />
	<process-restart-form ref="processRestartFormRef" @successful="table.refresh()" />
	<process-jump-form ref="processJumpFormRef" @successful="table.refresh()" />
	<process-variable-form ref="processVariableFormRef" @successful="table.refresh()" />
</template>

<script setup name="flwProcess">
	import { ElMessageBox, ElMessage } from 'element-plus'
	import {
		RedoOutlined,
		StopTwoTone,
		RollbackOutlined,
		CloseOutlined,
		UserSwitchOutlined,
		UngroupOutlined,
		PoweroffOutlined,
		RotateRightOutlined
	} from '@ant-design/icons-vue'

	import { message } from 'ant-design-vue'
	import processApi from '@/api/flw/processApi'
	import ProcessDetail from './processDetail.vue'
	import ProcessTurnForm from './processTurnForm.vue'
	import ProcessMigrateForm from './processMigrateForm.vue'
	import ProcessRestartForm from './processRestartForm.vue'
	import ProcessJumpForm from './processJumpForm.vue'
	import ProcessVariableForm from './processVariableForm.vue'
	import { useRoute } from 'vue-router'
	const props = defineProps({
		processInstanceId: {
			type: String,
			default: ''
		},
		name: {
			type: String,
			default: ''
		}
	})
	const optDate = ref([])
	const route = useRoute()
	const searchFormState = ref({
		name: route.query.name ? route.query.name : null
	})
	const searchFormRef = ref()
	const table = ref()
	const processDetailRef = ref()
	const stateLoading = ref(false)
	const selectedRowKeys = ref([])
	const processVariableFormRef = ref()
	const processTurnFormRef = ref()
	const processMigrateFormRef = ref()
	const processRestartFormRef = ref()
	const processJumpFormRef = ref()
	const toolConfig = { refresh: true, height: true, columnSetting: false, striped: false }
	const columns = [
		{
			title: '流水号',
			dataIndex: 'sn',
			width: '140',
			ellipsis: true
		},
		{
			title: '流程名称',
			dataIndex: 'processDefinitionName',
			width: '140',
			ellipsis: true
		},
		{
			title: '摘要',
			dataIndex: 'abstractTitle',
			width: '300px',
			ellipsis: true
		},
		{
			title: '发起人',
			dataIndex: 'initiatorName',
			width: '100px'
		},
		{
			title: '当前节点',
			dataIndex: 'currentActivityNames',

			ellipsis: true
		},
		{
			title: '当前办理人',
			dataIndex: 'assignees',

			ellipsis: true
		},
		{
			title: '状态',
			dataIndex: 'stateText',
			width: 80
		},
		{
			title: '发起时间',
			dataIndex: 'startTime',
			ellipsis: true
		}

		// {
		// 	title: '结束时间',
		// 	dataIndex: 'endTime',
		// 	ellipsis: true
		// }
	]
	if (
		hasPerm([
			'flwProcessDetail',
			'flwProcessVariable',
			'flwProcessEnd',
			'flwProcessDelete',
			'flwProcessActiveSuspend',
			'flwProcessRevoke',
			'flwProcessTurn',
			'flwProcessJump',
			'flwProcessRestart',
			'flwProcessMigrate'
		]) ||
		props.name
	) {
		columns.push({
			title: '操作',
			dataIndex: 'action',
			fixed: 'right',
			width: 200
		})
	}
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
	const loadData = async (parameter) => {
		const ret = await processApi.processMonitorPage(
			Object.assign(parameter, {
				...searchFormState.value,
				name: props.name ? props.name : searchFormState.value.name,
				startOptDate: optDate.value?.length > 0 ? optDate.value[0] : '',
				endOptDate: optDate.value?.length > 0 ? optDate.value[1] : ''
			})
		)
		return ret
	}
	// 重置
	const reset = () => {
		searchFormState.value.sn = ''
		searchFormState.value.initiatorProcessAbstract = ''
		searchFormState.value.name = ''
		searchFormState.value.stateCode = ''
		searchFormState.value.assignees = ''
		optDate.value = []
		table.value.refresh(true)
	}
	// 撤回
	const processRecordRevoke = (record) => {
		ElMessageBox.confirm('确定确定撤回此流程？', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(() => {
				const params = [
					{
						id: record.id
					}
				]
				processApi.processRevoke(params).then(() => {
					table.value.refresh()
				})
			})
			.catch((error) => {})
	}
	// 终止
	const processRecordEnd = (record) => {
		ElMessageBox.confirm('确定终止此流程?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(() => {
				const params = [
					{
						id: record.id
					}
				]
				processApi.processEnd(params).then(() => {
					table.value.refresh()
				})
			})
			.catch((error) => {})
	}
	// 删除
	const processRecordDelete = (record) => {
		ElMessageBox.confirm('确认删除此流程吗？', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(() => {
				const params = [
					{
						id: record.id
					}
				]
				processApi.processDelete(params).then(() => {
					table.value.refresh()
				})
			})
			.catch((error) => {})
	}
	// 激活挂起
	const editActiveSuspendStatus = (record, msg) => {
		const params = [
			{
				id: record.id
			}
		]

		ElMessageBox.confirm(msg, '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(() => {
				if (record.stateCode === 'ACTIVE') {
					stateLoading.value = true
					processApi
						.processSuspend(params)
						.then(() => {
							table.value.refresh()
						})
						.finally(() => {
							stateLoading.value = false
						})
				}
				if (record.stateCode === 'SUSPENDED') {
					stateLoading.value = true
					processApi
						.processActive(params)
						.then(() => {
							table.value.refresh()
						})
						.finally(() => {
							stateLoading.value = false
						})
				}
			})
			.catch((error) => {})
	}
	// 弹窗关闭事件
	const onClose = () => {
		table.value.refresh()
	}
	// 批量撤回
	const revokeBatchProcess = (value) => {
		processApi.processRevoke(value).then(() => {
			table.value.clearRefreshSelected()
		})
	}
	// 批量终止
	const endBatchProcess = (value) => {
		processApi.processEnd(value).then(() => {
			message.success('操作成功')
			table.value.clearRefreshSelected()
		})
	}
	// 批量激活
	const activeBatchProcess = (value) => {
		processApi.processActive(value).then(() => {
			table.value.clearRefreshSelected()
		})
	}
	// 批量挂起
	const suspendBatchProcess = (value) => {
		processApi.processSuspend(value).then(() => {
			table.value.clearRefreshSelected()
		})
	}
	// 批量删除
	const deleteBatchProcess = (value) => {
		processApi.processDelete(value).then(() => {
			table.value.clearRefreshSelected()
		})
	}
</script>
