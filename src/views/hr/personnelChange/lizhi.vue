<template>
	<div>
		<a-form :model="form" layout="inline" style="margin-bottom: 20px">
			<a-form-item>
				<el-input placeholder="关键词" v-model="form.keyWord"></el-input>
			</a-form-item>

			<a-form-item>
				<a-button type="primary" @click="query">查询</a-button>
			</a-form-item>
			<a-form-item> <a-button @click="reset">重置</a-button></a-form-item>
			<a-form-item> <a-button type="primary" plain @click="toExcel">导出Excel</a-button></a-form-item>
		</a-form>
		<el-table
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			@row-dblclick="(row) => toEdit(row, 'see')"
			class="tableAuto"
		>
			<el-table-column
				v-for="item in columns"
				:label="item.title"
				:prop="item.dataIndex"
				:show-overflow-tooltip="item.showOverflowTooltip"
			>
			</el-table-column>
			<el-table-column label="在职状态" prop="hrStatus" width="90">
				<template #default="scope">
					<el-tag :type="scope.row.hrStatus == processStatus.ACTIVE ? 'success' : 'warning'">{{
						scope.row.hrStatus == processStatus.ACTIVE ? '在职' : '离职'
					}}</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="180" fixed="right">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
						>查看</el-button
					>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
	</div>
	<ProcessDetail ref="processDetailRef" />
</template>

<script setup>
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import fileMovesApi from '@/api/hr/fileMovesApi'
	const processDetailRef = ref()

	const columns = ref([
		{
			title: '流水号',
			dataIndex: 'sn'
		},
		{
			title: '姓名',
			dataIndex: 'name'
		},
		{
			title: '离职日期',
			dataIndex: 'applyTime'
		},
		{
			title: '部门',
			dataIndex: 'origDept'
		},
		{
			title: '职务',
			dataIndex: 'origDuty'
		}
		// {
		// 	title: '职称级别',
		// 	dataIndex: ''
		// },
		// {
		// 	title: '职称专业',
		// 	dataIndex: ''
		// },
		// {
		// 	title: '执业资格证/注册证',
		// 	dataIndex: ''
		// }
	])

	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: ''
	})
	const tableList = ref()
	async function getTableList() {
		const ret = await fileMovesApi.page({
			searchKey: form.value.keyWord,
			size: queryParms.size,
			moveType: 2,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.applyTime = v.applyTime && moment(v.applyTime).format('YYYY-MM-DD')
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	// 抽屉部分

	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await fileMovesApi.delete([
					{
						id
					}
				])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch((error) => {
				ElMessage.warning('已取消操作')
			})
	}

	function reset() {
		Object.keys(form.value).forEach((key) => {
			form.value[key] = ''
		})

		query()
	}
	async function toExcel() {
		let expList
		const tHeader = []
		const filterVal = []
		columns.value.map((v) => {
			tHeader.push(v.title)
			filterVal.push(v.dataIndex)
		})
		const ret = await fileMovesApi.page({
			searchKey: form.value.keyWord,
			size: queryParms.size,
			moveType: 2
		})
		expList = ret.data.records
		const dictMap = {}
		let data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	async function toEdit(row, type) {
		if (row.processInstanceId) {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		} else {
			ElMessage.warning('该人员离职未经过流程审批')
		}
	}
	function query() {
		queryParms.page = 1
		getTableList()
	}
	function sizeChange(e) {
		queryParms.page = 1
		queryParms.size = e
		getTableList()
	}
	function pageChange(e) {
		queryParms.page = e
		getTableList()
	}

	//缓存更新
	import { processStatus } from '@/utils/constants'
	import { Swall } from '@/utils/common'

	onMounted(async () => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
