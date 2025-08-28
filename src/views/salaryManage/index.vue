<template>
	   <!-- 月度工资表 -->
	<el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
		<el-tab-pane label="月度工资封存表" name="pro"></el-tab-pane>
		<el-tab-pane label="月度工资预览表" name="dev"></el-tab-pane>
	</el-tabs>
	<div>
		<el-form :model="form" inline>
			<el-form-item label="关键词" v-if="props.type != 'personal'">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="">
				<el-select v-model="form.isSlow" placeholder="是否缓发" clearable>
					<el-option value="是"></el-option>
					<el-option value="否"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-date-picker
					class="time-picker"
					type="month"
					placeholder="请选择日期"
					v-model="form.yearMonth"
					value-format="YYYYMM"
					:clearable="false"
				></el-date-picker>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query(activeName)">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" plain @click="toExcel(activeName)">导出Excel</el-button>
				<el-button type="info" v-if="activeName == 'dev'" @click="toExcelPrint()">导出打印版</el-button>
			</el-form-item>
			<div style="float: right; margin-left: 10px">
				<el-button v-if="activeName == 'dev'" type="info" @click="toLock">封存</el-button>
				<el-button v-if="activeName == 'dev'" type="primary" @click="toCreate" :loading="toCreateLoading"
					>生成工资</el-button
				>
				<el-button v-if="activeName == 'dev'" type="danger" @click="toDeleteByMonth">删除当月</el-button>
				<ImportExcel v-if="activeName == 'dev'" :mapInfo="indexObj" @toNext="toNext" @toSucess="query" ref="importRef"
					>开始导入</ImportExcel
				>
			</div>
		</el-form>
		<h3 style="font-weight: 700; margin-top: -5px">数据统计</h3>
		<el-table
			:data="totalData"
			border
			size="small"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			v-loading="totalLoding"
			element-loading-text="努力加载中..."
		>
			<el-table-column v-for="item in totalColumns" v-bind="getColumnProps(item)">
				<template v-if="item.child && item.child.length > 0">
					<el-table-column v-for="i in item.child" v-bind="getColumnProps(i)"></el-table-column>
				</template>
			</el-table-column>
		</el-table>
		<h3 style="font-weight: 700; margin-top: 5px">数据明细</h3>
		<el-table
			:data="tableList"
			border
			size="small"
			max-height="580"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			class="tableAuto"
			table-layout="auto"
		>
			<el-table-column v-for="item in indexColumns" v-bind="getColumnProps(item)">
				<template v-if="item.child && item.child.length > 0">
					<el-table-column v-for="i in item.child" v-bind="getColumnProps(i)"></el-table-column>
				</template>
			</el-table-column>
			<el-table-column label="是否缓发" width="90" align="center" fixed="right">
				<template #default="scope">
					<el-switch
						v-model="scope.row.isSlow"
						active-value="是"
						inactive-value="否"
						@change="
							(val) => {
								toUpdateField(scope.row, 'isSlow', val)
							}
						"
					/>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="130" fixed="right" v-if="activeName == 'dev'">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
						>查看</el-button
					>
					<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css"> 删除 </el-button>
				</template>
			</el-table-column>
		</el-table>
		<el-drawer title="修改正式工资" destroy-on-close v-model="drawer" size="20%">
			<el-form size="default" label-width="100px" label-position="top" style="padding-bottom: 30px">
				<el-form-item :label="key" v-for="(value, key) in indexObj">
					<el-input placeholder="" v-model="formData[value]"></el-input>
				</el-form-item>

				<el-form-item style="position: absolute; bottom: 0; right: 30px">
					<el-button type="primary" @click="saveDept">保存</el-button>
				</el-form-item>
			</el-form>
		</el-drawer>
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
</template>

<script setup>
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import monthApi from '@/api/hr/salary/monthApi'
	import { Swall } from '@/utils/common'
	import { indexObj, indexColumns, getColumnProps } from './utils/constant'
	import importApi from '@/api/hr/salary/importApi'
	import previewApi from '@/api/hr/salary/previewApi'
	import salaryApi from '@/api/hr/salary/salaryApi'
	import downloadUtil from '@/utils/downloadUtil'
	const activeName = ref('pro')
	const totalColumns = computed(() => {
		return indexColumns.filter(
			(v) => !['序号', '员工类型', '工资发放公司', '部门', '姓名', '身份证', '身份证'].includes(v.title)
		)
	})
	const drawer = ref(false)
	const props = defineProps({
		type: {
			type: String,
			default: ''
		}
	})
	const form = reactive({
		searchKey: '',
		yearMonth: moment().format('YYYYMM')
	})
	const importRef = ref()
	const toCreateLoading = ref(false)
	async function toNext(v) {
		const ret = await importApi.importSalary({
			importList: v
		})
		if (ret.code == 200) {
			importRef.value.batchId = ret.data.batchId
			importRef.value.batchType = ret.data.type
			importRef.value.textFmt = `一共导入${ret.data.total}条，其中成功${ret.data.sucCount}条，失败${ret.data.errCount}条,错误信息如下`
			importRef.value.resultList = ret.data.resultList.filter((v) => v.errorMsg != '')
			importRef.value.current++
		}
	}
	async function toDeleteByMonth() {
		await ElMessageBox.confirm(`确定删除${form.yearMonth}的数据吗?`, '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await previewApi.delByMonth({
					yearMonth: form.yearMonth
				})
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query('dev')
				}
			})
			.catch(() => {})
	}
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})

	const tableList = ref()
	const formData = ref({})
	async function getTableList(val) {
		let parms = {
			...form,
			size: queryParms.size,
			current: queryParms.page
		}
		const ret = val == 'dev' ? await previewApi.page(parms) : await monthApi.page(parms)
		if (ret.code == 200) {
			tableList.value = ret.data.records || ret.data
			tableList.value = tableList.value.map((v) => ({ ...v, isSlow: v.isSlow ? v.isSlow : '否' }))
			queryParms.total = ret.data.total || ret.data.length || 0
		}
	}
	// -----------------------检索部分结束--------------------------
	// 抽屉部分

	function reset() {
		Object.keys(form).forEach((key) => {
			if (key == 'yearMonth') {
				form[key] = moment().format('YYYYMM')
			} else {
				form[key] = ''
			}
		})
		query(activeName.value)
	}
	function handleClick(tab) {
		activeName.value = tab.props.name
		queryParms.total = 0
		query(tab.props.name)
		getTotal()
	}
	async function toLock() {
		await ElMessageBox.confirm(`确定封存${form.yearMonth}的数据吗，封存后数据将锁定，无法更改、删除?`, '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await previewApi.archiveGZ({
					yearMonth: form.yearMonth
				})
				if (ret.code == 200) {
					await query('pro')
					activeName.value = 'pro'
					Swall('success', '成功发放')
				}
			})
			.catch(() => {})
	}
	async function toCreate() {
		if (form.yearMonth) {
			toCreateLoading.value = true
			const ret = await previewApi.autoGZSure({
				yearMonth: form.yearMonth
			})
			if (ret.code == 200) {
				toCreateLoading.value = false
				Swall('success', '操作成功')
				query('dev')
			}
		} else {
			return Swall('warning', '请选择年月')
		}
	}
	async function toUpdateField(row, fieldName, fieldValue) {
		let parms = {
			id: row.id,
			fieldName,
			fieldValue: fieldValue
		}
		const ret = activeName.value == 'pro' ? await monthApi.updateField(parms) : await previewApi.updateField(parms)
		if (ret.code == 200) {
			ElMessage({
				type: 'success',
				message: '操作成功'
			})
			query(activeName.value)
		}
	}
	async function saveDept() {
		const ret = await previewApi.edit({
			...formData.value
		})
		if (ret.code == 200) {
			Swall('success', '操作成功')
			drawer.value = false
			query('dev')
		}
	}
	const totalData = ref([])
	const totalLoding = ref(false)
	async function getTotal() {
		totalLoding.value = true
		const ret = await monthApi.total({
			type: activeName.value == 'dev' ? 'salaryPreview' : 'salary',
			yearMonth: form.yearMonth
		})
		if (ret.code == 200) {
			totalLoding.value = false
			totalData.value = ret.data ? [{ ...ret.data }] : []
		}
	}
	async function toEdit(row, type) {
		await getDetail(row.id)
		drawer.value = true
	}
	async function getDetail(id) {
		const ret = await previewApi.detail({
			id
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
			})
		}
	}
	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await previewApi.delete([
					{
						id
					}
				])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query(activeName.value)
				}
			})
			.catch((error) => {})
	}
	async function toExcel(val) {
		let expList
		const tHeader = []
		const filterVal = []
		let parms = {
			...form
		}
		const ret = val == 'dev' ? await previewApi.page(parms) : await monthApi.page(parms)
		if (ret.code == 200) {
			expList = ret.data.records || ret.data
			expList = expList.map((v) => ({ ...v, isSlow: v.isSlow ? v.isSlow : '否' }))
		}

		Object.keys(indexObj).forEach((key) => {
			tHeader.push(key)
			filterVal.push(indexObj[key])
		})
		const dictMap = {}
		let data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	async function toExcelPrint() {
		const ret = await salaryApi.gzExport({
			...form,
			reportType: '1'
		})
		downloadUtil.resultDownload(ret)
	}
	async function query(val) {
		queryParms.page = 1
		await getTableList(val)
		await getTotal()
	}

	function sizeChange(e) {
		queryParms.page = 1
		queryParms.size = e
		getTableList(activeName.value)
	}
	function pageChange(e) {
		queryParms.page = e
		getTableList(activeName.value)
	}

	onMounted(async () => {
		getTableList()
		getTotal()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
