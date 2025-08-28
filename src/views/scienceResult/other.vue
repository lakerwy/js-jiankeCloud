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
			:queryApi="otherTechAchiveApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea :title="`其他`" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="持有单位" required>
							<el-input placeholder="" v-model="formData.holdingOrg"></el-input>
						</jk-form-item>
						<jk-form-item label="名称" required>
							<el-input placeholder="" v-model="formData.name"></el-input>
						</jk-form-item>
						<jk-form-item label="类型" required>
							<el-input placeholder="" v-model="formData.type"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="完成人员">
							<UserSelect v-model="formData.completedPersonnel" v-model:personnelId="formData.completedPersonnelId" />
						</jk-form-item>
						<jk-form-item label="发证单位" required>
							<el-input placeholder="" v-model="formData.issueOrg"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>时间信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="证书时间" required>
							<el-date-picker
								type="date"
								v-model="formData.certDate"
								placeholder="选择日期"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>时间信息</h4>
				<h4>说明</h4>
				<jk-form>
					<tr>
						<jk-form-item label="备注">
							<el-input type="textarea" rows="3" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<AttachInfo v-model="formData.attachments" />
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import UserSelect from '@/views/honor/component/userSelect.vue'
	import otherTechAchiveApi from '@/api/bidDatabase/otherTechAchiveApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { useComDrawer } from '@/views/honor/js/useComDrawer'
	import moment from 'moment'
	// -----------------------检索部分--------------------------
	const form = reactive({
		searchKey: ''
	})
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '持有单位',
			prop: 'holdingOrg'
		},
		{
			label: '名称',
			prop: 'name'
		},
		{
			label: '类型',
			prop: 'type'
		},
		{
			label: '完成人员',
			prop: 'completedPersonnel'
		},
		{
			label: '发证单位',
			prop: 'issueOrg'
		},
		{
			label: '证书时间',
			prop: 'certDate',
			formatter: (row) => (row.certDate ? moment(row.certDate).format('YYYY-MM-DD') : '')
		},
		{
			label: '备注',
			prop: 'memo'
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
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const rules = [
		{ label: '持有单位', prop: 'holdingOrg' },
		{ label: '名称', prop: 'name' },
		{ label: '类型', prop: 'type' },
		{ label: '发证单位', prop: 'issueOrg' },
		{ label: '证书时间', prop: 'certDate' }
	]
	const { tableRef, query, reset, drawer, actionType, formData, add, toEdit, save, resetInfo } = useComDrawer({
		form,
		rules,
		comApi: otherTechAchiveApi
	})
	const { del } = useDelete(otherTechAchiveApi.delete, query)
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
