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
			:queryApi="taxBracketsApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea :title="`纳税等级评价`" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="名称">
							<el-input placeholder="" v-model="formData.name"></el-input>
						</jk-form-item>
						<jk-form-item label="纳税人名称">
							<el-input placeholder="" v-model="formData.taxpayerName"></el-input>
						</jk-form-item>
						<jk-form-item label="统一社会信用代码">
							<el-input placeholder="" v-model="formData.unifiedSocialCreditCode"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>评价结果</h4>
				<jk-form>
					<tr>
						<jk-form-item label="纳税信用评价得分">
							<el-input placeholder="" v-model="formData.taxCreditScore"></el-input>
						</jk-form-item>
						<jk-form-item label="年度评价结果">
							<el-select v-model="formData.annualEvaluationResult" clearable>
								<el-option value="A"></el-option>
								<el-option value="B"></el-option>
								<el-option value="C"></el-option>
								<el-option value="D"></el-option>
								<el-option value="黑名单"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>时间信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="出具时间">
							<el-date-picker
								type="date"
								v-model="formData.issueDate"
								placeholder="选择日期"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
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
	import taxBracketsApi from "@/api/bidDatabase/taxBracketsApi";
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
			label: '名称',
			prop: 'name'
		},
		{
			label: '纳税人名称',
			prop: 'taxpayerName'
		},
		{
			label: '统一社会信用码',
			prop: 'unifiedSocialCreditCode'
		},
		{
			label: '纳税信用评价得分',
			prop: 'taxCreditScore'
		},
		{
			label: '年度评价结果',
			prop: 'annualEvaluationResult'
		},
		{
			label: '出具时间',
			prop: 'issueDate'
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
		comApi: taxBracketsApi
	})
	const { del } = useDelete(taxBracketsApi.delete, query)
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
