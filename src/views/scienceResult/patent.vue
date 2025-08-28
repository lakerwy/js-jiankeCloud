<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="申请类型">
				<el-select v-model="form.applyType" clearable>
					<el-option value="实用新型"></el-option>
					<el-option value="发明专利"></el-option>
					<el-option value="外观专利"></el-option>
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
			:queryApi="patentApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea :title="`专利信息`" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="持有单位" required>
							<el-input placeholder="" v-model="formData.holdingOrg"></el-input>
						</jk-form-item>
						<jk-form-item label="专利名称" required>
							<el-input placeholder="" v-model="formData.name"></el-input>
						</jk-form-item>
						<jk-form-item label="申请类型" required>
							<el-select v-model="formData.applyType" clearable>
								<el-option value="实用新型"></el-option>
								<el-option value="发明专利"></el-option>
								<el-option value="外观专利"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="申请号" required>
							<el-input placeholder="" v-model="formData.applyNo"></el-input>
						</jk-form-item>
						<jk-form-item label="专利号">
							<el-input placeholder="" v-model="formData.patentNo"></el-input>
						</jk-form-item>
						<jk-form-item label="发明人">
							<UserSelect v-model="formData.inventor" v-model:personnelId="formData.inventorId" />
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>时间信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="申请日期" required>
							<el-date-picker
								type="date"
								v-model="formData.applyDate"
								placeholder="选择日期"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="专利状态" required>
							<el-select v-model="formData.patentStatus" clearable>
								<el-option value="已下证"></el-option>
								<el-option value="申请中"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="授权日期" required>
							<el-date-picker
								type="date"
								v-model="formData.authDate"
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
	import UserSelect from '@/views/honor/component/userSelect.vue'
	import patentApi from '@/api/bidDatabase/patentApi'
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
			label: '专利名称',
			prop: 'name'
		},
		{
			label: '申请类型',
			prop: 'applyType'
		},
		{
			label: '申请号',
			prop: 'applyNo'
		},
		{
			label: '专利号',
			prop: 'patentNo'
		},
		{
			label: '发明人',
			prop: 'inventor'
		},
		{
			label: '申请日期',
			prop: 'applyDate',
			formatter: (row) => (row.applyDate ? moment(row.applyDate).format('YYYY-MM-DD') : '')
		},
		{
			label: '授权日期',
			prop: 'authDate',
			formatter: (row) => (row.authDate ? moment(row.authDate).format('YYYY-MM-DD') : '')
		},
		{
			label: '专利状态',
			prop: 'patentStatus'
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
		{ label: '专利名称', prop: 'name' },
		{ label: '申请类型', prop: 'applyType' },
		{ label: '申请号', prop: 'applyNo' },
		{ label: '申请日期', prop: 'applyDate' },
		{ label: '专利状态', prop: 'patentStatus' },
		{ label: '授权日期', prop: 'authDate' }
	]
	const { tableRef, query, reset, drawer, actionType, formData, add, toEdit, save, resetInfo } = useComDrawer({
		form,
		rules,
		comApi: patentApi
	})
	const { del } = useDelete(patentApi.delete, query)
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
