<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="eventProcessApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea title="事件处理单" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<jk-form>
					<tr>
						<jk-form-item label="事件编号">
							<el-input placeholder="" v-model="formData.eventNo"></el-input>
						</jk-form-item>
						<jk-form-item label="事件分类">
							<el-input placeholder="" v-model="formData.eventType"></el-input>
						</jk-form-item>
						<jk-form-item label="事件影响度">
							<el-input placeholder="" v-model="formData.eventAffect"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="客户名称">
							<el-input placeholder="" v-model="formData.ctName"></el-input>
						</jk-form-item>
						<jk-form-item label="事件优先级">
							<el-input placeholder="" v-model="formData.eventPriority"></el-input>
						</jk-form-item>
						<jk-form-item label="事件紧急度">
							<el-input placeholder="" v-model="formData.eventLevel"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="所属项目">
							<el-input placeholder="" v-model="formData.prjName"></el-input>
						</jk-form-item>
						<jk-form-item label="事件请求人">
							<el-input placeholder="" v-model="formData.eventSender"></el-input>
						</jk-form-item>
						<jk-form-item label="事件处理人">
							<el-input placeholder="" v-model="formData.eventDealer"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="事件创建时间">
							<el-input placeholder="" v-model="formData.createTime" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="事件响应时间">
							<el-date-picker
								type="datetime"
								v-model="formData.eventTime"
								placeholder="选择日期"
								className="time-picker"
								format="YYYY-MM-DD HH:mm"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>事件描述</h4>
				<jk-form>
					<tr>
						<jk-form-item label="事件标题">
							<el-input placeholder="" v-model="formData.eventTitle"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="事件内容">
							<el-input type="textarea" rows="3" v-model="formData.eventContent"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>事件处理过程</h4>
				<JkNewTable
					class="tableArea mb-4"
					size="small"
					v-model="formData.eventJson"
					:columns="eventColumns"
					isAddColumn
				></JkNewTable>
				<h4>事件满意度回馈</h4>
				<jk-form>
					<tr>
						<jk-form-item label="事件处理人">
							<el-input placeholder="" v-model="formData.dealer"></el-input>
						</jk-form-item>
						<jk-form-item label="事解决时间">
							<el-date-picker
								type="datetime"
								v-model="formData.dealTime"
								placeholder="选择日期"
								className="time-picker"
								format="YYYY-MM-DD HH:mm"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="客户满意度">
							<el-select v-model="formData.ctScore">
								<el-option label="1：非常不满意"></el-option>
								<el-option label="2：不满意"></el-option>
								<el-option label="3：可以接受"></el-option>
								<el-option label="4：满意"></el-option>
								<el-option label="5：非常满意"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="客户签字">
							<el-input rows="3" v-model="formData.ctSign"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import eventProcessApi from '@/api/eventProcess/eventProcessApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	// -----------------------检索部分--------------------------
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
			label: '事件单号',
			prop: 'eventNo'
		},
		{
			label: '事件分类',
			prop: 'eventType'
		},
		{
			label: '事件影响度',
			prop: 'eventAffect'
		},
		{
			label: '客户名称',
			prop: 'ctName'
		},
		{
			label: '事件优先级',
			prop: 'eventPriority'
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
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'edit')}>
							编辑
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
			form[key] = ''
		})
		tableRef.value.getList(true)
	}
	const { del } = useDelete(eventProcessApi.delete, query)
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
		formData.value = {
			...row,
			eventJson: row.eventJson ? JSON.parse(row.eventJson) : []
		}
		actionType.value = type
		drawer.value = true
	}
	const rules = []
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		if (formDataFmt.eventJson) formDataFmt.eventJson = JSON.stringify(formDataFmt.eventJson)
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret =
			actionType.value == 'edit' ? await eventProcessApi.edit(formDataFmt) : await eventProcessApi.add(formDataFmt)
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
	const eventColumns = ref([
		{
			label: '编号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '处理步骤',
			prop: 'procedure',
			render: (h, scope) => {
				return <el-input placeholder="" v-model={scope.row.procedure}></el-input>
			}
		},
		{
			label: '时间',
			prop: 'time',
			render: (h, scope) => {
				return (
					<ElDatePicker
						type="datetime"
						v-model={scope.row.time}
						placeholder="选择日期"
						className="time-picker"
						style="width: 100%"
						format="YYYY-MM-DD HH:mm"
						value-format="YYYY-MM-DD HH:mm:ss"></ElDatePicker>
				)
			}
		},
		{
			label: '责任人',
			prop: 'charge',
			render: (h, scope) => {
				return <el-input placeholder="" v-model={scope.row.charge}></el-input>
			}
		}
	])
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
