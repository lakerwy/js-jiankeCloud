<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<!-- <el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item> -->
			<el-form-item label="">
				<el-date-picker value-format="YYYY" v-model="form.assYear" type="year" @change="query" placeholder="选择年份" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<!-- <el-button type="primary" plain @click="toExcel">导出Excel</el-button> -->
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
			<el-table-column label="部门名称" prop="orgName"></el-table-column>
			<el-table-column label="考核年度" prop="assYear"></el-table-column>
			<el-table-column label="协同得分" prop="synergyScore" />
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
			title="添加部门协同分"
			v-model="deptDrawer"
			size="20%"
			@closed="formData = { assYear: $moment().format('YYYY') }"
		>
			<el-form size="default" label-width="60">
				<el-form-item label="部门">
					<el-select
						style="width: 80%"
						value-key="id"
						clearable
						filterable
						v-model="formData.orgName"
						placeholder=""
						@change="setItems"
					>
						<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="年度">
					<el-input disabled v-model="formData.assYear" style="width: 80%"></el-input>
				</el-form-item>
				<el-form-item label="协同分">
					<el-input-number v-model="formData.synergyScore" style="width: 80%"></el-input-number>
				</el-form-item>
				<el-form-item label="备注">
					<el-input type="textarea" rows="4" v-model="formData.memo" style="width: 80%"></el-input>
				</el-form-item>
				<el-form-item style="float: right">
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
	import tool from '@/utils/tool'
	import deptSynergyApi from '@/api/info/deptSynergyApi'
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		assYear: moment().format('YYYY')
	})
	const actionType = ref()
	const tableList = ref([])

	async function getTableList() {
		const ret = await deptSynergyApi.page({
			searchKey: form.value.keyWord,
			assYear: form.value.assYear,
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
				const ret = await deptSynergyApi.delete([{ id }])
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

	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		query()
	}

	async function changeScore(row, type) {
		formData.value = { ...row }
		actionType.value = type
		deptDrawer.value = true
	}
	// 获取加分和减分字典

	const addDict = ref()
	const reduceDict = ref()

	function setItems(item) {
		nextTick(() => {
			formData.value.orgId = item.id
			formData.value.orgName = item.name
		})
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
		assYear: moment().format('YYYY'),
		orgId: ''
	})
	const deptDrawer = ref(false)
	function add() {
		// resetInfo()
		actionType.value = 'add'
		deptDrawer.value = true
	}
	async function saveDept() {
		const ret =
			actionType.value == 'add' ? await deptSynergyApi.add(formData.value) : await deptSynergyApi.edit(formData.value)
		if (ret.code == 200) {
			await Swal({
				icon: 'success',
				text: '保存成功',
				button: false,
				timer: 1000
			})
			deptDrawer.value = false
			query()
		}
	}
	onMounted(async () => {
		query()
	})
</script>

<style lang="scss" scoped></style>
