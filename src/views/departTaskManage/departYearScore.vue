<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default">
			<!-- <el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词"></el-input>
			</el-form-item> -->
			<el-form-item label="">
				<el-date-picker v-model="form.assYear" type="year" @change="query" placeholder="选择年份" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<!-- <el-button @click="reset">重置</el-button> -->
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			default-expand-all
			:key="Math.random()"
		>
			<el-table-column label="考核年度" prop="assYear"></el-table-column>
			<el-table-column label="集团经营业绩完成率(%)" prop="groupRate" />
			<el-table-column label="集团经营业绩得分" prop="groupScore" />
			<el-table-column label="备注" prop="memo" />
			<el-table-column label="操作">
				<template #default="scope">
					<el-button size="" type="primary" @click="changeScore(scope.row, 'edit')" class="op_button_css"
						>编辑</el-button
					>
					<el-button size="" type="primary" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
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

		<el-drawer
			title="添加集团绩点分"
			v-model="deptDrawer"
			size="20%"
			@closed="formData = { assYear: $moment().format('YYYY') }"
		>
			<el-form size="default" label-position="top">
				<el-form-item label="考核年度">
					<el-input disabled v-model="formData.assYear" style="width: 80%"></el-input>
				</el-form-item>
				<el-form-item label="集团经营业绩完成率(%)">
					<el-input-number v-model="formData.groupRate" style="width: 80%"></el-input-number>
				</el-form-item>
				<el-form-item label="集团经营业绩得分">
					<el-input-number v-model="formData.groupScore" style="width: 80%"></el-input-number>
				</el-form-item>
				<el-form-item label="备注">
					<el-input type="textarea" rows="4" v-model="formData.memo" style="width: 80%"></el-input>
				</el-form-item>
				<el-form-item style="float: left">
					<el-button type="primary" @click="saveDept">保存</el-button>
				</el-form-item>
			</el-form>
		</el-drawer>
	</div>
</template>

<script setup>
	import { ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import deptYearApi from '@/api/info/deptYearApi'
	import { Swall } from '@/utils/common'
	const props = defineProps({
		firstOrgId: {
			type: String,
			default: ''
		}
	})
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		searchKey: '',
		assYear: moment().format('YYYY')
	})
	const actionType = ref()
	const tableList = ref([])

	async function getTableList() {
		const ret = await deptYearApi.page({
			searchKey: form.value.searchKey,
			assYear: moment(form.value.assYear).format('YYYY'),
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------

	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await deptYearApi.delete([{ id }])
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
			.catch(() => {})
	}
	async function changeScore(row, type) {
		formData.value = { ...row }
		actionType.value = type
		deptDrawer.value = true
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
	const formData = ref({
		assYear: moment().format('YYYY')
	})
	const deptDrawer = ref(false)

	function add() {
		actionType.value = 'add'
		deptDrawer.value = true
	}
	async function saveDept() {
		const ret =
			actionType.value == 'add' ? await deptYearApi.add(formData.value) : await deptYearApi.edit(formData.value)
		if (ret.code == 200) {
			await Swal({
				icon: 'success',
				text: '保存成功',
				button: false,
				timer: 1000
			})
			deptDrawer.value = false
			query()
		} else {
			Swall('error', ret.msg)
		}
	}
	onMounted(async () => {
		query()
	})
</script>

<style lang="scss" scoped></style>
