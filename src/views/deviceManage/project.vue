<template>
	<div class="app-container style-fmt">
		<el-form inline>
			<el-form-item>
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData" size="small">
			<el-table-column label="操作" width="150" fixed="right">
				<template #default="scope">
					<el-form size="small">
						<el-button type="primary" @click="toEdit(scope.row, 'edit')">编辑</el-button>
						<el-button type="danger" @click="del(scope.row.id)">删除</el-button>
					</el-form>
				</template>
			</el-table-column>
		</JKTable>
		<el-drawer v-model="drawer" size="20%" :with-header="false" @closed="resetInfo">
			<el-form label-width="70px" class="mt-4">
				<el-form-item label="项目编号">
					<el-input v-model="formData.projectCode"></el-input>
				</el-form-item>
				<el-form-item label="项目名称">
					<el-input v-model="formData.projectName"></el-input>
				</el-form-item>
				<el-form-item label="描述">
					<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.projectDesc"></el-input>
				</el-form-item>

				<el-form-item style="float: right">
					<el-button type="primary" @click="save">保存</el-button>
					<el-button>取消</el-button>
				</el-form-item>
			</el-form>
		</el-drawer>
	</div>
</template>

<script setup>
	import projectApi from '@/api/components/Device/projectApi'
	import { Swall } from '@/utils/common'
	import { useDelete } from '@/utils/hooks/useDelete'
	const drawer = ref(false)
	const form = reactive({
		searchKey: ''
	})
	const { del } = useDelete(projectApi.delete, query)
	const actionType = ref('add')
	const tableRef = ref()
	const formData = ref({})
	const Columuns = ref([
		{
			label: '项目编号',
			prop: 'projectCode'
		},
		{
			label: '项目名称',
			prop: 'projectName'
		},
		{
			label: '描述',
			prop: 'projectDesc'
		}
	])
	// -----------------------检索部分结束--------------------------

	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		query()
	}
	function loadData(parameter) {
		return projectApi
			.page(
				Object.assign(parameter, {
					...form
				})
			)
			.then((ret) => {
				let res = ret.data
				res.records.forEach((item) => {})
				return res
			})
	}
	function add() {
		actionType.value = 'add'
		drawer.value = true
	}
	async function toEdit(row, type) {
		await getDetail(row.id)
		actionType.value = type
		drawer.value = true
	}
	async function save() {
		const ret =
			actionType.value === 'edit' ? await projectApi.edit(formData.value) : await projectApi.add(formData.value)
		if (ret.code == 200) {
			drawer.value = false
			query()
			Swall('success', '操作成功')
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	async function getDetail(id) {
		const ret = await projectApi.detail({
			id
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
			})
		}
	}

	function query() {
		tableRef.value.refresh(true)
	}
	onMounted(async () => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
