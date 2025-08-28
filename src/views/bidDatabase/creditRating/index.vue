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
			:queryApi="creditRatingApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea :title="`信用评价`" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="评价单位">
							<el-input placeholder="" v-model="formData.city"></el-input>
						</jk-form-item>
						<jk-form-item label="信息来源">
							<el-input placeholder="" v-model="formData.source"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="查询账号">
							<el-input placeholder="" v-model="formData.account" type="password" show-password></el-input>
						</jk-form-item>
						<jk-form-item label="查询账号密码">
							<el-input placeholder="" v-model="formData.password" type="password" show-password></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>信用分</h4>
				<jk-form>
					<tr>
						<jk-form-item label="信用分">
							<el-input placeholder="" v-model="formData.creditScore"></el-input>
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
	import creditRatingApi from '@/api/bidDatabase/creditRatingApi'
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
			label: '评价城市',
			prop: 'city'
		},
		{
			label: '信息来源',
			prop: 'source'
		},
		{
			label: '查询账号/密码',
			prop: 'account',
			formatter: () => '******'
		},
		{
			label: '最后一次更新时间',
			prop: 'updateTime',
			formatter: (row) => {
				return row.updateTime || row.createTime
			}
		},
		{
			label: '信用分',
			prop: 'creditScore'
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
	const rules = []
	const { tableRef, query, reset, drawer, actionType, formData, add, toEdit, save, resetInfo } = useComDrawer({
		form,
		rules,
		comApi: creditRatingApi
	})
	const { del } = useDelete(creditRatingApi.delete, query)
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
