<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词" clearable></el-input>
			</el-form-item>

			<el-form-item label="">
				<el-select clearable filterable v-model="form.deptId" placeholder="请选择填报部门" style="width: 180px">
					<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.id"></el-option>
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>

				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData">
			<el-table-column label="审批状态" fixed="right" width="120">
				<el-tag type="success"> 已办结 </el-tag>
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
	import hregApi from '@/api/finance/hregApi'
	import tool from '@/utils/tool'
	import _ from 'lodash'
	import { processStatus } from '@/utils/constants'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'

	// -----------------------检索部分开始--------------------------
	const userInfo = ref(tool.data.get('USER_INFO'))
	const deptOptions = tool.data.get('alldeptDictionary')

	const drawer = ref(false)
	const tableRef = ref()
	const total = ref(1)
	const formData = ref({})
	const Columuns = ref([
		{
			label: '填报部门',
			prop: 'deptName'
		},
		{
			label: '填报人',
			prop: 'optName',
			width: 100
		},
		{
			label: '登记日期',
			prop: 'createTime',
			width: 180
		},
		{
			label: '招待日期',
			prop: 'hDate',
			width: 150
		},
		{
			label: '招待方式',
			prop: 'type',
			width: 100
		},
		{
			label: '招待事由',
			prop: 'descMemo',
			showOverflowTooltip: true
		},
		{
			label: '陪同人员',
			prop: 'joinJosn',
			showOverflowTooltip: true,
			width: 200
		},
		{
			label: '总人数',
			prop: 'joinNum',
			width: 100
		}
	])

	const form = ref({
		searchKey: '',
		deptId: ''
	})

	// table 数据
	async function loadData(parameter) {
		let data = {
			searchKey: form.value.searchKey || undefined,
			deptId: form.value.deptId || undefined
		}

		return hregApi
			.page(
				Object.assign(parameter, {
					...data
				})
			)
			.then((ret) => {
				let res = ret.data

				total.value = ret.data.length
				res.records.forEach((item) => {
					return item
				})

				return res
			})
	}

	// -----------------------检索部分结束--------------------------

	function reset() {
		form.value = {
			keyWord: ''
		}
		tableRef.value.refresh()
	}

	const processDetailRef = ref()
	async function toFlow(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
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
