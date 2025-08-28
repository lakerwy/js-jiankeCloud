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
			:queryApi="creditApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea :title="`信誉情况`" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="被拉黑单位" required>
							<el-input placeholder="" v-model="formData.unitName"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="被拉黑原因" required>
							<el-input placeholder="" v-model="formData.reason"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="被拉黑时间" required>
							<el-date-picker
								type="date"
								v-model="formData.blacklistDate"
								placeholder="选择日期"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import creditApi from '@/api/bidDatabase/creditApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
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
			label: '被拉黑单位',
			prop: 'unitName'
		},
		{
			label: '被拉黑原因',
			prop: 'reason'
		},
		{
			label: '被拉黑时间',
			prop: 'blacklistDate'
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
		{ label: '被拉黑单位', prop: 'unitName' },
		{ label: '被拉黑原因', prop: 'reason' },
		{ label: '被拉黑时间', prop: 'blacklistDate' }
	]
	const { tableRef, query, reset, drawer, actionType, formData, add, toEdit, save, resetInfo } = useComDrawer({
		form,
		rules,
		comApi: creditApi,
		hasAttachments: true
	})
	const { del } = useDelete(creditApi.delete, query)
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
