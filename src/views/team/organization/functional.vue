<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="form.assType" @tab-change="query">
			<el-tab-pane label="季度考核" name="季度考核"></el-tab-pane>
			<el-tab-pane label="年度考核" name="年度考核"></el-tab-pane>
		</el-tabs>
		<el-form :model="form" inline>
			<el-form-item>
				<el-select filterable v-model="form.firstOrgId" placeholder="请选择部门" clearable>
					<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.id"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-date-picker v-model="form.assYear" type="year" value-format="YYYY" placeholder="年份" />
			</el-form-item>
			<el-form-item>
				<el-select v-model="form.isSync" placeholder="是否评分" clearable>
					<el-option value="是"></el-option>
					<el-option value="否"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增目标</el-button>
				<el-button type="primary" @click="toResult">信息变更</el-button>
				<el-button type="primary" @click="toExport">导出Excel</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			v-model="tableData"
			:columns="Columuns"
			:queryApi="teamSummaryApi.deptList"
			:queryParms="form"
		>
		</JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea
				:title="`${orgName}绩效考核-KPI目标登记`"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item :label="orgName == '子公司' ? '子公司名称' : '部门名称'" required>
							<el-select
								value-key="id"
								placeholder=""
								clearable
								filterable
								v-model="formData.orgName"
								@change="
									(v) => {
										formData.orgId = v.id
										formData.orgName = v.name
									}
								"
							>
								<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="责任人">
							<el-select
								v-model="formData.owner"
								clearable
								filterable
								value-key="id"
								@change="
									(val) => {
										formData.owner = val.name
										formData.ownerId = val.id
									}
								"
							>
								<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="考核维度" required>
							<el-select v-model="formData.assType">
								<el-option
									v-for="(item, index) in assTypeOption"
									:key="index"
									:label="item.label"
									:value="item.value"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="考核周期" required>
							<el-date-picker v-model="formData.assYear" type="year" value-format="YYYY" placeholder="年份" />
						</jk-form-item>
					</tr>
					<tr v-if="formData.assType == '季度考核'">
						<jk-form-item label="季度" required>
							<el-select v-model="formData.assSeason" clearable>
								<el-option
									v-for="item in seasonOptions"
									:key="item.value"
									:label="item.label"
									:value="item.value"
								></el-option>
							</el-select>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>
					KPI指标（权重50%）
					<div class="float-right" flex="">
						<el-text
							size="default"
							type="primary"
							class="mr-1 cursor-pointer"
							@click="tool.exportTabelExcel(ColumnA, kpiList)"
							>下载模版</el-text
						>
						<upload-excel multipleHeader :on-success="handleSuccess" />
					</div>
				</h4>
				<JkNewTable
					class="tableArea mb-4"
					size="small"
					v-model="formData.kpiList"
					:columns="ColumnA"
					isAddColumn
				></JkNewTable>
				<h4>相关材料</h4>
				<jk-form>
					<tr>
						<jk-form-item label="附件">
							<XnNewUpload v-model="formData.attach"></XnNewUpload>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注">
							<el-input type="textarea" rows="2" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
		<startProcess ref="startProcessRef" @startSuccess="query()" />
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
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import functionalApi from '@/api/team/organization/functionalApi'
	import functionalAssApi from '@/api/team/organization/functionalAssApi'
	import teamSummaryApi from '@/api/team/teamSummaryApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import TableWarningFunc from './component/TableWarningFunc.vue'
	import { kpiList, useFunctional } from './useFunctional.jsx'
	import { cloneDeep } from 'lodash-es'
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import { useProcessToTask } from '@/utils/hooks/useProcessToTask'
	import { processStatusColor, processStatusFmt, assTypeOption, seasonOptions } from '@/utils/constants'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { ElMessage } from 'element-plus'

	const allUserList = tool.data.get('allUserList')
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	const route = useRoute()
	const orgName = ref(route.meta.title)
	// -----------------------检索部分--------------------------
	const { startProcessRef, toTask } = useProcessToTask()
	const form = reactive({
		assOrg: orgName.value,
		assType: '季度考核'
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			type: 'expand',
			width: 60,
			render: (h, scope) => {
				return (
					<TableWarningFunc assYear={scope.row.assYear} id={scope.row.id} orgId={scope.row.orgId}></TableWarningFunc>
				)
			}
		},
		{
			label: '部门名称',
			prop: 'orgName'
		},
		{
			label: '考核年度',
			prop: 'assYear'
		},
		{
			label: 'KPI指标得分',
			prop: 'kpiScoreTotal'
		},
		{
			label: '预算执行得分',
			prop: 'budgetExecScore'
		},
		{
			label: '集团经营业绩得分',
			prop: 'groupScore'
		},
		{
			label: '部门履职情况得分',
			prop: 'orgDutyScore'
		},
		{
			label: '加分（累计）',
			prop: 'addScoreTotal'
		},
		{
			label: '减分（累计）',
			prop: 'minusScoreTotal'
		},
		{
			label: '绩效评估状态',
			prop: 'assStatus',
			render: (h, scope) => {
				return (
					<ElTag type={processStatusColor[scope.row.assStatus] || 'info'}>
						{processStatusFmt[scope.row.assStatus] || '未发起'}
					</ElTag>
				)
			}
		},
		{
			label: '总分',
			prop: 'totalScore'
		},
		{
			label: '评定等级',
			prop: 'assLevel'
		},
		{
			label: '评定系数',
			prop: 'assFactor'
		},
		{
			label: '操作',
			prop: 'controls',
			width: 280,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')}>
							查看目标
						</ElButton>
						<ElButton size="small" type="primary" onClick={() => toTaskEdit(scope.row)}>
							目标调整
						</ElButton>
						{!scope.row.assProcessInstanceId && (
							<ElButton size="small" type="primary" onClick={() => toTaskEdit(scope.row, '绩效评估')}>
								绩效评估
							</ElButton>
						)}
						{scope.row.assProcessInstanceId && (
							<ElButton size="small" type="primary" onClick={() => toView(scope.row, 'see')}>
								查看绩效
							</ElButton>
						)}
						<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
							删除
						</ElButton>
					</div>
				)
			}
		}
	])
	function query() {
		nextTick(() => {
			tableRef.value.getList()
		})
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			if (!['assOrg', 'assType'].includes(key)) form[key] = ''
		})
		nextTick(() => {
			tableRef.value.getList(true)
		})
	}
	const { del } = useDelete(functionalApi.delete, query)
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = 'add'
		formData.value.kpiList = cloneDeep(kpiList)
		drawer.value = true
	}
	async function toEdit(row, type) {
		let res = await functionalApi.detail({
			id: row.id
		})
		if (res.code == 200) {
			formData.value = {
				...res.data,
				assYear: String(row.assYear)
			}
			actionType.value = type
			drawer.value = true
		}
	}
	async function toTaskEdit(row, type) {
		if (type == '绩效评估') {
			let res = await functionalAssApi.getData({
				id: row.id
			})
			if (res.code == 200) {
				let temp = {
					...res.data,
					orgName: row.orgName,
					owner: row.owner,
					assType: row.assType,
					assYear: String(row.assYear),
					goalId: row.id
				}
				toTask(temp, '职能部门绩效评估（年度）')
			}
		} else {
			let res = await functionalApi.detail({
				id: row.id
			})
			if (res.code == 200) {
				let temp = {
					...res.data,
					assYear: String(row.assYear),
					goalId: res.data.id,
					perfGoalType: orgName.value
				}
				delete temp.id
				toTask(temp, '职能部门绩效考核-KPI目标调整')
			}
		}
	}
	const rules = []
	const save = async () => {
		let formDataFmt = {
			...formData.value,
			assOrg: orgName.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret =
			actionType.value == 'edit' ? await functionalApi.edit(formDataFmt) : await functionalApi.add(formDataFmt)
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
	const { ColumnA, handleSuccess } = useFunctional({ formData })
	// -----------------------抽屉部分结束--------------------------
	const tableData = ref([])
	function toExport() {
		tool.exportTabelExcel(Columuns, tableData.value)
	}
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
		let ret = await functionalApi.editOwner(formDataFmt)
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
	// 查看绩效
	const processDetailRef = ref()
	async function toView(row, type) {
		if (row.assProcessInstanceId) {
			processDetailRef.value.onOpen({ id: row.assProcessInstanceId })
		} else {
			ElMessage.error('发生错误,没有流程id')
		}
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
