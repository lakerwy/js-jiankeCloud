<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词"></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<el-button v-if="hasPerm('KEMU_SAVE')" type="primary" @click="toAdd()">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<JKTable
			ref="tableRef"
			:isSerial="false"
			:columns="Columuns"
			:jkConfig="{ initParam: { size: 50 } }"
			:loadData="loadData"
			:span-method="spanMethod"
		>
			<el-table-column v-if="hasPerm('KEMU_SAVE')" fixed="right" label="操作" width="200">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>

					<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css"> 删除 </el-button>
				</template>
			</el-table-column>
		</JKTable>

		<el-drawer v-model="drawer" :with-header="false" size="1100" @close="resetInfo">
			<jk-form-area title="差旅费用报销单明细科目" v-model="actionType" @save="save">
				<el-form ref="ecardForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
					<h4>基本信息 Basic Information</h4>
					<jk-form>
						<tr>
							<jk-form-item label="一级内容">
								<el-input v-model="formData.parentDictLabel" disabled></el-input>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="二级内容">
								<el-input v-model="formData.dictLabel" clearable></el-input>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="气泡提示内容">
								<el-input v-model="formData.extJson" type="textarea" :autosize="{ minRows: 2 }"></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
				</el-form>
			</jk-form-area>
		</el-drawer>
	</div>
</template>

<script setup>
	import { getDictList } from '@/api/webapp'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import dictApi from '@/api/dev/dictApi'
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
			label: '一级内容',
			prop: 'parentDictLabel',
			width: 150
		},
		{
			label: '二级内容',
			prop: 'dictLabel',
			width: 150
		},
		{
			label: '气泡提示内容',
			prop: 'extJson'
		}
	])

	const form = ref({
		searchKey: ''
	})

	const actionType = ref()

	// table 数据
	async function loadData(parameter) {
		let data = {
			type: 'FINTRAVEL',
			searchKey: form.value.searchKey || undefined
		}

		return getDictList(
			Object.assign(parameter, {
				...data
			})
		).then((ret) => {
			let res = {}

			res.records = ret.data
			res.total = ret.data.length

			total.value = ret.data.length

			res.records.forEach((item) => {})

			return res
		})
	}

	function spanMethod({ row, column, rowIndex, columnIndex }) {
		if (column.label == '一级内容') {
			if (rowIndex == 0) {
				return [total.value, 1]
			} else {
				return [0, 0]
			}
		}
	}
	// -----------------------检索部分结束--------------------------

	async function save() {
	
		formData.value.dictValue = formData.value.dictLabel
		await dictApi.submitForm(formData.value, !formData.value?.id)
		reset()
	}
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await dictApi.dictDelete([
				{
					id
				}
			])
			query()
		})
	}
	function reset() {
		form.value = {
			keyWord: ''
		}
		drawer.value = false
		tableRef.value.refresh()
	}

	function toAdd() {
		drawer.value = true
		actionType.value = 'add'

		formData.value = {
			category: 'BIZ',
			parentId: '1818129101354553345',
			parentDictLabel: '单列支出',
			parentDictValue: '单列支出',
			parentSortCode: 99,
			sortCode: 99
		}
	}

	async function toEdit(row, type) {
		drawer.value = true
		actionType.value = 'see'
		formData.value = row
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
