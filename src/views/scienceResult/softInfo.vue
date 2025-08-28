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
			:queryApi="softInfoApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea :title="`软著信息`" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="持有单位" required>
							<el-input placeholder="" v-model="formData.holdingOrg"></el-input>
						</jk-form-item>
						<jk-form-item label="软著名称" required>
							<el-input placeholder="" v-model="formData.name"></el-input>
						</jk-form-item>
						<jk-form-item label="著作权人" required>
							<el-input placeholder="" v-model="formData.owner"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="登记号" required>
							<el-input placeholder="" v-model="formData.registerNo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>时间信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="下证日期" required>
							<el-date-picker
								type="date"
								v-model="formData.authDate"
								placeholder="选择日期"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="首次发表日期" required>
							<el-date-picker
								type="date"
								v-model="formData.firstPublishDate"
								placeholder="选择日期"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="有效期至">
							<el-date-picker
								type="date"
								v-model="formData.invalidDate"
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
	import softInfoApi from '@/api/bidDatabase/softInfoApi'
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
			label: '软著名称',
			prop: 'name'
		},
		{
			label: '著作权人',
			prop: 'owner'
		},
		{
			label: '登记号',
			prop: 'registerNo'
		},
		{
			label: '下证日期',
			prop: 'authDate',
			formatter: (row) => (row.authDate ? moment(row.authDate).format('YYYY-MM-DD') : '')
		},
		{
			label: '首次发表日期',
			prop: 'firstPublishDate',
			formatter: (row) => (row.firstPublishDate ? moment(row.firstPublishDate).format('YYYY-MM-DD') : '')
		},
		{
			label: '软著状态',
			prop: 'copyrightStatus'
		},
		{
			label: '有效期至',
			prop: 'invalidDate',
			formatter: (row) => (row.invalidDate ? moment(row.invalidDate).format('YYYY-MM-DD') : '')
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
		{ label: '软著名称', prop: 'name' },
		{ label: '著作权人', prop: 'owner' },
		{ label: '登记号', prop: 'registerNo' },
		{ label: '下证日期', prop: 'authDate' },
		{ label: '首次发表日期', prop: 'firstPublishDate' }
	]
	const { tableRef, query, reset, drawer, actionType, formData, add, toEdit, save, resetInfo } = useComDrawer({
		form,
		rules,
		comApi: softInfoApi
	})
	const { del } = useDelete(softInfoApi.delete, query)
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
