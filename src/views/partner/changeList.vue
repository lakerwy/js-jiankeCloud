<template>
	<div>
		<el-form :model="form" inline size="default">
			<el-form-item label="">
				<el-input v-model="form.keyWord" clearable placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border>
			<el-table-column label="SN" prop="sn" width="140"> </el-table-column>
			<el-table-column label="姓名" prop="name"> </el-table-column>
			<el-table-column label="部门" prop="dept"> </el-table-column>
			<el-table-column label="职称" prop="rank"> </el-table-column>
			<el-table-column label="专业" prop="majors"> </el-table-column>
			<el-table-column label="社保" prop="social"> </el-table-column>
			<el-table-column label="公积金" prop="fund"> </el-table-column>
			<el-table-column label="经办人" prop="opt"> </el-table-column>
			<el-table-column label="申请时间" prop="createTime"> </el-table-column>
			<el-table-column label="社保缴纳时间段" prop="limit"> </el-table-column>
			<el-table-column label="备注" prop="note"> </el-table-column>
			<el-table-column label="操作行为" prop="operate"> </el-table-column>
			<el-table-column label="操作" width="150">
				<template #default="scope">
					<el-button size="small" type="primary" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
	</div>
</template>

<script setup>
	import { ElMessage, ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import rollinoutApi from '@/api/crm/rollinoutApi'
	import Swal from 'sweetalert'
	const form = ref({
		keyWord: ''
	})
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const tableList = ref()
	const getTableList = async () => {
		const ret = await rollinoutApi.page({
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.sealDate = v.sealDate && moment(v.sealDate).format('YYYY-MM-DD')
				v.filingDate = v.filingDate && moment(v.filingDate).format('YYYY-MM-DD')
				return v
			})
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
				const ret = await rollinoutApi.delete([{ id }])
				if (ret.code == 200) {
					Swal({
						icon: 'success',
						text: '操作成功',
						button: false,
						timer: 1000
					})
					this.query()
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
	defineExpose({
		query
	})
	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped></style>
