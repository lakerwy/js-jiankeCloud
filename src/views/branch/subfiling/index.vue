<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词" clearable></el-input>
			</el-form-item>

			<el-form-item v-if="userInfo.category == 'DEPT'" label="分公司">
				<el-select placeholder="全部" clearable filterable v-model="form.sealDeptId">
					<el-option v-for="(item, index) in parList" :key="index" :label="item.name" :value="item.id"></el-option>
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<el-button @click="reset">重置</el-button>

				<!-- <importExcel :mapInfo="mapObj" @toNext="toNext" @toSucess="query" ref="importRef">导入 Excel</importExcel> -->
			</el-form-item>
		</el-form>

		<JKTable
			ref="tableRef"
			:columns="Columuns"
			:loadData="loadData"
			:isSerial="false"
			:isPageable="false"
			:span-method="spanMethod"
			height="700"
		>
			<el-table-column fixed="right" label="操作" width="120">
				<template #default="scope">
					<el-button
						v-if="scope.row.processInstanceId"
						size="small"
						type="primary"
						@click="toEdit(scope.row, 'see')"
						class="op_button_css"
					>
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
	import partnerApi from '@/api/info/partnerApi'
	import subfilingApi from '@/api/crm/subfilingApi'
	import { Columuns } from './index'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import importExcel from './importExcel.vue'
	import { Swall } from '@/utils/common'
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

	const form = ref({
		searchKey: '',
		sealDeptId: ''
	})

	// table 数据
	async function loadData(parameter) {
		let data = {
			searchKey: form.value.searchKey || undefined,
			sealDeptId: form.value.sealDeptId || undefined
		}

		return subfilingApi
			.listAll(
				Object.assign(parameter, {
					...data
				})
			)
			.then((ret) => {
				let res = ret.data
				total.value = ret?.length
				res?.forEach((item) => {
					return item
				})

				console.log('res', res)
				return res
			})
	}

	function query() {
		tableRef.value.refresh()
	}
	const processDetailRef = ref()
	async function toEdit(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}
	// -----------------------检索部分结束--------------------------

	function reset() {
		form.value = {
			keyWord: '',
			sealDeptId: ''
		}
		tableRef.value.refresh()
	}

	function onClose() {
		tableRef.value.refresh()
	}

	async function resetInfo() {
		formData.value = {}

		drawer.value = false
	}

	const parList = ref([])
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records.filter((v) => v.partnerType == '分公司（注册）' || v.partnerType == '分公司')

			if (userInfo.value.category != 'DEPT') {
				form.value.sealDeptId = _.find(parList.value, (v) => v.orgId == userInfo.value.orgId)?.id
			}
			tableRef.value.refresh(true)
		}
	}

	const importRef = ref()
	const mapObj = {
		分公司名称: 'sealDept',
		分包单位: 'unitName',
		备注: 'memo'
	}
	async function toNext(importList, fieldList) {
		let data = importList?.map((item) => {
			return item
		})

		const ret = await subfilingApi.importData({ importData: data })
		fieldList && fieldList.length > 0

		if (ret.code == 200) {
			Swall('success', '导入成功')
			query()
			importRef.value.current++
		}
	}

	function spanMethod({ row, column, rowIndex, columnIndex }) {
		//定义需要合并的列字段，有哪些列需要合并，就自定义添加字段即可

		const fields = ['sealDept']
		// 判断只合并定义字段的列数据
		if (row[column.property] && fields.includes(column.property)) {
			return tool.calculateRowspan(row, rowIndex, column.property, tableRef.value.tableList)
		}
	}

	onMounted(async () => {
		await getPartnerList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
