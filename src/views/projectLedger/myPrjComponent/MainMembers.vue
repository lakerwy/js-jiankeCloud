<template>
	<div>
		<div class="text-right mb-2">
			<el-button type="primary" @click="add">+添加成员</el-button>
		</div>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="myProjectApi.getMemberListByPrjId"
			:queryParms="form"
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea title="任务详细信息" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="项目名称" required>
							<el-input placeholder="" v-model="formProject.bizPrjName" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="项目类型">
							<el-input placeholder="" v-model="formProject.bizPrjSn" disabled></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="责任单位" required>
							<el-input placeholder="" v-model="formProject.dutyDeptName" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="责任人">
							<el-input placeholder="" v-model="formProject.dutyName" disabled></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>项目成员</h4>
				<jk-form>
					<tr>
						<jk-form-item label="姓名" required>
							<el-select
								v-model="formData.userName"
								placeholder=""
								clearable
								filterable
								style="width: 100%"
								value-key="id"
								@change="setDept"
							>
								<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="手机号">
							<el-input placeholder="" v-model="formData.phone"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="所属部门">
							<el-input placeholder="" v-model="formData.orgName" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="担任角色" required>
							<JkSelectMultiple
								v-model="formData.roleName"
								collapse-tags
								collapse-tags-tooltip
								:max-collapse-tags="3"
								style="width: 100%"
							>
								<el-option v-for="(item, index) in roleNameType" :key="index" :label="item.label" :value="item.value">
								</el-option>
							</JkSelectMultiple>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注">
							<el-input type="textarea" rows="3" v-model="formData.memberMemo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import mainMembersApi from '@/api/projectLedger/mainMembersApi'
	import myProjectApi from '@/api/projectLedger/myProjectApi'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { roleNameType } from '@/utils/constants'

	const allUserList = ref(tool.data.get('allUserList'))
	const detailId = inject('detailId')
	const formProject = inject('formProject')
	const form = reactive({
		porProjectId: detailId.value
	})
	const tableRef = ref()
	function query() {
		tableRef.value.getList()
	}
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '姓名',
			prop: 'userName'
		},
		{
			label: '手机号',
			prop: 'phone'
		},
		{
			label: '所属部门',
			prop: 'orgName'
		},
		{
			label: '该项目角色',
			prop: 'roleName'
		},
		{
			label: '备注',
			prop: 'memberMemo'
		},
		{
			label: '操作',
			prop: 'controls',
			width: 140,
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
	const { del } = useDelete(mainMembersApi.delete, query)
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = 'add'
		drawer.value = true
	}
	async function toEdit(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
	}
	const rules = []
	const save = async () => {
		let formDataFmt = {
			...formData.value,
			porProjectId: form.porProjectId
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret =
			actionType.value == 'edit' ? await mainMembersApi.edit(formDataFmt) : await mainMembersApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	function setDept(item) {
		nextTick(() => {
			formData.value.userName = item.name
			formData.value.userId = item.id
			formData.value.phone = item.phone
			formData.value.orgName = item.firstOrgName
			formData.value.orgId = item.firstOrgId
		})
	}
	// -----------------------抽屉部分结束--------------------------
</script>

<style scoped lang="scss"></style>
