<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词"></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<el-button type="primary" @click="toAdd()">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<JKTable
			ref="tableRef"
			:isSerial="false"
			:columns="Columuns"
			:jkConfig="{ initParam: { size: 50 } }"
			:loadData="loadData"
		>
			<el-table-column fixed="right" label="操作" width="220">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>
				</template>
			</el-table-column>
		</JKTable>

		<el-drawer v-model="drawer" :with-header="false" size="1100" @close="resetInfo">
			<jk-form-area title="差旅费用报销单明细科目" v-model="actionType" @save="save">
				<el-form ref="ecardForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
					<h4>基本信息 Basic Information</h4>
					<jk-form>
						<tr>
							<jk-form-item label="描述">
								<el-input v-model="formData.type" disabled></el-input>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="描述">
								<el-input v-model="formData.companyName" clearable></el-input>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="气泡提示内容">
								<el-input v-model="formData.memo" type="textarea" :autosize="{ minRows: 2 }"></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
				</el-form>
			</jk-form-area>
		</el-drawer>
	</div>
</template>

<script setup>
	import dictApi from '@/api/dev/bizDictApi'
	import companyApi from '@/api/administration/companyApi'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import _ from 'lodash'

	import { useRoute } from 'vue-router'
	const route = useRoute()

	// -----------------------检索部分开始--------------------------
	const userInfo = ref(tool.data.get('USER_INFO'))
	const drawer = ref(false)
	const tableRef = ref()
	const total = ref(1)
	const formData = ref({})
	const Columuns = ref([
		{
			label: '一级',
			prop: 'type'
		},
		{
			label: '二级',
			prop: 'companyName'
		},
		{
			label: '气泡提示内容',
			prop: 'memo',
			width: 600
		}
	])

	const form = ref({
		searchKey: ''
	})

	const actionType = ref()

	// table 数据
	async function loadData(parameter) {
		let data = {}

		return companyApi
			.page(
				Object.assign(parameter, {
					...data
				})
			)
			.then((ret) => {
				let res = ret.data
				total.value = res.total
				res.records.forEach((item) => {})

				return res
			})
	}

	// -----------------------检索部分结束--------------------------

	async function save() {
		const ret =
			actionType.value == 'edit' ? await companyApi.edit(formData.value) : await companyApi.add(formData.value)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
		} else {
			Swall('error', ret.msg)
		}
	}
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await companyApi.delete([{ id: id }])
			if (ret.code == 200) {
				Swall('success', '操作成功')
				query()
			} else {
				Swall('error', ret.msg)
			}
		})
	}
	function reset() {
		form.value = {
			keyWord: ''
		}
		tableRef.value.refresh()
	}

	function toAdd() {
		drawer.value = true
		actionType.value = 'add'

		formData.value = {}
	}

	async function toEdit(row, type) {
		drawer.value = true
		actionType.value = type
		const ret = await companyApi.detail({
			id: row.id
		})
		if (ret.code == 200) {
			formData.value = ret.data
		} else {
			Swall('error', ret.msg)
		}
	}

	async function query() {
		tableRef.value.refresh()
	}

	async function resetInfo() {
		formData.value = {}

		drawer.value = false
	}

	onMounted(async () => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
