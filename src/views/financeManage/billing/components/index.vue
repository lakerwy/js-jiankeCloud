<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item>
				<el-input placeholder="请输入关键词" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>

				<el-button @click="reset">重置</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
			</el-form-item>
		</el-form>

		<el-table
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			class="tableAuto"
			@row-dblclick="(row) => toEdit(row)"
		>
			<el-table-column type="index" label="序号" width="60" align="center"> </el-table-column>
			<el-table-column v-for="item in Columns" v-bind="item" showOverflowTooltip> </el-table-column>

			<el-table-column label="审批状态" width="90" fixed="right">
				<template #default="scope">
					<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
						scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
					}}</el-tag>
				</template>
			</el-table-column>
			<template v-if="!['开票确认列表', '成本发票列表'].includes(props.type)">
				<el-table-column label="操作" width="180" fixed="right">
					<template #default="scope">
						<el-button size="small" v-if="scope.row.processInstanceId" type="info" @click="toEdit(scope.row)"
							>流程图</el-button
						>

						<el-button
							v-if="scope.row.status == processStatus.COMPLETED"
							size="small"
							type="danger"
							@click="del(scope.row.id)"
							>删除</el-button
						>
					</template>
				</el-table-column>
			</template>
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
	import invoiceApi from '@/api/prjPayment/invoiceApi'
	import invoiceCostApi from '@/api/prjPayment/invoiceCostApi'
	import invoiceMoveApi from '@/api/prjPayment/invoiceMoveApi'
	import infoListApi from '@/api/prjPayment/infoListApi'
	import saleListApi from '@/api/prjPayment/saleListApi'
	import { saleColumns, actionColumns, infoColumns, saleListColumns, infoListColumns } from '../constant'
	const processDetailRef = ref()
	const form = reactive({
		searchKey: ''
	})
	const props = defineProps({
		type: { type: String }
	})
	const typeDict = {
		销售发票: {
			Columns: saleColumns,
			api: invoiceApi
		},
		发票异动: {
			Columns: actionColumns,
			api: invoiceMoveApi
		},
		成本发票: {
			Columns: infoColumns,
			api: invoiceCostApi
		},
		开票确认列表: {
			Columns: saleListColumns,
			api: saleListApi
		},
		成本发票列表: {
			Columns: infoListColumns,
			api: infoListApi
		}
	}
	const Columns = typeDict[props.type].Columns
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})

	const tableList = ref()
	async function getTableList() {
		const ret = await typeDict[props.type].api.page({
			...form,
			size: queryParms.size,
			current: queryParms.page,
			sortField: 'createTime',
			sortOrder: 'DESCEND'
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await typeDict[props.type].api.delete([
					{
						id
					}
				])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch((error) => {})
	}

	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		queryFlag.value = false
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})

		query()
	}
	async function toExcel() {
		let expList
		const tHeader = []
		const filterVal = []
		Columns.map((v) => {
			tHeader.push(v.label)
			filterVal.push(v.prop)
		})
		const ret = await typeDict[props.type].api.page({
			...form
			// sortField: 'resignationTime',
			// sortOrder: 'DESCEND'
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

	async function toEdit(row) {
		if (row.processInstanceId) {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		} else {
			Swall('warning', '流程id不存在')
		}
	}

	const queryFlag = ref(false)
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
