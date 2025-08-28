<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词" clearable></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<el-button type="primary" @click="toAdd()">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<JKTable
			ref="tableRef"
			:columns="Columuns"
			:jkConfig="{ initParam: { size: 50 } }"
			:loadData="loadData"
			:span-method="spanMethod"
		>
			<el-table-column fixed="right" label="操作" width="220">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>
					<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css"> 删除 </el-button>
				</template>
			</el-table-column>
		</JKTable>

		<el-drawer v-model="drawer" :with-header="false" size="1100" @close="resetInfo">
			<jk-form-area title="研发项目信息说明" v-model="actionType" @save="save">
				<el-form ref="ecardForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
					<h4>基本信息 Basic Information</h4>
					<jk-form>
						<tr>
							<jk-form-item label="部门">
								<el-select
									value-key="id"
									clearable
									filterable
									v-model="formData.deptId"
									@change="setItem"
									placeholder="请选择部门"
								>
									<el-option
										v-for="item in alldeptDictionary"
										:key="item.id"
										:label="item.name"
										:value="item.id"
									></el-option>
								</el-select>
							</jk-form-item>
							<jk-form-item label="编号">
								<el-input v-model="formData.code" clearable></el-input>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="起始时间">
								<el-date-picker
									type="date"
									class="time-picker"
									v-model="formData.startDate"
									placeholder="选择日期"
									size="default"
									format="YYYY-MM-DD"
									value-format="YYYY-MM-DD HH:mm:ss"
								></el-date-picker>
							</jk-form-item>

							<jk-form-item label="截止时间时间">
								<el-date-picker
									type="date"
									class="time-picker"
									v-model="formData.endDate"
									placeholder="选择日期"
									size="default"
									format="YYYY-MM-DD"
									value-format="YYYY-MM-DD HH:mm:ss"
								></el-date-picker>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="在研课题">
								<el-input v-model="formData.subject" type="textarea" :autosize="{ minRows: 3 }"></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
				</el-form>
			</jk-form-area>
		</el-drawer>
	</div>
</template>

<script setup>
	import expDevApi from '@/api/finance/expDevApi'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import _ from 'lodash'

	import { useRoute } from 'vue-router'
	const route = useRoute()

	// -----------------------检索部分开始--------------------------
	const userInfo = ref(tool.data.get('USER_INFO'))
	const alldeptDictionary = tool.data.get('alldeptDictionary')
	const deptDictionary = tool.data.get('deptDictionary')

	const drawer = ref(false)
	const tableRef = ref()
	const total = ref(1)
	const formData = ref({})
	const Columuns = ref([
		{
			label: '建科生产院、研究院',
			prop: 'dept',
			width: 180
		},
		{
			label: '编号',
			prop: 'code',
			width: 80
		},
		{
			label: '在研课题',
			prop: 'subject'
		},
		{
			label: '起止时间',
			prop: 'dateText',
			width: 280
		}
	])

	const form = ref({
		searchKey: ''
	})

	const actionType = ref()

	// table 数据
	async function loadData(parameter) {
		let data = {
			searchKey: form.value.searchKey || undefined,
			sortField: 'createTime',
			sortOrder: 'ASCEND'
		}

		return expDevApi
			.page(
				Object.assign(parameter, {
					...data
				})
			)
			.then((ret) => {
				let res = ret.data
				total.value = res.total
				res.records.forEach((item) => {
					let startText = item.startDate ? moment(item.startDate).format('YYYY年MM月DD日') : ''
					let endText = item.endDate ? moment(item.endDate).format('YYYY年MM月DD日') : ''
					item.dateText = startText + ' - ' + endText

					return item
				})

				return res
			})
	}

	function spanMethod({ row, column, rowIndex, columnIndex }) {}
	// -----------------------检索部分结束--------------------------

	async function save() {
		const ret = actionType.value == 'edit' ? await expDevApi.edit(formData.value) : await expDevApi.add(formData.value)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			resetInfo()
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
			const ret = await expDevApi.delete([{ id: id }])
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
		const ret = await expDevApi.detail({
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

	function setItem(item) {
		formData.value.dept = deptDictionary[item]?.name || ''
	}

	onMounted(async () => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
