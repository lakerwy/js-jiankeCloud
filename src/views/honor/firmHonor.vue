<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="类型">
				<el-select v-model="form.type" clearable>
					<el-option v-for="(item, index) in typeOption" :key="index" :value="item.value"></el-option>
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
			:queryApi="firmHonorApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea :title="`企业荣誉`" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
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
							<el-select v-model="formData.type" clearable>
								<el-option v-for="(item, index) in typeOption" :key="index" :value="item.value"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="证书编号">
							<el-input placeholder="" v-model="formData.certNo"></el-input>
						</jk-form-item>
						<jk-form-item label="发奖单位" required>
							<el-input placeholder="" v-model="formData.awardingOrg"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>时间信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="获奖时间" required>
							<el-date-picker
								type="date"
								v-model="formData.awardDate"
								placeholder="选择日期"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="有效期至" required>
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
				<h4>荣誉奖项说明</h4>
				<jk-form>
					<tr>
						<jk-form-item label="备注">
							<el-input type="textarea" rows="3" v-model="formData.note"></el-input>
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
	import firmHonorApi from '@/api/bidDatabase/firmHonorApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import moment from 'moment'
	import { useComDrawer } from './js/useComDrawer.js'
	import { typeOption } from './js/honorOption'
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
			label: '证书编号',
			prop: 'certNo'
		},
		{
			label: '发奖单位',
			prop: 'awardingOrg'
		},
		{
			label: '获奖时间',
			prop: 'awardDate',
			formatter: (row) => moment(row.awardDate).format('YYYY-MM-DD')
		},
		{
			label: '有效期至',
			prop: 'invalidDate',
			formatter: (row) => moment(row.invalidDate).format('YYYY-MM-DD')
		},
		{
			label: '有效期状态',
			prop: 'validityStatus',
			render: (h, scope) => {
				return (
					<ElTag
						type={
							scope.row.validityStatus == '正常' ? 'success' : scope.row.validityStatus == '已过期' ? 'danger' : 'info'
						}>
						{scope.row.validityStatus}
					</ElTag>
				)
			}
		},
		{
			label: '备注',
			prop: 'note'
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
	const rules = [
		{ label: '持有单位', prop: 'holdingOrg' },
		{ label: '名称', prop: 'name' },
		{ label: '类型', prop: 'type' },
		{ label: '发奖单位', prop: 'awardingOrg' },
		{ label: '获奖时间', prop: 'awardDate' },
		{ label: '有效期至', prop: 'invalidDate' }
	]
	const { tableRef, query, reset, drawer, actionType, formData, add, toEdit, save, resetInfo } = useComDrawer({
		form,
		rules,
		comApi: firmHonorApi
	})
	const { del } = useDelete(firmHonorApi.delete, query)
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
