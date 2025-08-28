<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input v-model="form.orgName" placeholder="请输入分公司名称"></el-input>
			</el-form-item>
			<el-form-item label="">
				<el-date-picker v-model="form.yearMonth" type="month" placeholder="请选择年月" />
			</el-form-item>
			<el-form-item label="">
				<el-select v-model="form.isApply" placeholder="是否申报" clearable @change="query">
					<el-option value="是"></el-option>
					<el-option value="否"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<!-- <el-button type="primary" plain @click="toExcel">导出Excel</el-button> -->
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border>
			<el-table-column label="分公司名称" prop="orgName"> </el-table-column>
			<el-table-column label="工资发放年度" prop="year"> </el-table-column>
			<el-table-column label="工资发放月" prop="month" show-overflow-tooltip> </el-table-column>
			<el-table-column label="是否申报" prop="isApply" show-overflow-tooltip> </el-table-column>
			<el-table-column label="操作" width="180">
				<template #default="scope">
					<el-button
						size="small"
						v-if="scope.row.processInstanceId"
						type="primary"
						@click="toEdit(scope.row, 'see')"
						class="op_button_css"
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
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import subSalaryApi from '@/api/hr/subSalaryApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import _ from 'lodash'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import { timeFmt } from '@/utils'
	const processDetailRef = ref()
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		orgName: '',
		yearMonth: ''
	})
	const tableList = ref()
	const getTableList = async () => {
		const ret = await subSalaryApi.pageList({
			year: form.value.yearMonth && moment(form.value.yearMonth).year(),
			month: form.value.yearMonth && moment(form.value.yearMonth).month() + 1,
			orgName: form.value.orgName || undefined,
			isApply: form.value.isApply || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
			queryParms.total = ret.data.total
		}
	}
	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await subSalaryApi.delete([{ id }])
				if (ret.code == 200) {
					Swal({
						icon: 'success',
						text: '操作成功',
						button: false,
						timer: 1000
					})
					query()
				}
			})
			.catch((error) => {
				ElMessage.warning('已取消操作')
			})
	}
	function reset() {
		form.value = {
			keyWord: ''
		}
		query()
	}

	async function toEdit(row, type) {
		if (row.processInstanceId) {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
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
	// 抽屉部分
	const cooperInfo = ref({})
	const drawer = ref(false)

	const actionType = ref()
	function resetInfo() {
		Object.keys(cooperInfo.value).forEach((key) => {
			cooperInfo.value[key] = null
			if ((key = 'id')) {
				cooperInfo.value[key] = undefined
			}
		})
	}
	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
