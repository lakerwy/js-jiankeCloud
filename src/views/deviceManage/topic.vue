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
				<el-form-item label="主题前缀" >
					<el-input disabled v-model="formData.topicPrex"></el-input>
				</el-form-item>
				<el-form-item label="主题描述">
					<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.topicDesc"></el-input>
				</el-form-item>
				<el-form-item label="设备ID">
					<el-input disabled v-model="formData.clientId"></el-input>
				</el-form-item>
				<el-form-item label="项目ID">
					<el-select style="width: 100%" v-model="formData.projectId" clearable filterable>
						<el-option v-for="item in projectList" :key="item.id" :label="item.projectName" :value="item.id">
						</el-option>
					</el-select>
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
	import topicApi from '@/api/components/Device/topicApi'
	import { Swall } from '@/utils/common'
	import { useDelete } from '@/utils/hooks/useDelete'

	const drawer = ref(false)
	const form = reactive({
		searchKey: ''
	})
	const { del } = useDelete(topicApi.delete, query)
	const actionType = ref('add')
	const tableRef = ref()
	const formData = ref({})
	const projectList = ref([])
	const Columuns = ref([
		{
			label: '主题前缀',
			prop: 'topicPrex'
		},
		{
			label: '设备ID',
			prop: 'clientId'
		},
		{
			label: '项目ID',
			prop: 'projectId'
		},
		{
			label: '主题描述',
			prop: 'topicDesc'
		},
		{
			label: '扩展信息',
			prop: 'extJson'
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
		return topicApi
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
		const ret = actionType.value === 'edit' ? await topicApi.edit(formData.value) : await topicApi.add(formData.value)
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
		const ret = await topicApi.detail({
			id
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
			})
		}
	}
	async function getAllProject() {
		const ret = await projectApi.page()
		if (ret.code == 200) {
			projectList.value = ret.data.records
		}
	}
	function query() {
		tableRef.value.refresh(true)
	}
	onMounted(async () => {
		query()
		getAllProject()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
