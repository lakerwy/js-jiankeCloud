<template>
	<div class="p-4" flex="box:first" style="overflow: revert">
		<LeftProjectList @changeItem="changeItem" />
		<div class="ml-6">
			<el-form :model="form" inline>
				<el-form-item label="关键词">
					<el-input placeholder="" v-model="form.searchKey"></el-input>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="query">查询</el-button>
					<el-button @click="reset">重置</el-button>
					<el-button type="primary" @click="add">新增</el-button>
				</el-form-item>
				<TextTab v-model="isCardTab" :tabNames="['列表', '甘特图']" />
				<div v-if="isCardTab">
					<JkGantt :taskData="taskData" />
				</div>
				<JkNewTable
					:showTable="!isCardTab"
					ref="tableRef"
					v-model="tableList"
					:columns="Columuns"
					:queryApi="planningApi.page"
					:queryParms="form"
					hasPage
					noQuery
				></JkNewTable>
			</el-form>
			<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
				<JkFormArea title="任务详细信息" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
					<h4>基本信息 Basic Information</h4>
					<jk-form>
						<tr>
							<jk-form-item label="项目名称" required>
								<el-input placeholder="" v-model="formProject.bizPrjName" disabled></el-input>
							</jk-form-item>
							<jk-form-item label="项目编号">
								<el-input placeholder="" v-model="formProject.bizPrjSn" disabled></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="任务名称" required>
								<el-input placeholder="" v-model="formData.taskName"></el-input>
							</jk-form-item>
							<jk-form-item label="责任人" required>
								<el-select
									v-model="formData.taskLeaderName"
									clearable
									filterable
									value-key="id"
									@change="
										(val) => {
											formData.taskLeaderName = val.name
											formData.taskLeaderId = val.id
										}
									"
								>
									<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
								</el-select>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="计划开始日期" required>
								<el-date-picker
									type="date"
									style="width: 100%"
									v-model="formData.taskPlanStartDate"
									placeholder="选择日期"
									value-format="YYYY-MM-DD"
								></el-date-picker>
							</jk-form-item>
							<jk-form-item label="计划结束日期" required>
								<el-date-picker
									type="date"
									style="width: 100%"
									v-model="formData.taskPlanEndDate"
									placeholder="选择日期"
									value-format="YYYY-MM-DD"
								></el-date-picker>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="实际开始日期">
								<el-date-picker
									type="date"
									style="width: 100%"
									v-model="formData.taskRealStartDate"
									placeholder="选择日期"
									value-format="YYYY-MM-DD"
								></el-date-picker>
							</jk-form-item>
							<jk-form-item label="实际结束日期">
								<el-date-picker
									type="date"
									style="width: 100%"
									v-model="formData.taskRealEndDate"
									placeholder="选择日期"
									value-format="YYYY-MM-DD"
								></el-date-picker>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="实际工期天数">
								<el-input-number min="0" :controls="false" v-model="formData.taskRealDates"></el-input-number>
							</jk-form-item>
							<jk-form-item label="任务完成进度百分比(%)" required>
								<el-input-number min="0" :controls="false" v-model="formData.taskFinishRate"></el-input-number>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="任务描述">
								<el-input
									type="textarea"
									:autosize="{ minRows: 3 }"
									placeholder=""
									v-model="formData.taskDesc"
								></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="更新人">
								<el-select :model-value="formData.updateUser || formData.createUser" disabled>
									<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item.id">
									</el-option>
								</el-select>
							</jk-form-item>
							<jk-form-item label="更新时间">
								<el-input placeholder="" :model-value="formData.updateTime || formData.createTime" disabled></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
				</JkFormArea>
			</el-drawer>
		</div>
	</div>
</template>

<script setup lang="jsx">
	import planningApi from '@/api/projectLedger/planningApi'
	import LeftProjectList from './component/LeftProjectList.vue'
	import moment from 'moment'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import TextTab from './component/TextTab.vue'
	import { taskStatusType } from '@/utils/constants'

	const allUserList = tool.data.get('allUserList')
	const isCardTab = ref(false)

	const userInfo = ref(tool.data.get('USER_INFO'))
	const formProject = ref({})
	function changeItem(item) {
		form.porProjectId = item.id
		formProject.value = item
		query()
	}
	const form = reactive({
		searchKey: '',
		porProjectId: ''
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 55,
			align: 'center',
			notExport: true
		},
		{
			label: '任务名称',
			prop: 'taskName'
		},
		{
			label: '任务状态',
			prop: 'taskStatus',
			render: (h, scope) => {
				return (
					<el-select clearable v-model={scope.row.taskStatus} onChange={(val) => changeTask(scope.row, val)}>
						{taskStatusType.map((item, index) => {
							return <el-option label={item.label} value={item.value} key={index}></el-option>
						})}
					</el-select>
				)
			}
		},
		{
			label: '任务责任人',
			prop: 'taskLeaderName'
		},
		{
			label: '任务开始日期',
			prop: 'taskRealStartDate'
		},
		{
			label: '计划完成日期',
			prop: 'taskPlanEndDate'
		},
		{
			label: '实际完成日期',
			prop: 'taskRealEndDate'
		},
		{
			label: '实际工期天数',
			prop: 'taskRealDates'
		},
		{
			label: '完成进度',
			prop: 'taskFinishRate',
			render: (h, scope) => {
				if (scope.row.taskFinishRate) return scope.row.taskFinishRate + '%'
			}
		},
		{
			label: '任务描述',
			prop: 'taskDesc',
			width: 160,
			showOverflowTooltip: true
		},
		{
			label: '操作',
			prop: 'controls',
			width: 140,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')}>
							详情
						</ElButton>
						<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
							删除
						</ElButton>
					</div>
				)
			}
		}
	])
	function query() {
		tableRef.value.getList()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			if (key !== 'porProjectId') form[key] = ''
		})
		tableRef.value.getList(true)
	}
	const { del } = useDelete(planningApi.delete, query)
	const tableList = ref([])
	const taskData = computed(() => {
		return tableList.value.map((item) => {
			return {
				id: item.id,
				text: item.taskName,
				start_date: item.taskRealStartDate ? moment(item.taskRealStartDate).format('DD-MM-YYYY') : '',
				end_date: item.taskPlanEndDate ? moment(item.taskPlanEndDate).format('DD-MM-YYYY') : '',
				progress: tool.NumberFormat(item.taskFinishRate / 100)
			}
		})
	})
	function changeTask(row, val) {
		formData.value = {
			...row,
			taskStatus: val
		}
		actionType.value = 'edit'
		save(true)
	}
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = 'add'
		drawer.value = true
	}
	async function toEdit(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
	}
	const rules = [
		{ label: '任务名称', prop: 'taskName' },
		{ label: '责任人', prop: 'taskLeaderName' },
		{ label: '计划开始日期', prop: 'taskPlanStartDate' },
		{ label: '计划结束日期', prop: 'taskPlanEndDate' },
		{ label: '任务完成进度百分比', prop: 'taskFinishRate' }
	]
	const save = async (noChecked) => {
		let formDataFmt = {
			...formData.value,
			porProjectId: form.porProjectId
		}
		try {
			if (!noChecked) tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret = actionType.value == 'edit' ? await planningApi.edit(formDataFmt) : await planningApi.add(formDataFmt)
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
	// -----------------------抽屉部分结束--------------------------
</script>

<style scoped lang="scss"></style>
