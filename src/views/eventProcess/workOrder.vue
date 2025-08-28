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
			:queryApi="workOrderApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea title="工单处理" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<jk-form>
					<tr>
						<jk-form-item label="需求部门">
							<el-input placeholder="" v-model="formData.dept"></el-input>
						</jk-form-item>
						<jk-form-item label="系统故障">
							<el-input placeholder="" v-model="formData.omType"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="需求提出人">
							<el-input placeholder="" v-model="formData.sender"></el-input>
						</jk-form-item>
						<jk-form-item label="联系人">
							<el-input placeholder="" v-model="formData.contact"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="工单故障">
							<el-input type="textarea" rows="3" placeholder="" v-model="formData.content"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="故障现场原因">
							<el-input type="textarea" rows="3" placeholder="" v-model="formData.reason"></el-input>
						</jk-form-item>
						<jk-form-item label="处理过程">
							<el-input type="textarea" rows="3" placeholder="" v-model="formData.process"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="主管领导意见">
							<el-input placeholder="" v-model="formData.managJson"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="处理工程师">
							<el-input placeholder="" v-model="formData.dealJson"></el-input>
						</jk-form-item>
						<jk-form-item label="处理日期">
							<el-date-picker
								type="datetime"
								v-model="formData.omTime"
								placeholder="选择日期"
								className="time-picker"
								format="YYYY-MM-DD HH:mm"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注">
							<el-input type="textarea" rows="3" placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import workOrderApi from '@/api/eventProcess/workOrderApi'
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
			label: '需求部门',
			prop: 'dept'
		},
		{
			label: '系统故障',
			prop: 'omType'
		},
		{
			label: '需求提出人',
			prop: 'sender'
		},
		{
			label: '联系人',
			prop: 'contact'
		},
		{
			label: '工单故障',
			prop: 'content'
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
	const { del } = useDelete(workOrderApi.delete, query)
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
			...row
		}
		actionType.value = type
		drawer.value = true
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
		const ret = actionType.value == 'edit' ? await workOrderApi.edit(formDataFmt) : await workOrderApi.add(formDataFmt)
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
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
