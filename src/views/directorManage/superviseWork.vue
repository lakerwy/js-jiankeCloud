<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeName" @tab-change="query">
			<el-tab-pane name="部门责任事项" label="部门责任事项"></el-tab-pane>
			<el-tab-pane name="部门协作事项" label="部门协作事项"></el-tab-pane>
		</el-tabs>
		<el-form :model="form" inline>
			<el-form-item>
				<el-select value-key="id" clearable filterable v-model="form.deptId" placeholder="请选择部门">
					<el-option v-for="item in alldeptDictionary" :key="item.id" :label="item.name" :value="item.id"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="">
				<el-date-picker
					type="year"
					placeholder="请选择日期"
					v-model="form.yearMonthStr"
					value-format="YYYY"
				></el-date-picker>
			</el-form-item>
			<el-form-item label="">
				<el-select v-model="form.taskStatus" placeholder="选择状态" clearable>
					<el-option
						v-for="item in superviseStatus"
						:key="item.value"
						:label="item.label"
						:value="item.value"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add" v-if="hasPerm('SUPPER_EDITE')">新增</el-button>
				<el-button type="primary" @click="exportExcel">导出Excel</el-button>
			</el-form-item>
		</el-form>
		<ul class="myColl">
			<li v-for="(item, index) in tableData" :key="index">
				<div class="title" @click="tableData[index].show = !tableData[index].show">
					<el-icon>
						<template v-if="item.show"><ArrowDownBold /></template>
						<template v-else>
							<ArrowRightBold />
						</template>
					</el-icon>
					<span class="name">{{ item.deptName }}</span>
					<div class="float-right text-[#999]" flex="">
						<span
							>已完成/总任务数：<el-text type="primary">{{ item.finishNum }}</el-text> / {{ item.sumNum }}</span
						>
						<div class="ml-10 w-[200px]" flex="dir:left box:first">
							<span>完成率：</span>
							<div>
								<el-progress class="h-[46px]" :percentage="item.finishRate" />
							</div>
						</div>
					</div>
				</div>
				<div class="content" v-show="item.show">
					<JkNewTable ref="tableRef" :columns="Columuns" v-model="item.taskList"></JkNewTable>
				</div>
			</li>
			<el-empty v-if="!tableData.length" description="暂无数据" />
		</ul>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea
				title="董事办重点工作事项登记"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
				:noBtns="formData.taskStatus == '待汇报' || formData.taskStatus == '已完成'"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="责任部门" required>
							<el-select
								value-key="id"
								clearable
								filterable
								v-model="formData.deptName"
								placeholder="请选择部门"
								@change="
									(v) => {
										formData.deptName = v.name
										formData.deptId = v.id
									}
								"
							>
								<el-option
									v-for="item in alldeptDictionary"
									:key="item.id"
									:label="item.name"
									:value="item"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="责任人" required>
							<el-select
								v-model="formData.ownerName"
								clearable
								filterable
								value-key="id"
								@change="
									(val) => {
										formData.ownerName = val.name
										formData.ownerId = val.id
									}
								"
							>
								<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr v-if="['see', 'edit'].includes(actionType)">
						<jk-form-item label="协作人" required>
							<el-select
								disabled
								v-model="formData.helpUserName"
								clearable
								filterable
								value-key="id"
								@change="
									(val) => {
										formData.helpUserName = val.name
										formData.helpUserId = val.id
									}
								"
							>
								<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="事项名称" required>
							<el-input placeholder="" v-model="formData.taskName"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="事项描述">
							<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.taskDesc"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="开始日期" required>
							<el-date-picker
								type="date"
								v-model="formData.startDate"
								placeholder="选择日期"
								size="large"
								class="time-picker"
								style="width: 100%"
								format="YYYY-MM-DD"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>
					<template v-if="['see', 'edit'].includes(actionType)">
						<tr>
							<jk-form-item label="计划完成日期">
								<el-input placeholder="" v-model="formData.planEndDate" disabled></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="过程节点/目标描述">
								<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.nodeDesc" disabled></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="成果附件" required>
								<XnNewUpload v-model="formData.resultAttach"></XnNewUpload>
							</jk-form-item>
						</tr>
					</template>
				</jk-form>
				<h4>协作部门 Collaborating departments</h4>
				<JkNewTable
					size="default"
					ref="achievementRef"
					:columns="ColumunC"
					v-model="formData.helpList"
					isAddColumn
				></JkNewTable>
				<template v-if="['see', 'edit'].includes(actionType)">
					<h4>成果记录 Achievement record</h4>
					<JkNewTable
						size="default"
						ref="achievementRef"
						:columns="ColumunA"
						v-model="formData.resultList"
					></JkNewTable>
					<h4>汇报记录 Reporting records</h4>
					<JkNewTable size="default" ref="reportingRef" :columns="ColumunB" v-model="formData.reportList"></JkNewTable>
				</template>
			</JkFormArea>
		</el-drawer>
		<el-dialog title="汇报结果反馈" width="600px" v-model="visible" @closed="closed">
			<el-form label-position="top">
				<el-form-item label="事项名称" required>
					<el-input v-model="formDataResult.taskName" disabled></el-input>
				</el-form-item>
				<el-form-item label="实际汇报日期" required>
					<el-date-picker
						type="date"
						v-model="formDataResult.reportDate"
						placeholder="选择日期"
						size="large"
						class="time-picker"
						style="width: 100%"
						format="YYYY-MM-DD"
						value-format="YYYY-MM-DD"
					></el-date-picker>
				</el-form-item>
				<el-form-item label="汇报结果" required>
					<el-select v-model="formDataResult.reportResult" style="width: 100%">
						<el-option value="待修改"></el-option>
						<el-option value="已完成"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="汇报结果描述" required>
					<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formDataResult.reportResultDesc"></el-input>
				</el-form-item>
			</el-form>
			<template #footer>
				<div class="dialog-footer">
					<el-button size="default" @click="visible = false">取 消</el-button>
					<el-button size="default" type="primary" @click="saveResult()">确 定</el-button>
				</div>
			</template>
		</el-dialog>
		<startProcess ref="startProcessRef" @startSuccess="query()" />
	</div>
</template>

<script setup lang="jsx">
	import superviseReportApi from '@/api/directorManage/superviseReportApi'
	import { superviseStatus, superviseStatusObj } from '@/utils/constants'
	import superviseWorkApi from '@/api/directorManage/superviseWorkApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import { ArrowRightBold, ArrowDownBold } from '@element-plus/icons-vue'
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import { useProcessToTask } from '@/utils/hooks/useProcessToTask'

	const allUserList = ref(tool.data.get('allUserList'))
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	const { startProcessRef, toTask } = useProcessToTask()
	const activeName = ref('部门责任事项')
	// -----------------------检索部分--------------------------
	const tableData = ref([])
	const form = reactive({
		searchKey: ''
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '事项名称',
			prop: 'taskName'
		},
		{
			label: '事项描述',
			prop: 'taskDesc',
			width: 200,
			showOverflowTooltip: true
		},
		{
			label: '责任部门',
			prop: 'deptName'
		},
		{
			label: '责任人',
			prop: 'ownerName'
		},
		{
			label: '开始日期',
			prop: 'startDate'
		},
		{
			label: '协作人',
			prop: 'helpUserName',
			render: (h, scope) => {
				if (['待汇报', '已完成'].includes(scope.row.taskStatus)) {
					return scope.row.helpUserName
				}
				return (
					<el-select
						value-key="id"
						clearable
						filterable
						v-model={scope.row.helpUserName}
						placeholder="请选择协作人"
						onChange={(val) => {
							scope.row.helpUserName = val.name
							scope.row.helpUserId = val.id
							updateColumn(scope.row)
						}}>
						{allUserList.value.map((item, index) => {
							return <el-option key={index} label={item.name} value={item}></el-option>
						})}
					</el-select>
				)
			}
		},
		{
			label: '计划完成日期',
			prop: 'planEndDate',
			render: (h, scope) => {
				if (['待汇报', '已完成'].includes(scope.row.taskStatus)) {
					return scope.row.planEndDate
				}
				return (
					<el-date-picker
						type="date"
						v-model={scope.row.planEndDate}
						placeholder="选择日期"
						size="large"
						className="time-picker"
						style="width: 100%"
						format="YYYY-MM-DD"
						value-format="YYYY-MM-DD"
						onChange={() => updateColumn(scope.row)}></el-date-picker>
				)
			}
		},
		{
			label: '过程节点/目标描述',
			prop: 'nodeDesc',
			width: 300,
			render: (h, scope) => {
				if (['待汇报', '已完成'].includes(scope.row.taskStatus)) {
					return scope.row.nodeDesc
				}
				return (
					<el-input
						type="textarea"
						autosize={{
							minRows: 2
						}}
						v-model={scope.row.nodeDesc}
						onChange={() => updateColumn(scope.row)}></el-input>
				)
			}
		},
		{
			label: '成果附件',
			prop: 'resultAttach',
			width: 200,
			notExport: true,
			render: (h, scope) => {
				if (['待汇报', '已完成'].includes(scope.row.taskStatus)) {
					return <XnNewUpload v-model={scope.row.resultAttach} disabled></XnNewUpload>
				}
				return (
					<XnNewUpload
						model-value={scope.row.resultAttach}
						onUpdate:modelValue={(val) => {
							scope.row.resultAttach = val
							updateColumn(scope.row)
						}}></XnNewUpload>
				)
			}
		},
		{
			label: '实际完成日期',
			prop: 'realEndDate'
		},
		{
			label: '状态',
			prop: 'taskStatus',
			render: (h, scope) => {
				return <el-tag type={superviseStatusObj[scope.row.taskStatus] || 'waring'}>{scope.row.taskStatus}</el-tag>
			}
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')}>
							详情
						</ElButton>
						{['进行中', '待修改', '已超时'].includes(scope.row.taskStatus) && hasPerm('SUPPER_EDITE2') && (
							<ElButton size="small" type="primary" onClick={() => toResultTask(scope.row)}>
								成果汇报
							</ElButton>
						)}
						{scope.row.taskStatus == '待汇报' && hasPerm('SUPPER_EDITE') && (
							<ElButton size="small" type="primary" onClick={() => toResult(scope.row)}>
								汇报反馈
							</ElButton>
						)}
						{scope.row.taskStatus !== '已完成' && hasPerm('SUPPER_EDITE') && (
							<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
								删除
							</ElButton>
						)}
					</div>
				)
			}
		}
	])
	async function query() {
		let ret =
			activeName.value == '部门责任事项' ? await superviseWorkApi.page(form) : await superviseWorkApi.helpPage(form)
		if (ret.code == 200) {
			tableData.value = ret.data
		}
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		query()
	}
	const { del } = useDelete(superviseWorkApi.delete, query)
	async function updateColumn(row) {
		nextTick(async () => {
			let ret = await superviseWorkApi.updateColumn({
				id: row.id,
				planEndDate: row.planEndDate,
				nodeDesc: row.nodeDesc,
				helpUserId: row.helpUserId,
				helpUserName: row.helpUserName,
				resultAttach: row.resultAttach
			})
			if (ret.code == 200) {
				Swall('success', '修改成功')
			}
		})
	}
	async function toResultTask(row) {
		let ret = await superviseWorkApi.detail({
			id: row.id
		})
		if (ret.code == 200) {
			formData.value = ret.data
			toTask({ ...row, bizBosptTaskId: row.id, helpList: ret.data.helpList }, '重点工作事项成果录入')
		}
	}
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = 'add'
		drawer.value = true
	}
	async function toEdit(row, type) {
		let ret = await superviseWorkApi.detail({
			id: row.id
		})
		if (ret.code == 200) {
			formData.value = ret.data
			actionType.value = type
			drawer.value = true
		}
	}
	const rules = [
		{ label: '责任部门', prop: 'deptName' },
		{ label: '责任人', prop: 'ownerName' },
		{ label: '事项名称', prop: 'taskName' },
		{ label: '开始日期', prop: 'startDate' }
	]
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret =
			actionType.value == 'edit' ? await superviseWorkApi.edit(formDataFmt) : await superviseWorkApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	const ColumunA = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '完成成果描述',
			prop: 'resultDesc'
		},
		{
			label: '成果附件',
			prop: 'resultAttach',
			render: (h, scope) => {
				return <XnNewUpload v-model={scope.row.resultAttach} disabled></XnNewUpload>
			}
		},
		{
			label: '成果录入时间',
			prop: 'createTime'
		}
	])
	const ColumunB = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '汇报日期',
			prop: 'reportDate'
		},
		{
			label: '汇报结果',
			prop: 'reportResult'
		},
		{
			label: '汇报结果描述',
			prop: 'reportResultDesc'
		}
	])
	const ColumunC = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '协作部门',
			prop: 'helpDeptName',
			render: (h, scope) => {
				return (
					<el-select
						value-key="id"
						clearable
						filterable
						v-model={scope.row.helpDeptName}
						placeholder="请选择部门"
						onChange={(val) => {
							scope.row.helpDeptName = val.name
							scope.row.helpDeptId = val.id
						}}>
						{alldeptDictionary.value.map((item, index) => {
							return <el-option key={index} label={item.name} value={item}></el-option>
						})}
					</el-select>
				)
			}
		},
		{
			label: '协作部门责任人',
			prop: 'helpOwnerName',
			render: (h, scope) => {
				return (
					<el-select
						value-key="id"
						clearable
						filterable
						v-model={scope.row.helpOwnerName}
						placeholder="请选择协作人"
						onChange={(val) => {
							scope.row.helpOwnerName = val.name
							scope.row.helpOwnerId = val.id
						}}>
						{allUserList.value.map((item, index) => {
							return <el-option key={index} label={item.name} value={item}></el-option>
						})}
					</el-select>
				)
			}
		},
		{
			label: '协作内容',
			prop: 'helpContent',
			render: (h, scope) => {
				return <el-input type="textarea" v-model={scope.row.helpContent} rows="2"></el-input>
			}
		}
	])
	// -----------------------抽屉部分结束--------------------------
	// -----------------------弹窗部分--------------------------
	const visible = ref(false)
	const formDataResult = ref({})
	function toResult(row) {
		formDataResult.value = {
			bizBosptTaskId: row.id,
			taskName: row.taskName
		}
		visible.value = true
	}
	const ruleResult = [
		{ label: '汇报日期', prop: 'reportDate' },
		{ label: '汇报结果', prop: 'reportResult' },
		{ label: '汇报结果描述', prop: 'reportResultDesc' }
	]
	async function saveResult() {
		let formDataFmt = {
			...formDataResult.value
		}
		try {
			tool.checkRequired(ruleResult, formDataFmt)
		} catch (error) {
			return false
		}
		let ret = await superviseReportApi.add(formDataResult.value)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			visible.value = false
			query()
		} else {
			Swall('error', ret.msg)
		}
	}
	function closed() {
		formDataResult.value = {}
	}
	// -----------------------弹窗部分结束--------------------------
	function exportExcel() {
		tool.exportTabelExcel(
			Columuns.value,
			tableData.value.flatMap((dept) => dept.taskList)
		)
	}
	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	ul,
	li {
		list-style: none;
		margin: 0;
	}
	.myColl {
		width: 100%;
		li {
			margin-bottom: 10px;
			.title {
				padding: 0 15px;
				width: 100%;
				line-height: 50px;
				border: 1px solid #e9ecf2;
				background: #f7f9fb;
				cursor: pointer;
				.el-icon {
					margin-right: 20px;
				}
				.name {
					font-size: 16px;
				}
			}
			.content {
				padding: 20px;
				border: 1px solid #e9ecf2;
				border-top: none;
			}
		}
	}
</style>
