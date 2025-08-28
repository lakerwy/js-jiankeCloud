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
			:queryApi="noveltyApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea :title="`查新`" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="持有单位" required>
							<el-input placeholder="" v-model="formData.holdingOrg"></el-input>
						</jk-form-item>
						<jk-form-item label="名称" required>
							<el-input placeholder="" v-model="formData.prjName"></el-input>
						</jk-form-item>
						<jk-form-item label="报告编号" required>
							<el-input placeholder="" v-model="formData.reportNo"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="查新目的" required>
							<el-input placeholder="" v-model="formData.purpose"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>时间信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="委托日期" required>
							<el-date-picker
								type="date"
								v-model="formData.entrustDate"
								placeholder="选择日期"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="完成日期" required>
							<el-date-picker
								type="date"
								v-model="formData.finishDate"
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
	import noveltyApi from '@/api/bidDatabase/noveltyApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { useComDrawer } from '../honor/js/useComDrawer.js'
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
			label: '项目名称',
			prop: 'prjName'
		},
		{
			label: '报告编号',
			prop: 'reportNo'
		},
		{
			label: '查新目的',
			prop: 'purpose'
		},
		{
			label: '委托日期',
			prop: 'entrustDate',
			formatter: (row) => (row.entrustDate ? moment(row.entrustDate).format('YYYY-MM-DD') : '')
		},
		{
			label: '完成日期',
			prop: 'finishDate',
			formatter: (row) => (row.finishDate ? moment(row.finishDate).format('YYYY-MM-DD') : '')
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
		{ label: '名称', prop: 'prjName' },
		{ label: '报告编号', prop: 'reportNo' },
		{ label: '查新目的', prop: 'purpose' },
		{ label: '委托日期', prop: 'entrustDate' },
		{ label: '完成日期', prop: 'finishDate' }
	]
	const { tableRef, query, reset, drawer, actionType, formData, add, toEdit, save, resetInfo } = useComDrawer({
		form,
		rules,
		comApi: noveltyApi
	})
	const { del } = useDelete(noveltyApi.delete, query)
	// -----------------------抽屉部分结束--------------------------
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
