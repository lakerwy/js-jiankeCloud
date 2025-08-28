<template>
	<div v-if="indexShow">
		<el-form
			ref="searchFormRef"
			name="advanced_search"
			class="ant-advanced-search-form"
			:model="searchFormState"
			style="padding-top: 12px; padding-left: 12px; margin-bottom: 10px"
		>
			<el-row :gutter="24">
				<el-col :span="8">
					<el-form-item name="searchKey" label="模型名称">
						<el-input v-model="searchFormState.searchKey" placeholder="请输入模型名称" />
					</el-form-item>
				</el-col>
				<el-col :span="8">
					<el-form-item name="category" label="模型分类">
						<el-select v-model="searchFormState.category" style="width: 100%" placeholder="请选择模型分类">
							<el-option
								v-for="item in modelCategory"
								:key="item.value"
								:value="item.value"
								:label="item.label"
							></el-option>
						</el-select>
					</el-form-item>
				</el-col>
				<el-col :span="8">
					<el-button type="primary" @click="table.refresh(true)">
						<template #icon><SearchOutlined /></template>查询</el-button
					>
					<el-button class="snowy-buttom-left" @click="reset">
						<template #icon><redo-outlined /></template>重置</el-button
					>
				</el-col>
			</el-row>
		</el-form>

		<s-table
			ref="table"
			:columns="columns"
			:data="loadData"
			:alert="options.alert.show"
			:expand-row-by-click="true"
			bordered
			:row-key="(record) => record.id"
			:row-selection="options.rowSelection"
			style="padding-left: 12px"
		>
			<template #operator class="table-operator">
				<el-space>
					<el-button type="primary" @click="form.onOpen()">
						<template #icon><plus-outlined /></template>新增
					</el-button>
					<xn-batch-delete :selectedRowKeys="selectedRowKeys" @batchDelete="deleteBatchModel" />
				</el-space>
				<el-space style="float: right">
					<el-button type="primary" :loading="loading" @click="processHandover()"> 流程交接 </el-button>
					<el-button type="danger" @click="toExcel()"> 导出 </el-button>
				</el-space>
			</template>
			<template #bodyCell="{ column, record }">
				<template v-if="column.dataIndex === 'adminId'">
					{{ JSON.parse(record.extJson)[0].name }}
				</template>
				<template v-if="column.dataIndex === 'icon'">
					<a-tag :color="record.color">
						<component :is="record.icon" />
					</a-tag>
				</template>
				<template v-if="column.dataIndex === 'category'">
					{{ $TOOL.dictTypeData('MODEL_CATEGORY', record.category) }}
				</template>
				<template v-if="column.dataIndex === 'formType'">
					{{ $TOOL.dictTypeData('MODEL_FORM_TYPE', record.formType) }}
				</template>
				<!-- 状态 -->
				<template v-if="column.dataIndex === 'modelStatus'">
					<el-switch :loading="statusLoading" v-model="record.status" @change="editModelStatus(record)" />
				</template>
				<!-- 首页展示 -->
				<template v-if="column.dataIndex === 'modelShowStatus'">
					<el-switch :loading="statusLoading" v-model="record.showStatus" @change="editModelShowStatus(record)" />
				</template>
				<template v-if="column.dataIndex === 'action'">
					<a @click="form.onOpen(record)">编辑</a>
					<el-divider direction="vertical" />
					<a @click="configSteps(record)">配置</a>
					<el-divider direction="vertical" />

					<el-dropdown style="margin-top: 4px">
						<el-link :underline="false" type="primary" class="">
							更多
							<DownOutlined />
						</el-link>
						<template #dropdown>
							<el-dropdown-menu>
								<el-dropdown-item>
									<div style="display: flex">
										<el-icon style="color: #1890ff; margin-top: 4px" size="14"><Download /></el-icon>
										<div @click="goDiagram(record)">流程图导出</div>
									</div>
								</el-dropdown-item>
								<el-dropdown-item>
									<div style="display: flex">
										<el-icon style="color: #1890ff; margin-top: 4px" size="14"><HddOutlined /></el-icon>
										<div @click="modelDeploy(record)">部署</div>
									</div>
								</el-dropdown-item>

								<el-dropdown-item>
									<div style="display: flex">
										<el-icon style="color: #fcc02e; margin-top: 4px" size="14"><ArrowDownOutlined /></el-icon>
										<div @click="modelDownVersion(record)">降级</div>
									</div>
								</el-dropdown-item>

								<el-dropdown-item>
									<div style="display: flex">
										<el-icon style="color: #fcc02e; margin-top: 4px" size="14"><CopyOutlined /></el-icon>
										<div @click="modelCopy(record)">复制</div>
									</div>
								</el-dropdown-item>

								<el-dropdown-item>
									<div style="display: flex">
										<el-icon style="color: #ff5a5a; margin-top: 4px" size="14"><DeleteOutlined /></el-icon>
										<div @click="deleteModel(record)">删除</div>
									</div>
								</el-dropdown-item>
							</el-dropdown-menu>
						</template>
					</el-dropdown>
				</template>
			</template>
		</s-table>
	</div>
	<Form ref="form" @successful="table.refresh(true)" />
	<ConfigSteps v-if="!indexShow" ref="configStepsRef" @previousPage="previousPage" />
	<el-dialog title="发起新交接" width="480px" v-model="visible" @closed="resetForm" style="border-radius: 10px">
		<el-form :model="formData" label-width="80px" label-position="top" ref="formRef">
			<el-form-item label="被交接人" required>
				<el-select
					value-key="id"
					filterable
					style="width: 100%"
					v-model="formData.oldAssigneeName"
					placeholder=""
					clearable
					@change="
						(item) => {
							setItem(item, 'old')
						}
					"
				>
					<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="交接人" required>
				<el-select
					value-key="id"
					filterable
					style="width: 100%"
					v-model="formData.newAssigneeName"
					placeholder=""
					clearable
					@change="
						(item) => {
							setItem(item, 'new')
						}
					"
				>
					<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="生效审批模板" required>
				<el-select clearable v-model="formData.actExtModelIdList" placeholder="" multiple style="width: 100%">
					<el-option v-for="item in transferList" :key="item.value" :label="item.name" :value="item.id"></el-option>
				</el-select>
			</el-form-item>
		</el-form>
		<div style="text-align: right">
			<el-button @click="visible = false">取消</el-button>
			<el-button type="primary" @click="toHandeler">确定</el-button>
		</div>
	</el-dialog>
</template>

<script setup name="flwModelDesign">
	import { nextTick } from 'vue'
	import { ElMessageBox, ElMessage } from 'element-plus'
	import { Download } from '@element-plus/icons-vue'
	import { HddOutlined, ArrowDownOutlined } from '@ant-design/icons-vue'
	import ConfigSteps from './configSteps.vue'
	import Form from './form.vue'
	import modelApi from '@/api/flw/modelApi'
	import tool from '@/utils/tool'
	import processMyApi from '@/api/flw/processMyApi'
	import taskApi from '@/api/flw/taskApi'
	import { Swall } from '@/utils/common'
	import { ElMapExportTable } from 'table-excel'
	import moment from 'moment'
	const allUserList = ref(tool.data.get('allUserList'))
	const formData = ref({})
	const table = ref(null)
	const form = ref(null)
	const configStepsRef = ref(null)
	const statusLoading = ref(false)
	const visible = ref(false)
	const userDictionary = tool.data.get('userDictionary')
	console.log(userDictionary, 'userDictionary')
	const columns = [
		{
			title: '流程名称',
			dataIndex: 'name',
			width: 220
		},
		{
			title: '流程Id',
			dataIndex: 'id',
			width: 150
		},
		{
			title: '版本号',
			dataIndex: 'versionCode',
			width: 80
		},
		{
			title: '管理员',
			dataIndex: 'adminId',
			excelFmt: (val, row) => {
				return JSON.parse(row.extJson)[0].name
			}
		},
		{
			title: '图标',
			dataIndex: 'icon',
			width: 80,
			notExport: true
		},
		{
			title: '流程分类',
			dataIndex: 'category',
			excelFmt: (val) => {
				return tool.dictTypeData('MODEL_CATEGORY', val)
			}
		},
		{
			title: '表单类型',
			dataIndex: 'formType',
			excelFmt: (val) => {
				return tool.dictTypeData('MODEL_FORM_TYPE', val)
			}
		},
		{
			title: '排序码',
			dataIndex: 'sortCode',
			width: 80
		},
		{
			title: '状态',
			dataIndex: 'modelStatus',
			width: 80,
			excelFmt: (val) => (val == 'ENABLE' ? '是' : '否')
		},
		{
			title: '首页展示',
			dataIndex: 'modelShowStatus',
			width: 80,
			excelFmt: (val) => (val == 'ENABLE' ? '是' : '否')
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: 200,
			notExport: true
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
	const searchFormRef = ref()
	let searchFormState = reactive({})
	// 搜索框下拉字典数据
	let modelCategory = tool.dictList('MODEL_CATEGORY')
	// 表格数据
	const loadData = (parameter) => {
		return modelApi.modelPage(Object.assign(parameter, searchFormState)).then((data) => {
			let records = data?.records?.map((item) => {
				item.status = item.modelStatus == 'ENABLE'
				item.showStatus = item.modelShowStatus == 'ENABLE'
				return item
			})

			data.records = records

			return data
		})
	}
	// 重置
	const reset = () => {
		searchFormState.searchKey = ''
		searchFormState.category = ''
		table.value.refresh(true)
	}
	// 默认打开index列表界面
	const indexShow = ref(true)
	// 流程配置
	const configSteps = (record) => {
		indexShow.value = false
		// 传id过去，新界面进行数据请求
		nextTick(async () => {
			const ret = await modelApi.modelDetail({ id: record.id })
			configStepsRef.value.configSteps(ret)
		})
	}
	// 部署
	const modelDeploy = (record) => {
		ElMessageBox.confirm('确定要部署吗？', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(() => {
				const params = {
					id: record.id
				}
				modelApi.modelDeploy(params).then(() => {
					table.value.refresh(true)
				})
			})
			.catch((error) => {})
	}
	// 降级
	const modelDownVersion = (record) => {
		ElMessageBox.confirm('确定要降级吗？', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(() => {
				const params = {
					id: record.id
				}
				modelApi.modelDownVersion(params).then(() => {
					table.value.refresh(true)
				})
			})
			.catch((error) => {})
	}
	// 复制
	const modelCopy = (record) => {
		ElMessageBox.confirm('确定要复制该流程模型吗？', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(() => {
				const params = {
					id: record.id
				}
				modelApi.modelCopy(params).then(() => {
					table.value.refresh(true)
				})
			})
			.catch((error) => {})
	}
	// config配置界面回调
	const previousPage = () => {
		indexShow.value = true
		nextTick(() => {
			table.value.refresh()
		})
	}
	// 修改状态
	const editModelStatus = (record) => {
		statusLoading.value = true
		if (record.modelStatus === 'ENABLE') {
			modelApi
				.modelDisable(record)
				.then(() => {
					record.userStatus = 'DISABLE'
					table.value.refresh()
				})
				.finally(() => {
					statusLoading.value = false
				})
		} else {
			modelApi
				.modelEnable(record)
				.then(() => {
					record.userStatus = 'ENABLE'
					table.value.refresh()
				})
				.finally(() => {
					statusLoading.value = false
				})
		}
	}

	// 修改首页展示
	const editModelShowStatus = (record) => {
		statusLoading.value = true
		if (record.modelShowStatus !== 'DISABLED') {
			modelApi
				.modelShowDisable({ id: record.id })
				.then(() => {
					record.userStatus = 'DISABLE'
					table.value.refresh()
				})
				.finally(() => {
					statusLoading.value = false
				})
		} else {
			modelApi
				.modelShowEnable({ id: record.id })
				.then(() => {
					record.userStatus = 'ENABLE'
					table.value.refresh()
				})
				.finally(() => {
					statusLoading.value = false
				})
		}
	}
	// 删除
	const deleteModel = (record) => {
		ElMessageBox.confirm('确定要删除模型吗？', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(() => {
				const params = {
					id: record.id
				}
				modelApi.modelDelete([params]).then(() => {
					table.value.refresh(true)
				})
			})
			.catch((error) => {})
	}
	// 批量删除
	const deleteBatchModel = (params) => {
		modelApi.modelDelete(params).then(() => {
			table.value.clearRefreshSelected()
		})
	}
	async function setItem(item, type) {
		if (type == 'new') {
			formData.value.newAssigneeName = item.name
			formData.value.newAssignee = item.id
		} else {
			if (item.id) {
				formData.value.oldAssigneeName = item.name
				formData.value.oldAssignee = item.id
				formData.value.actExtModelIdList = []
				transferList.value = []
				await getTransferTasks(item.id)
			}
		}
	}
	const transferList = ref([])
	async function getTransferTasks(id) {
		taskApi
			.getTransferTasks({
				oldAssignee: id
			})
			.then((data) => {
				nextTick(() => {
					transferList.value = data
				})
			})
	}
	const formRef = ref(null)
	function processHandover() {
		visible.value = true
	}
	function toHandeler() {
		try {
			tool.checkRequired(['newAssignee', 'oldAssignee', 'actExtModelIdList'], formData.value)
			const params = {
				newAssignee: formData.value.newAssignee,
				newAssigneeName: formData.value.newAssigneeName,
				oldAssignee: formData.value.oldAssignee,
				oldAssigneeName: formData.value.oldAssigneeName,
				actExtModelIds:
					formData.value.actExtModelIdList && formData.value.actExtModelIdList.length > 0
						? formData.value.actExtModelIdList.join(',')
						: ''
			}
			taskApi.transferTasks(params).then(() => {
				Swall('success', '操作成功')
				visible.value = false
			})
		} catch (error) {}
	}
	function resetForm() {
		formData.value = {}
		transferList.value = []
	}
	const loading = ref(true)
	onMounted(async () => {
		// await getTransferTasks()
		loading.value = false
	})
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
	async function toExcel() {
		let columnExcel = columns.filter((item) => item.excelFmt)
		let excelList = []
		const ret = await loadData({})
		excelList = ret.records || ret
		excelList = excelList.map((item) => {
			let temp = {
				...item
			}
			if (columnExcel?.length > 0) {
				columnExcel.forEach((col) => {
					if (temp[col.dataIndex]) temp[col.dataIndex] = col.excelFmt(temp[col.dataIndex], temp)
				})
			}
			return temp
		})
		// 格式化表头
		const Columuns = convertColumns(columns)
		const instance = new ElMapExportTable({ column: Columuns, data: excelList, childrenKey: 'child' })
		instance.download(`Excel-${moment().format('YYYYMMDD')}`)
	}
	async function goDiagram(record) {
		let res = await modelApi.modelDetail({ id: record.id })
		window.open(res.flwDiagram)
		// tool.downloadBlob(res.flwDiagram, res.name)
	}
</script>

<style scoped>
	.ant-form-item {
		margin-bottom: 0 !important;
	}
	.snowy-table-avatar {
		margin-top: -10px;
		margin-bottom: -10px;
	}
	.snowy-buttom-left {
		margin-left: 8px;
	}
</style>
