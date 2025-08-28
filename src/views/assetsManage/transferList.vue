<template>
	<div>
		<el-form :model="form" inline size="default">
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入固资编号" clearable></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border>
			<el-table-column label="登记日期" prop="registerDate" width="160"> </el-table-column>
			<el-table-column label="固资编号" prop="sn"> </el-table-column>
			<el-table-column label="固资类型" prop="eqType"> </el-table-column>
			<el-table-column label="转出部门" prop="edept"> </el-table-column>
			<el-table-column label="原使用人" prop="eusers"> </el-table-column>
			<el-table-column label="转入部门" prop="dept"> </el-table-column>
			<el-table-column label="现使用人" prop="users"> </el-table-column>
			<el-table-column label="操作" width="160">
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
	import equipmenttransApi from '@/api/crm/equipmenttransApi'
	import { ElMessageBox } from 'element-plus'
	import moment from 'moment'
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
		const ret = await equipmenttransApi.page({
			// 'SearchEntity.StartTime': timeFmt(timeRange.value[0]),
			// 'SearchEntity.EndTime': timeFmt(timeRange.value[1]),
			sn: form.value.keyWord,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.registerDate = v.registerDate && moment(v.registerDate).format('YYYY-MM-DD')
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await equipmenttransApi.delete([
					{
						id
					}
				])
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
			.catch(() => {})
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
