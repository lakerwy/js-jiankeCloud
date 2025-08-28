<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.initor" placeholder="请输入发起人" clearable></el-input>
			</el-form-item>

			<el-form-item label="">
				<el-input v-model="form.dept" placeholder="请输入部门名称" clearable></el-input>
			</el-form-item>

			<el-form-item v-if=" curPath == '/reimburse/exp'" label="">
				<el-input v-model="form.abstractDesc" placeholder="请输入摘要" clearable></el-input>
			</el-form-item>

			<el-form-item>
				<el-date-picker
					v-model="form.timeRange"
					type="daterange"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>

				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData">
			<el-table-column label="审批状态" fixed="right" width="120">
				<template #default="scope">
					<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
						scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
					}}</el-tag>
				</template>
			</el-table-column>
			<el-table-column fixed="right" label="操作" width="120">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toFlow(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>
				</template>
			</el-table-column>
		</JKTable>

		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import { ElMessage, ElMessageBox } from 'element-plus'

	import expApi from '@/api/finance/expApi'
	import { Swall } from '@/utils/common'
	import { timeFmt, timeFmtEnd } from '@/utils'
	import tool from '@/utils/tool'
	import _ from 'lodash'
	import moment from 'moment'
	import { processStatus } from '@/utils/constants'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'

	import { useRoute } from 'vue-router'
	const route = useRoute()
	const curPath = ref('/reimburse/exp')
	// -----------------------检索部分开始--------------------------
	const userInfo = ref(tool.data.get('USER_INFO'))
	const drawer = ref(false)
	const tableRef = ref()
	const typeDict = ref({})
	const total = ref(1)
	const formData = ref({})
	const Columuns = ref([
		{
			label: '财务收单编码',
			prop: 'finCode',
			width: 150
		},
		{
			label: '流水号',
			prop: 'sn',
			width: 150
		},
		{
			label: '单位',
			prop: 'unit'
		},
		{
			label: '发起人',
			prop: 'initor',
			width: 150
		},
		{
			label: '日期',
			prop: 'expDate',
			width: 200
		}
	])

	const form = ref({
		searchKey: '',
		initor: '',
		dept: '',
		abstractDesc: '',
		timeRange: []
	})

	const actionType = ref()

	// table 数据

	async function loadData(parameter) {
		let data = {
			expType: curPath.value == '/reimburse/exp' ? 'FEE' : 'TRAVEL',
			initor: form.value.initor || undefined,
			dept: form.value.dept || undefined,
			abstractDesc: curPath.value == '/reimburse/exp' ? form.value.abstractDesc : undefined,
			startExpDate: timeFmt(form.value.timeRange && form.value.timeRange[0]),
			endExpDate: timeFmtEnd(form.value.timeRange && form.value.timeRange[1])
		}

		return expApi
			.page(
				Object.assign(parameter, {
					...data
				})
			)
			.then((ret) => {
				let res = ret.data

				total.value = ret.data.length
				res.records.forEach((item) => {
					item.returnText = moment(item.returnDate).format('YYYY-MM-DD')
					return item
				})

				return res
			})
	}

	// -----------------------检索部分结束--------------------------

	async function save() {}
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {})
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

	const processDetailRef = ref()
	async function toFlow(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}

	async function toEdit(row, type) {
		drawer.value = true
		formData.value = row
		actionType.value = 'see'
	}

	async function resetInfo() {
		formData.value = {}

		drawer.value = false
	}

	onMounted(async () => {
		curPath.value = route.path

		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
