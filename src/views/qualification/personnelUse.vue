<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="关键词搜索" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="所在单位名称">
				<el-input v-model="form.certUnit"></el-input>
			</el-form-item>
			<el-form-item label="使用资质名称">
				<el-input v-model="form.certType"></el-input>
			</el-form-item>
			<el-form-item label="在职状态">
				<el-select v-model="form.userStatus" placeholder="请选择" clearable>
					<el-option value="在职"></el-option>
					<el-option value="离职"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="预警状态">
				<el-select v-model="form.warnStatus" placeholder="请选择" clearable>
					<el-option value="无"></el-option>
					<el-option value="非正常预警"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="使用状态">
				<el-select v-model="form.useStatus" placeholder="请选择" clearable>
					<el-option value="进行中"></el-option>
					<el-option value="已完结"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="toTask({}, '人员资质使用/结算')">新增</el-button>
				<el-button type="success" @click="add" v-if="hasPerm('PERSONUSE_EDITE')">编辑职工状态</el-button>
			</el-form-item>
		</el-form>
		<el-tabs v-model="form.type" @tab-change="query">
			<el-tab-pane label="注册类" name="注册证书"> </el-tab-pane>
			<el-tab-pane label="职称类" name="职称证书"> </el-tab-pane>
			<el-tab-pane label="培训类" name="培训证书"> </el-tab-pane>
		</el-tabs>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="personnelCertApi.page"
			:queryParms="form"
			hasPage
			pagePosition="right"
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea title="编辑职工状态" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<jk-form>
					<tr>
						<jk-form-item label="人员姓名">
							<el-select v-model="formData.name" clearable filterable value-key="id" @change="setItems">
								<el-option v-for="item in userList" :key="item.id" :label="item.name" :value="item"> </el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="身份证号码">
							<el-input placeholder="" v-model="formData.idNumber" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="在职状态">
							<el-input placeholder="" v-model="formData.userStatus" disabled></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="工资发放状态" required>
							<el-select v-model="formData.gzStatus">
								<el-option value="正常"></el-option>
								<el-option value="非正常"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="社保缴纳状态" required>
							<el-select v-model="formData.insStatus">
								<el-option value="正常缴纳"></el-option>
								<el-option value="已停保"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="公积金缴纳状态" required>
							<el-select v-model="formData.gjjStatus">
								<el-option value="正常缴纳"></el-option>
								<el-option value="已封存"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="工资发放单位" required>
							<el-input placeholder="" v-model="formData.gzFfUnit"></el-input>
						</jk-form-item>
						<jk-form-item label="社保发放单位" required>
							<el-input placeholder="" v-model="formData.insFfUnit"></el-input>
						</jk-form-item>
						<jk-form-item label="公积金发放单位" required>
							<el-input placeholder="" v-model="formData.gjjFfUnit"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
		<startProcess ref="startProcessRef" @startSuccess="query()" />
	</div>
</template>

<script setup lang="jsx">
	import personnelCertApi from '@/api/hr/personnelCertApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import { useQuaColumns } from '@/views/flw/customform/hrReporting/useQuaColumns'
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import { useProcessToTask } from '@/utils/hooks/useProcessToTask'
	// -----------------------检索部分--------------------------
	const { startProcessRef, toTask } = useProcessToTask()
	const form = reactive({
		searchKey: '',
		type: '注册证书'
	})
	const tableRef = ref()
	const { del } = useDelete(personnelCertApi.delete, query)
	const { ColumnA, ColumnB, ColumnC } = useQuaColumns({ del })
	const Columuns = computed(() => {
		if (form.type === '注册证书') {
			return ColumnA.value
		} else if (form.type === '职称证书') {
			return ColumnB.value
		} else {
			return ColumnC.value
		}
	})

	function query() {
		nextTick(() => {
			tableRef.value.getList()
		})
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			if (key !== 'type') form[key] = ''
		})
		nextTick(() => {
			tableRef.value.getList(true)
		})
	}
	// -----------------------检索部分结束--------------------------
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
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret = await personnelCertApi.updateUserInfo(formDataFmt)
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
	// -----------------------抽屉部分结束--------------------------
	const userList = ref([])
	async function getUserList() {
		const ret = await personnelCertApi.userList()
		if (ret.code == 200) {
			userList.value = ret.data
		}
	}
	function setItems(item) {
		nextTick(() => {
			formData.value = { ...item }
		})
	}
	onMounted(() => {
		getUserList()
	})
</script>

<style lang="scss" scoped></style>
