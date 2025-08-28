<template>
	<div>
		<a-form :model="form" layout="inline" style="margin-bottom: 20px">
			<a-form-item>
				<el-select v-model="form.type" placeholder="请选择类型">
					<el-option value="转出"></el-option>
					<el-option value="转入"></el-option>
				</el-select>
			</a-form-item>
			<a-form-item>
				<el-input placeholder="姓名" v-model="form.name"></el-input>
			</a-form-item>

			<a-form-item>
				<el-input placeholder="部门" v-model="form.applyUnit"></el-input>
			</a-form-item>

			<a-form-item>
				<a-button type="primary" @click="query">查询</a-button>
			</a-form-item>
			<a-form-item> <a-button @click="reset">重置</a-button></a-form-item>
			<a-form-item> <a-button type="primary" @click="toExcel">导出Excel</a-button></a-form-item>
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
			<el-table-column label="审批状态" width="90">
				<template #default="scope">
					<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
						scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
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
	import subSocialApi from '@/api/hr/subSocialApi'
	const processDetailRef = ref()
	const form = reactive({
		type: '',
		name: ''
	})
	const columns = ref([
		{
			title: '姓名',
			dataIndex: 'name'
		},
		{
			title: '类型',
			dataIndex: 'type'
		},
		{
			title: '入职日期',
			dataIndex: 'hireDate'
		},
		{
			title: '部门',
			dataIndex: 'applyUnit'
		},
		{
			title: '职位',
			dataIndex: 'highTitleProfession'
		},
		{
			title: '职称级别',
			dataIndex: 'highTitleLever'
		},
		{
			title: '职称专业',
			dataIndex: 'highTitleProfession'
		},
		{
			title: '执业资格证/注册证',
			dataIndex: 'highTitleNo'
		},
		{
			title: '联系电话',
			dataIndex: 'phone',
			showOverflowTooltip: true
		}
	])

	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})

	const tableList = ref()
	async function getTableList() {
		const ret = await subSocialApi.page({
			...form,
			size: queryParms.size,
			current: queryParms.page
			// sortField: 'resignationTime',
			// sortOrder: 'DESCEND'
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.birth = v.birth && moment(v.birth).format('YYYY-MM-DD')

				v.hireDate = v.hireDate && moment(v.hireDate).format('YYYY-MM-DD')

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
				const ret = await subSocialApi.delete([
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
		columns.value.map((v) => {
			tHeader.push(v.title)
			filterVal.push(v.dataIndex)
		})
		const ret = await subSocialApi.page({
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
	async function toEdit(row, type) {
		if (row.processInstanceId) {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		} else {
			ElMessage.warning('该人员未经过流程审批')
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
		getTableList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
