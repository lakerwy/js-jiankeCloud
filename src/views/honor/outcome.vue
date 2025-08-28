<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="专业">
				<el-select v-model="form.profession" clearable>
					<el-option v-for="(item, index) in professionOption" :key="index" :value="item.label"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="级别">
				<el-select v-model="form.level" clearable>
					<el-option v-for="(item, index) in levelOption" :key="index" :value="item.label"></el-option>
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
			:queryApi="honorAwardApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea
				:title="`${route.meta.title}`"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="持有单位" required>
							<el-input placeholder="" v-model="formData.holdingOrg"></el-input>
						</jk-form-item>
						<jk-form-item label="名称" required>
							<el-input placeholder="" v-model="formData.prjName"></el-input>
						</jk-form-item>
						<jk-form-item label="活动名称" required>
							<el-input placeholder="" v-model="formData.activityName"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="评奖单位" required>
							<el-input placeholder="" v-model="formData.awardingOrg"></el-input>
						</jk-form-item>
						<jk-form-item label="专业" required>
							<el-select v-model="formData.profession" clearable>
								<el-option v-for="(item, index) in professionOption" :key="index" :value="item.label"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="获奖等级">
							<el-input placeholder="" v-model="formData.awardLevel"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="级别" required>
							<el-select v-model="formData.level" clearable>
								<el-option v-for="(item, index) in levelOption" :key="index" :value="item.label"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="完成人员">
							<UserSelect v-model="formData.completedPersonnel" v-model:personnelId="formData.completedPersonnelId" />
						</jk-form-item>
						<jk-form-item label="证书编号">
							<el-input placeholder="" v-model="formData.certNo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>时间信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="申报时间" required>
							<el-date-picker
								type="date"
								v-model="formData.declareDate"
								placeholder="选择日期"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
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
	import UserSelect from './component/userSelect.vue'
	import honorAwardApi from '@/api/bidDatabase/honorAwardApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { useComDrawer } from './js/useComDrawer.js'
	import moment from 'moment'
	import { professionOption, levelOption } from './js/honorOption'

	const route = useRoute()
	// -----------------------检索部分--------------------------
	const form = reactive({
		searchKey: '',
		type: route.meta.title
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
			prop: 'prjName'
		},
		{
			label: '活动名称',
			prop: 'activityName'
		},
		{
			label: '评奖单位',
			prop: 'awardingOrg'
		},
		{
			label: '专业',
			prop: 'profession'
		},
		{
			label: '获奖等级',
			prop: 'awardLevel'
		},
		{
			label: '级别',
			prop: 'level'
		},
		{
			label: '完成人员',
			prop: 'completedPersonnel'
		},
		{
			label: '申报时间',
			prop: 'declareDate',
			formatter: (row) => (row.declareDate ? moment(row.declareDate).format('YYYY-MM-DD') : '')
		},
		{
			label: '证书时间',
			prop: 'certDate',
			formatter: (row) => (row.certDate ? moment(row.certDate).format('YYYY-MM-DD') : '')
		},
		{
			label: '证书编号',
			prop: 'certNo'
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
	// -----------------------抽屉部分--------------------------
	const rules = [
		{ label: '持有单位', prop: 'holdingOrg' },
		{ label: '名称', prop: 'prjName' },
		{ label: '活动名称', prop: 'activityName' },
		{ label: '评奖单位', prop: 'awardingOrg' },
		{ label: '专业', prop: 'profession' },
		{ label: '级别', prop: 'level' },
		{ label: '申报时间', prop: 'declareDate' },
		{ label: '证书时间', prop: 'certDate' }
	]
	const { tableRef, query, reset, drawer, actionType, formData, add, toEdit, save, resetInfo } = useComDrawer({
		form,
		rules,
		comApi: honorAwardApi,
		hasType: true
	})
	const { del } = useDelete(honorAwardApi.delete, query)
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
