<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-date-picker v-model="form.year" type="year" value-format="YYYY" placeholder="请选择年份" />
			</el-form-item>

			<el-form-item label="">
				<el-select v-model="form.season" placeholder="请选择">
					<el-option label="一季度" value="1"></el-option>
					<el-option label="二季度" value="2"></el-option>
					<el-option label="三季度" value="3"></el-option>
					<el-option label="四季度" value="4"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="toEdit({}, 'add')">新增</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
				<el-button @click="reset">重置</el-button>
				<importExcel :mapInfo="mapObj" @toNext="toNext" @toSucess="query" ref="importRef">导入 Excel</importExcel>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border @row-dblclick="(row) => toEdit(row, 'see')">
			<el-table-column label="部门名称" prop="deptName" width="220"> </el-table-column>
			<el-table-column label="年度" prop="year" width="80"> </el-table-column>
			<el-table-column label="季度" prop="seasonStr" width="80"> </el-table-column>
			<el-table-column label="部门费用（元）" prop="deptFee" width="200"> </el-table-column>
			<el-table-column label="备注" prop="memo" show-overflow-tooltip> </el-table-column>

			<el-table-column label="操作" width="160">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
						>查看</el-button
					>
					<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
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
	</div>

	<deptView ref="deptViewRef" @toSuccess="query"></deptView>
</template>

<script setup>
	import { ElMessageBox } from 'element-plus'
	import deptView from '../components/deptView.vue'
	import deptFeeApi from '@/api/output/deptFeeApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import { Swall } from '@/utils/common'

	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		year: moment().format('YYYY'),
		season: '1'
	})
	const tableList = ref()

	async function getTableList() {
		const ret = await deptFeeApi.page({
			year: form.value.year,
			season: form.value.season || undefined
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.seasonStr = 'Q' + v.season
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------

	function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await deptFeeApi.delete([{ id }])
			if (ret.code == 200) {
				Swall('success', '操作成功')
				query()
			}
		})
	}
	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		query()
	}
	async function toExcel() {
		let expList
		const ret = await deptFeeApi.page({
			searchKey: form.value.keyWord || undefined
		})
		if (ret.code == 200) {
			expList = ret.data.records.map((v) => {
				return v
			})
		}

		const tHeader = ['部门名称', '年度', '季度', '部门费用', '备注']
		const filterVal = ['deptName', 'year', 'season', 'deptFee', 'memo']
		const dictMap = {}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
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

	const deptViewRef = ref()
	async function toEdit(row, type) {
		deptViewRef.value.getView(row, type)
	}

	// 导入 Excel
	const importRef = ref()
	const mapObj = {
		部门名称: 'deptName',
		年度: 'year',
		季度: 'season',
		部门费用: 'deptFee',
		备注: 'memo'
	}
	async function toNext(importList, fieldList) {
		console.log('toNext', {
			importList: importList,
			fieldList: fieldList
		})
		let data = importList?.map((item) => {
			item.year = Number(item.year)
			item.season = Number(item.season)
			item.deptFee = Number(item.deptFee)

			return item
		})

		const ret = await deptFeeApi.doImport({ importData: data })
		fieldList && fieldList.length > 0

		if (ret.code == 200) {
			Swall('success', '导入成功')
			query()
			importRef.value.current++
		}
	}

	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
