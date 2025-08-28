<template>
	   <!--报销 -->
	<div>
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add" v-if="hasPerm('REIMBURSEMENT_EDIT')">新增</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
			<div style="float: right" flex="" v-if="hasPerm('REIMBURSEMENT_EDIT')">
				<el-button type="danger" @click="toDelAll">删除全部</el-button>
				<upload-excel :on-success="handleSuccess" />
			</div>
		</el-form>

		<el-table
			:data="tableList"
			border
			size="small"
			table-layout="auto"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column label="序号" type="index" align="center"> </el-table-column>
			<el-table-column min-width="100" v-for="item in Columuns" v-bind="item" show-overflow-tooltip> </el-table-column>
			<el-table-column label="操作" width="140" align="center" fixed="right" v-if="hasPerm('REIMBURSEMENT_EDIT')">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
						>查看</el-button
					>
					<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
		<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="resetInfo">
			<JkFormArea
				title="部门报销公示"
				type="work"
				:sn="formData.sn"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="经营单位" colspan="7">
							<el-input placeholder="" v-model="formData.unitName"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="时间范围" colspan="7">
							<el-input placeholder="" v-model="formData.timeRange"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="办公费">
							<el-input placeholder="" v-model="formData.officeAmount"></el-input>
						</jk-form-item>
						<jk-form-item label="人力成本">
							<el-input placeholder="" v-model="formData.laborAmount"></el-input>
						</jk-form-item>
						<jk-form-item label="交通费">
							<el-input placeholder="" v-model="formData.trafficAmount"></el-input>
						</jk-form-item>
						<jk-form-item label="招待费">
							<el-input placeholder="" v-model="formData.enterAmount"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="评审费/服务费">
							<el-input placeholder="" v-model="formData.serviceAmount"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="其他费用">
							<el-input placeholder="" v-model="formData.otherAmount"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="合计">
							<el-input placeholder="" v-model="formData.totalAmount"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注">
							<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup>
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import expenseApi from '@/api/prjPayment/expenseApi'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	const form = reactive({
		searchKey: '',
		yearMonth: moment().format('YYYYMM')
	})
	const drawer = ref(false)
	const tableList = ref([])
	const actionType = ref()
	const formData = ref({})
	const Columuns = ref([
		{
			label: '经营单位',
			prop: 'unitName'
		},
		{
			label: '时间范围',
			prop: 'timeRange'
		},
		{
			label: '办公费',
			prop: 'officeAmount'
		},
		{
			label: '人力成本',
			prop: 'laborAmount'
		},
		{
			label: '交通费',
			prop: 'trafficAmount'
		},
		{
			label: '招待费',
			prop: 'enterAmount'
		},
		{
			label: '评审费/服务费',
			prop: 'serviceAmount'
		},
		{
			label: '其他费用',
			prop: 'otherAmount'
		},
		{
			label: '备注',
			prop: 'memo'
		},
		{
			label: '合计',
			prop: 'totalAmount'
		}
	])
	const mapObj = Columuns.value.reduce((acc, { label, prop }) => {
		acc[label] = prop
		return acc
	}, {})
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	async function getTableList() {
		const ret = await expenseApi.page({
			...form,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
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
				const ret = await expenseApi.delete([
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
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		query()
	}
	const importList = ref([])

	function handleSuccess({ header, results }) {
		nextTick(() => {
			importList.value = []
			const res = results.map((obj) => {
				const newObj = {}
				const zhKeys = Object.keys(obj)

				zhKeys.forEach((zhkey) => {
					const enKey = mapObj[zhkey]
					// if(当前的key是日期相关的，要额外处理)
					newObj[enKey] = obj[zhkey]
					// newObj['id'] = snowflake.generate()
					if ([''].includes(enKey)) {
						newObj[enKey] = obj[zhkey] ? moment(new Date(tool.formatExcelDate(obj[zhkey]))).format('YYYY-MM-DD') : ''
					} else {
						newObj[enKey] = obj[zhkey]
					}
				})
				return newObj
			})
			importList.value = [...res].map((v) => {
				Object.keys(v).forEach((k) => {
					if (k == 'undefined') {
						delete v[k]
					}
				})
				return v
			})
			importNotice()
		})
	}
	async function importNotice() {
		const ret = await expenseApi.importNotice({
			importData: importList.value.map((item) => {
				const updatedItem = { ...item }
				for (const key in updatedItem) {
					if (typeof updatedItem[key] === 'number' && !isNaN(updatedItem[key])) {
						updatedItem[key] = parseFloat(updatedItem[key].toFixed(2))
					}
				}
				return updatedItem
			})
		})
		if (ret.code == 200) {
			Swall('success', '导入成功')
			query()
		}
	}
	function add() {
		actionType.value = ''
		drawer.value = true
	}

	async function toDelAll() {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await expenseApi.delAll()
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch((error) => {
				ElMessage.warning('已取消操作')
			})
	}
	async function toExcel() {
		let expList
		const ret = await expenseApi.page({
			...form
		})
		if (ret.code == 200) {
			expList = ret.data.records
		}
		const tHeader = []
		const filterVal = []
		Columuns.value.map((v) => {
			tHeader.push(v.label)
			filterVal.push(v.prop)
		})
		const dictMap = {}
		let data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}

	async function toEdit(row, type) {
		await getDetail(row.id)
		actionType.value = type
		drawer.value = true
	}
	async function getDetail(id) {
		const ret = await expenseApi.detail({
			id
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
			})
		}
	}

	function query() {
		queryParms.page = 1
		getTableList()
	}

	const save = async () => {
		let formDataFmt = { ...formData.value }
		tool.checkRequired([], formDataFmt)

		const ret = actionType.value == 'edit' ? await expenseApi.edit(formDataFmt) : await expenseApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			getTableList()
			drawer.value = false
			actionType.value = 'see'
		}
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

	function resetInfo() {
		formData.value = {}
	}

	onMounted(async () => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
