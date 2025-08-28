<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item>
				<el-select value-key="id" clearable filterable v-model="form.orgId" placeholder="请选择部门">
					<el-option v-for="item in alldeptDictionary" :key="item.id" :label="item.name" :value="item.id"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="">
				<el-date-picker type="year" placeholder="请选择日期" v-model="form.year" value-format="YYYY"></el-date-picker>
			</el-form-item>
			<el-form-item label="">
				<el-select clearable filterable v-model="form.isScored" placeholder="是否评分">
					<el-option label="已评分" :value="1"></el-option>
					<el-option label="待评分" :value="0"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button type="primary" @click="toResult">信息变更</el-button>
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
					<span class="name">{{ item.orgName }}</span>
					<div class="float-right text-[#999]" flex="">
						<span
							>已完成/总任务数：<el-text type="primary">{{ item.finishTaskNum }}</el-text> /
							{{ item.totalTaskNum }}</span
						>
						<div class="ml-10 w-[200px]" flex="dir:left box:first">
							<span>完成率：</span>
							<div>
								<el-progress class="h-[46px]" :percentage="item.progress" />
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
				title="部门年度重点/专项工作登记"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="责任部门" required>
							<el-select
								value-key="id"
								clearable
								filterable
								v-model="formData.orgName"
								placeholder="请选择部门"
								@change="
									(v) => {
										formData.orgName = v.name
										formData.orgId = v.id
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
								v-model="formData.ower"
								clearable
								filterable
								value-key="id"
								@change="
									(val) => {
										formData.ower = val.name
										formData.owerId = val.id
									}
								"
							>
								<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
							</el-select>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>
					重点/专项工作任务 Task Information
					<div class="float-right" flex="">
						<el-text
							size="default"
							type="primary"
							class="mr-1 cursor-pointer"
							@click="tool.exportTabelExcel(ColumnA, flwParamList)"
							>下载模版</el-text
						>
						<upload-excel multipleHeader :on-success="handleSuccess" />
					</div>
				</h4>
				<JkNewTable
					class="tableArea mb-4"
					size="small"
					v-model="formData.flwParamList"
					:columns="ColumnA"
					isAddColumn
				></JkNewTable>
			</JkFormArea>
		</el-drawer>
		<el-dialog title="组织责任人变更" width="600px" v-model="visible" @closed="closed">
			<el-form label-position="top">
				<el-form-item label="组织名称" required>
					<el-select
						value-key="id"
						placeholder=""
						clearable
						filterable
						style="width: 100%"
						v-model="formDataResult.orgName"
						@change="
							(v) => {
								formDataResult.orgId = v.id
								formDataResult.orgName = v.name
							}
						"
					>
						<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="责任人" required>
					<el-select
						v-model="formDataResult.owner"
						clearable
						filterable
						style="width: 100%"
						value-key="id"
						@change="
							(val) => {
								formDataResult.owner = val.name
								formDataResult.ownerId = val.id
							}
						"
					>
						<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
					</el-select>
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
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import deptTaskApi from '@/api/info/deptTaskApi'
	import { superviseStatus, superviseStatusObj } from '@/utils/constants'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import { ArrowRightBold, ArrowDownBold } from '@element-plus/icons-vue'
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { useProcessToTask } from '@/utils/hooks/useProcessToTask'

	const allUserList = tool.data.get('allUserList')
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	const { startProcessRef, toTask } = useProcessToTask()
	// -----------------------检索部分--------------------------
	const tableData = ref([])
	const form = reactive({
		year: moment().format('YYYY')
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
			label: '职能模块',
			prop: 'funModule'
		},
		{
			label: '级别',
			prop: 'level'
		},
		{
			label: '责任部门',
			prop: 'orgName'
		},
		{
			label: '责任人',
			prop: 'ower'
		},
		{
			label: '计划名称',
			prop: 'taskName'
		},
		{
			label: '计划说明及完成标准',
			prop: 'taskDesc'
		},
		{
			label: '目标值',
			prop: 'markResult'
		},
		{
			label: '计划完成时间',
			prop: 'startDate'
		},
		{
			label: '计划前置条件',
			prop: 'taskCondition'
		},
		{
			label: '配合部门',
			prop: 'coopDept'
		},
		{
			label: '权重',
			prop: 'rate'
		},
		{
			label: '实际完成情况描述',
			prop: 'realEndDate'
		},
		{
			label: '成果附件',
			prop: 'attach'
		},
		{
			label: '完成进度',
			prop: 'finishStatus'
		},
		{
			label: '实际完成日期',
			prop: 'actualFinishDate'
		},
		{
			label: '进度分',
			prop: 'progressScore'
		},
		{
			label: '成效分',
			prop: 'effectScore'
		},
		{
			label: '状态',
			prop: 'status',
			width: 85,
			render: (h, scope) => {
				return (
					<el-tag
						type={
							scope.row.status == 100
								? 'success'
								: scope.row.status == 1 && scope.row.effectScore == 0
								? 'info'
								: 'waring'
						}>
						{scope.row.status == 100
							? '已评分'
							: scope.row.status == 1 && scope.row.effectScore == 0
							? '进行中'
							: '审核中'}
					</el-tag>
				)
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
						{scope.row.finishStatus == 100 && (
							<ElButton size="small" type="primary" onClick={() => toTaskDetail(scope.row)}>
								绩效评估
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
	const processDetailRef = ref()
	function toTaskDetail(row) {
		if (row.bossProcessInstanceId) {
			processDetailRef.value.onOpen({ id: row.bossProcessInstanceId })
		} else {
			toTask(row, '部门任务评分')
		}
	}
	async function query() {
		let ret = await deptTaskApi.page(form)
		if (ret.code == 200) {
			tableData.value = ret.data
		}
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			if (key !== 'year') form[key] = ''
		})
		query()
	}
	const { del } = useDelete(deptTaskApi.delete, query)
	async function updateColumn(row) {
		let ret = await deptTaskApi.updateColumn({
			id: row.id,
			planEndDate: row.planEndDate,
			nodeDesc: row.nodeDesc
		})
		if (ret.code == 200) {
			Swall('success', '修改成功')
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
		let ret = await deptTaskApi.detail({
			id: row.id
		})
		if (ret.code == 200) {
			formData.value = ret.data
			actionType.value = type
			drawer.value = true
		}
	}
	const rules = []
	const save = async () => {
		let formDataFmt = {
			...formData.value,
			year: form.year
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret = actionType.value == 'edit' ? await deptTaskApi.edit(formDataFmt) : await deptTaskApi.add(formDataFmt)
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
	const ColumnA = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '职能模块',
			prop: 'funModule',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-select v-model={scope.row.funModule} placeholder="请选择">
						<el-option value="科技创新奖" />
						<el-option value="科技成果" />
					</el-select>
				)
			}
		},
		{
			label: '级别',
			prop: 'level',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-select v-model={scope.row.level} placeholder="请选择">
						<el-option value="一级" />
						<el-option value="二级" />
					</el-select>
				)
			}
		},
		{
			label: '计划名称',
			prop: 'taskName',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.taskName} />
			}
		},
		{
			label: '计划说明及完成标准',
			prop: 'taskDesc',
			labelClassName: 'labelRequired',
			width: '160',
			render: (h, scope) => {
				return <ElInput type="textarea" autosize={{ minRows: 2 }} v-model={scope.row.taskDesc} />
			}
		},
		{
			label: '目标值',
			prop: 'markResult',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.markResult} />
			}
		},
		{
			label: '计划完成时间',
			prop: 'endDate',
			width: '140',
			render: (h, scope) => {
				return <el-date-picker v-model={scope.row.endDate} type="date" value-format="YYYY-MM-DD" placeholder="请选择" />
			}
		},
		{
			label: '计划前置条件',
			prop: 'taskCondition',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.taskCondition} />
			}
		},
		{
			label: '配合部门',
			prop: 'coopDept',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.coopDept} />
			}
		},
		{
			label: '权重(%)',
			prop: 'rate',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber v-model={scope.row.rate} controls={false} />
			}
		}
	])
	// -----------------------抽屉部分结束--------------------------
	// -----------------------弹窗部分--------------------------
	const visible = ref(false)
	const formDataResult = ref({})
	function toResult() {
		formDataResult.value = {}
		visible.value = true
	}
	const ruleResult = [
		{ label: '组织名称', prop: 'orgName' },
		{ label: '责任人', prop: 'owner' }
	]
	async function saveResult() {
		let formDataFmt = {
			...formDataResult.value,
			assOrg: orgName.value,
			assType: form.assType
		}
		try {
			tool.checkRequired(ruleResult, formDataFmt)
		} catch (error) {
			return false
		}
		let ret = await deptTaskApi.editOwner(formDataFmt)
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
