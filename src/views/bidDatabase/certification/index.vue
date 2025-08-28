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
			:queryApi="certificationApi.page"
			:queryParms="form"
			hasPage
			hasToExcel
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea :title="`资质证照`" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="资质名称" required>
							<el-input placeholder="" v-model="formData.ziZhiName"></el-input>
						</jk-form-item>
						<jk-form-item label="资质类别" required>
							<el-select filterable placeholder="请选择" clearable v-model="formData.type">
								<el-option v-for="(item, index) in ZZLB" :key="index" :label="item.name" :value="item.name"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="资质证书号">
							<el-input placeholder="" v-model="formData.certNo"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="颁发机构" required>
							<el-input placeholder="" v-model="formData.issueOrg"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>资质信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="资质/业务范围" required>
							<el-input type="textarea" rows="3" v-model="formData.businessScope"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>时间信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="有效期至" required>
							<el-date-picker
								type="date"
								v-model="formData.validity"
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
	import certificationApi from '@/api/bidDatabase/certificationApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { useComDrawer } from '@/views/honor/js/useComDrawer'
	import moment from 'moment'
	const ZZLB = tool.dictTypeList('ZZLB')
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
			label: '资质名称',
			prop: 'ziZhiName'
		},
		{
			label: '资质类别',
			prop: 'type'
		},
		{
			label: '资质证书号',
			prop: 'certNo'
		},
		{
			label: '颁发机构',
			prop: 'issueOrg'
		},
		{
			label: '资质/业务范围',
			prop: 'businessScope'
		},
		{
			label: '有效期至',
			prop: 'validity',
			formatter: (row) => (row.validity ? moment(row.validity).format('YYYY-MM-DD') : '')
		},
		{
			label: '有效期状态',
			prop: 'validityStatus'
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
		{ label: '资质名称', prop: 'ziZhiName' },
		{ label: '资质类别', prop: 'type' },
		{ label: '颁发机构', prop: 'issueOrg' },
		{ label: '有效期至', prop: 'validity' }
	]
	const { tableRef, query, reset, drawer, actionType, formData, add, toEdit, save, resetInfo } = useComDrawer({
		form,
		rules,
		comApi: certificationApi
	})
	const { del } = useDelete(certificationApi.delete, query)
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
