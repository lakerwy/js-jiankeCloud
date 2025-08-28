<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词"></el-input>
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

			<el-table-column fixed="right" label="操作" width="180">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toFlow(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>
					<el-button
						v-if="scope.row.debitStatus == 0 && hasPerm('CONFIRM_RETURN')"
						size="small"
						type="warning"
						@click="toSure(scope.row, 'see')"
						class="op_button_css"
					>
						确认归还
					</el-button>
				</template>
			</el-table-column>
		</JKTable>

		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup lang="jsx">
	import { ElMessage, ElMessageBox } from 'element-plus'
	import debitApi from '@/api/finance/debitApi'
	import { Swall } from '@/utils/common'

	import { timeFmt, timeFmtEnd } from '@/utils'
	import tool from '@/utils/tool'
	import _ from 'lodash'
	import moment from 'moment'
	import { processStatus } from '@/utils/constants'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'

	import { useRoute } from 'vue-router'
	const route = useRoute()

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
			prop: 'expDate'
		},
		{
			label: '预计归还时间',
			prop: 'returnText',
			width: 150
		},
		{
			label: '归还状态',
			prop: 'statusText',
			width: 150,
			render: (h, scope) => {
				return <ElTag type={scope.row.statusText === '已归还' ? 'success' : 'warning'}>{scope.row.statusText}</ElTag>
			}
		}
	])

	const form = ref({
		searchKey: '',
		timeRange: []
	})

	const actionType = ref()

	// table 数据

	async function loadData(parameter) {
		let data = {
			searchKey: form.value.searchKey || undefined,
			startExpDate: timeFmt(form.value.timeRange && form.value.timeRange[0]),
			endExpDate: timeFmtEnd(form.value.timeRange && form.value.timeRange[1])
		}

		return debitApi
			.page(
				Object.assign(parameter, {
					...data
				})
			)
			.then((ret) => {
				let res = ret.data

				total.value = ret.data.length
				res.records.forEach((item) => {
					item.statusText = item.debitStatus == 0 ? '待归还' : '已归还'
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

	// 确认归还
	async function toSure(row, type) {
		ElMessageBox.confirm('确定归还吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			let data = {
				id: row.id
			}
			let res = await debitApi.sure(data)
			if (res.code == 200) {
				Swall('success', '操作成功')
				tableRef.value.refresh(true)
			} else {
				Swall('error', res.msg)
			}
		})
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
