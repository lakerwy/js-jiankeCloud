<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="类型">
				<el-select v-model="form.type" clearable>
					<el-option value="主编"></el-option>
					<el-option value="参编"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="标准类型">
				<el-select v-model="form.standardType" clearable>
					<el-option v-for="(item, index) in standardTypeOption" :key="index" :value="item.label"></el-option>
				</el-select>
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
			:queryApi="standardApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea :title="`标准规范`" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="持有单位" required>
							<el-input placeholder="" v-model="formData.holdingOrg"></el-input>
						</jk-form-item>
						<jk-form-item label="标准名称" required>
							<el-input placeholder="" v-model="formData.name"></el-input>
						</jk-form-item>
						<jk-form-item label="类型" required>
							<el-select v-model="formData.type" clearable>
								<el-option value="主编"></el-option>
								<el-option value="参编"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="标准类型" required>
							<el-select v-model="formData.standardType" clearable>
								<el-option v-for="(item, index) in standardTypeOption" :key="index" :value="item.label"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="参编人员" required>
							<el-input placeholder="" v-model="formData.participants"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>时间信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="发布日期" required>
							<el-date-picker
								type="date"
								v-model="formData.publishDate"
								placeholder="选择日期"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="实施日期" required>
							<el-date-picker
								type="date"
								v-model="formData.effectiveDate"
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
	import standardApi from '@/api/bidDatabase/standardApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { useComDrawer } from '@/views/honor/js/useComDrawer'
	import moment from 'moment'
	import { standardTypeOption } from './scienceOption'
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
			label: '标准名称',
			prop: 'name'
		},
		{
			label: '类型',
			prop: 'type'
		},
		{
			label: '标准类型',
			prop: 'standardType'
		},
		{
			label: '参编人员',
			prop: 'participants'
		},
		{
			label: '发布日期',
			prop: 'publishDate',
			formatter: (row) => (row.publishDate ? moment(row.publishDate).format('YYYY-MM-DD') : '')
		},
		{
			label: '实施日期',
			prop: 'effectiveDate',
			formatter: (row) => (row.effectiveDate ? moment(row.effectiveDate).format('YYYY-MM-DD') : '')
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
		{ label: '标准名称', prop: 'name' },
		{ label: '类型', prop: 'type' },
		{ label: '标准类型', prop: 'standardType' },
		{ label: '参编人员', prop: 'participants' },
		{ label: '发布日期', prop: 'publishDate' },
		{ label: '实施日期', prop: 'effectiveDate' }
	]
	const { tableRef, query, drawer, actionType, formData, add, toEdit, save, resetInfo } = useComDrawer({
		form,
		rules,
		comApi: standardApi
	})
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.getList(true)
	}
	const { del } = useDelete(standardApi.delete, query)
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
