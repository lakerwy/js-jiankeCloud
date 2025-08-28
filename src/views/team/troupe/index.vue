<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item>
				<el-date-picker v-model="form.assYear" type="year" value-format="YYYY" placeholder="年份" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增目标</el-button>
				<el-button type="primary" @click="() => tableRef.toExcel()">导出Excel</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable ref="tableRef" :columns="Columuns" :queryApi="teamSummaryApi.teamList" :queryParms="form"> </JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea
				title="班子绩效考核-KPI目标登记"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="被考核人" required>
							<el-select
								v-model="formData.assessorName"
								clearable
								filterable
								value-key="id"
								@change="
									(val) => {
										formData.assessorName = val.name
										formData.assessorId = val.id
									}
								"
							>
								<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="绩效评估类别" required>
							<el-select v-model="formData.perfAssType" @change="setPerType">
								<el-option value="职能类"></el-option>
								<el-option value="业务类"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="考核类型" required>
							<el-input placeholder="" v-model="formData.assType" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="考核周期" required>
							<el-date-picker v-model="formData.assYear" type="year" value-format="YYYY" placeholder="年份" />
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>
					KPI指标（权重60%）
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
					:isAddColumn="formData.perfAssType !== '业务类'"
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
		<CompleteDrawer ref="completeDrawerRef" @success="query()" />
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import troupeAssApi from '@/api/team/troupeAssApi'
	import troupeApi from '@/api/team/troupeApi'
	import teamSummaryApi from '@/api/team/teamSummaryApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import TableWarning from './component/TableWarning.vue'
	import { kpiList, useTroupe } from './useTroupe'
	import { cloneDeep } from 'lodash-es'
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import { useProcessToTask } from '@/utils/hooks/useProcessToTask'
	import CompleteDrawer from './component/CompleteDrawer.vue'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import {ElMessage} from "element-plus";

	const allUserList = tool.data.get('allUserList')
	// -----------------------检索部分--------------------------
	const { startProcessRef, toTask } = useProcessToTask()
	const form = reactive({})
	const tableRef = ref()
	const Columuns = ref([
		{
			type: 'expand',
			width: 60,
			render: (h, scope) => {
				return <TableWarning assYear={scope.row.assYear} id={scope.row.id}></TableWarning>
			}
		},
		{
			label: '被考核人',
			prop: 'assessorName'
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
			label: '管理指标得分',
			prop: 'manageScore'
		},
		{
			label: 'BPI指标得分',
			prop: 'groupScore'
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
			prop: 'assStatus'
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
			width: 255,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')}>
							查看目标
						</ElButton>
						{
							scope.row.assProcessInstanceId && <ElButton size="small" type="primary" onClick={() => toView(scope.row, 'see')}>
								查看绩效
							</ElButton>
						}

						<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
							删除
						</ElButton>
						<el-dropdown placement="bottom" class="align-middle">

							{{
								default: ()=>(
									<el-text className="text-[13px] ml-3 cursor-pointer text-[#40a9ff]" type="primary">更多></el-text>
								),
								dropdown: () => (
									<>
										<el-dropdown-item onClick={() => toTaskEdit(scope.row)}>目标调整</el-dropdown-item>
										<el-dropdown-item onClick={() => toComplete(scope.row)}>完成值导入</el-dropdown-item>
										<el-dropdown-item onClick={() => toTaskEdit(scope.row, '绩效评估')}>绩效评估</el-dropdown-item>
									</>
								)
							}}
						</el-dropdown>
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
			form[key] = ''
		})
		nextTick(() => {
			tableRef.value.getList(true)
		})
	}
	const { del } = useDelete(troupeApi.delete, query)
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = 'add'
		formData.value.assType = '年度考核'
		formData.value.kpiList = cloneDeep(kpiList)
		drawer.value = true
	}
	async function toEdit(row, type) {
		let res = await troupeApi.detail({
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
			let res = await troupeAssApi.getData({
				id: row.id
			})
			if (res.code == 200) {
				let temp = {
					...res.data,
					assessorName: row.assessorName,
					assYear: String(row.assYear),
					perfAssType: row.perfAssType,
					goalId: row.id
				}
				toTask(temp, '班子绩效评估（年度）')
			}
		} else {
			let res = await troupeApi.detail({
				id: row.id
			})
			if (res.code == 200) {
				let temp = {
					...res.data,
					assYear: String(row.assYear),
					goalId: row.id,
					perfGoalType: '班子'
				}
				delete temp.id
				toTask(temp, '班子绩效考核-KPI目标调整')
			}
		}
	}
	const rules = []
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret = actionType.value == 'edit' ? await troupeApi.edit(formDataFmt) : await troupeApi.add(formDataFmt)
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
	const { ColumnA, handleSuccess } = useTroupe({ formData })
	function setPerType() {
		if (formData.value.perfAssType == '职能类') {
			formData.value.kpiList = [kpiList[0], kpiList[2], kpiList[3]]
		} else {
			formData.value.kpiList = cloneDeep(kpiList)
		}
	}
	// -----------------------抽屉部分结束--------------------------
	//完成值导入
	const completeDrawerRef = ref()
	async function toComplete(row) {
		let res = await troupeApi.detail({
			id: row.id
		})
		if (res.code == 200) {
			completeDrawerRef.value.open({
				assYear: String(row.assYear),
				goalId: res.data.id,
				perfAssType: res.data.perfAssType,
				assType: res.data.assType,
				assessorName: res.data.assessorName,
			})
		}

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
