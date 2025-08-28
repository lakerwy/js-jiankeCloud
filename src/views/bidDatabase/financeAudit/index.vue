<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-tabs v-model="activeName" class="demo-tabs">
			<el-tab-pane label="审计报告" name="first">
				<el-button class="mb-4" style="float: right" type="primary" @click="add">+新增</el-button>
				<JkNewTable
					ref="tableRef"
					:columns="Columuns"
					:queryApi="financeAuditApi.page"
					:queryParms="form"
					hasPage
				></JkNewTable>
			</el-tab-pane>
			<el-tab-pane label="近3年财务状况表" name="second"> <FinancialSheet /> </el-tab-pane>
		</el-tabs>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea :title="`审计报告`" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="名称" required>
							<el-input placeholder="" v-model="formData.name"></el-input>
						</jk-form-item>
						<jk-form-item label="年度" required>
							<el-select v-model="formData.year" clearable>
								<el-option v-for="item in previousFourYearsArray" :value="item" :key="item"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="审计单位" required>
							<el-input placeholder="" v-model="formData.auditorCompany"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="财务报表摘要" required>
							<el-input type="textarea" rows="3" v-model="formData.summary"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>附件信息</h4>
				<AttachInfo v-model="formData.attachments" />
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import financeAuditApi from '@/api/bidDatabase/financeAuditApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { useComDrawer } from '@/views/honor/js/useComDrawer'
	import moment from 'moment'
	import FinancialSheet from './FinancialSheet.vue'
	// -----------------------检索部分--------------------------
	const activeName = ref('first')
	const getPreviousFourYears = () => {
		const currentYear = new Date().getFullYear()
		const years = []
		for (let i = 0; i < 4; i++) {
			years.push(currentYear - i)
		}
		return years
	}
	const previousFourYearsArray = getPreviousFourYears()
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
			label: '名称',
			prop: 'name'
		},
		{
			label: '年度',
			prop: 'year'
		},
		{
			label: '审计单位',
			prop: 'auditorCompany'
		},
		{
			label: '财务报表摘要',
			prop: 'summary'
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
		{ label: '名称', prop: 'name' },
		{ label: '年度', prop: 'year' },
		{ label: '审计单位', prop: 'auditorCompany' }
	]
	const { tableRef, query, reset, drawer, actionType, formData, add, toEdit, save, resetInfo } = useComDrawer({
		form,
		rules,
		comApi: financeAuditApi
	})
	const { del } = useDelete(financeAuditApi.delete, query)
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
