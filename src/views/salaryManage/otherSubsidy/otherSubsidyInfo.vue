<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeName" @tab-change="getRecordList">
			<el-tab-pane label="其他费用明细" name="info">
				<el-form :model="form" inline>
					<el-form-item label="">
						<el-input placeholder="请输入关键词" v-model="form.searchKey"></el-input>
					</el-form-item>
					<el-form-item label="">
						<el-date-picker
							v-model="form.yearMonth"
							value-format="YYYYMM"
							type="month"
							@change="query"
							placeholder="选择日期"
						/>
					</el-form-item>
					<el-form-item>
						<el-button type="primary" @click="query">查询</el-button>
						<el-button type="primary" @click="add">新增</el-button>
						<el-button @click="reset">重置</el-button>
						<el-button type="primary" plain @click="toExcel(activeName)">导出Excel</el-button>
					</el-form-item>
					<el-form-item style="float: right">
						<el-popover :visible="visible" placement="top" :width="260" @hide="resetCopy()">
							<el-form>
								<el-form-item label="源月份">
									<el-date-picker
										type="month"
										v-model="form.fromYearMonth"
										placeholder="选择日期"
										style="width: 100%"
										value-format="YYYYMM"
									></el-date-picker>
								</el-form-item>
								<el-form-item label="复制到">
									<el-date-picker
										type="month"
										v-model="form.toYearMonth"
										placeholder="选择日期"
										style="width: 100%"
										value-format="YYYYMM"
									></el-date-picker>
								</el-form-item>
							</el-form>
							<div style="float: right; margin: 0" flex="">
								<el-button size="small" text @click="visible = false">取消</el-button>
								<el-button size="small" type="primary" @click="toCopy"> 确认 </el-button>
							</div>
							<template #reference>
								<el-button type="info" @click="visible = true">数据复制</el-button>
							</template>
						</el-popover>
					</el-form-item>
				</el-form>
				<el-table :data="tableList" border :headerCellStyle="{ backgroundColor: '#f5f5f5' }" ref="tableRef">
					<el-table-column type="selection" width="40" align="center" />
					<el-table-column v-for="item in ColumnInfo" v-bind="item"></el-table-column>
					<el-table-column label="操作">
						<template #default="scope">
							<el-button size="" type="primary" @click="changeAmount(scope.row, 'add')" class="op_button_css"
								>补款</el-button
							>
							<el-button size="" type="primary" @click="changeAmount(scope.row, 'reduce')" class="op_button_css"
								>扣款</el-button
							>
							<el-button size="" type="danger" @click="del(scope.row.id, activeName)" class="op_button_css"
								>删除</el-button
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

				<el-drawer title="添加费用" v-model="drawer" size="25%" @closed="amountData = {}">
					<el-form label-width="100px" size="default" label-position="top">
						<el-form-item :label="actionType == 'add' ? '补款类型' : '扣款类型'">
							<el-select value-key="id" v-model="amountData.dictName" placeholder="" @change="setItems">
								<el-option
									v-for="item in actionType == 'add' ? addDict : reduceDict"
									:key="item.id"
									:label="item.dictName"
									:value="item"
								></el-option>
							</el-select>
						</el-form-item>
						<el-form-item label="字典描述">
							<el-input disabled type="textarea" rows="2" v-model="amountData.dictDescription"></el-input>
						</el-form-item>
						<el-form-item :label="actionType == 'add' ? '实际补款(元)' : '实际扣款(元)'">
							<el-input-number v-model="amountData.realAmount"></el-input-number>
						</el-form-item>
						<el-form-item label="税务类别">
							<el-radio-group v-model="amountData.itemType">
								<el-radio label="税前"> </el-radio>
								<el-radio label="税后"> </el-radio>
							</el-radio-group>
						</el-form-item>
						<el-form-item label="补|扣依据具体描述">
							<el-input type="textarea" rows="4" v-model="amountData.memo"></el-input>
						</el-form-item>
						<el-form-item style="float: right">
							<el-button type="primary" @click="saveScoreChange">保存</el-button>
						</el-form-item>
					</el-form>
				</el-drawer>
				<el-drawer title="添加其他费用人员" @closed="resetInfo" destroy-on-close v-model="deptDrawer" size="20%">
					<el-form label-width="100px" label-position="top">
						<el-form-item label="所属年月">
							<el-date-picker
								class="time-picker"
								type="month"
								placeholder="请选择日期"
								v-model="formData.yearMonth"
								style="width: 100%"
								value-format="YYYYMM"
								@change="
									(v) => {
										getMonthlyPerson(v)
									}
								"
							></el-date-picker>
						</el-form-item>
						<el-form-item label="姓名">
							<el-autocomplete
								style="width: 100%"
								value-key="id"
								placeholder="选择日期后可搜索"
								:fetch-suggestions="fetchSuggestions"
								clearable
								v-model="formData.userName"
								@select="setPersonItems"
							>
								<template #default="{ item }">
									<div>{{ item.userName + '-' + item.orgName }}</div>
								</template>
							</el-autocomplete>
						</el-form-item>
						<!-- <el-form-item label="所属公司">
							<el-input placeholder="请输入" v-model="formData.company"></el-input>
						</el-form-item> -->

						<el-form-item style="float: right">
							<el-button type="primary" @click="saveDept">保存</el-button>
						</el-form-item>
					</el-form>
				</el-drawer>
			</el-tab-pane>
			<el-tab-pane label="其他费用记录" name="record">
				<el-form :model="form" inline size="default">
					<el-form-item label="">
						<el-input placeholder="请输入关键词" v-model="form.searchKey"></el-input>
					</el-form-item>
					<el-form-item>
						<el-button type="primary" @click="query()">查询</el-button>
						<el-button @click="reset">重置</el-button>
						<el-button type="primary" plain @click="toExcel(activeName)">导出Excel</el-button>
					</el-form-item>
				</el-form>
				<el-table :data="recordList" border :headerCellStyle="{ backgroundColor: '#f5f5f5' }">
					<el-table-column v-for="item in ColumnRecord" v-bind="item" />
					<el-table-column label="操作">
						<template #default="scope">
							<el-button size="" type="danger" @click="del(scope.row.id, activeName)" class="op_button_css"
								>删除</el-button
							>
						</template>
					</el-table-column>
				</el-table>
				<!-- 分页器 -->
				<el-pagination
					:total="recordParms.total"
					:page-size="recordParms.size"
					:current-page="recordParms.page"
					layout="total, prev, pager, next, sizes"
					@size-change="sizeChange"
					@current-change="pageChange"
				/>
			</el-tab-pane>
		</el-tabs>
	</div>
</template>

<script setup>
	import { ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import deductApi from '@/api/hr/salary/deductApi'
	import deductRecordApi from '@/api/hr/salary/deductRecordApi'
	import dictApi from '@/api/hr/salary/dictApi'
	import { deptActionType } from '@/utils/deptTaskConstants'
	import { Swall } from '@/utils/common'
	import standardApi from '@/api/hr/salary/standardApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	const activeName = ref('info')
	const visible = ref(false)
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	const deptOptionsFmt = ref(tool.data.get('deptDictionary'))
	const props = defineProps({
		firstOrgId: {
			type: String,
			default: ''
		}
	})
	const tableRef = ref()
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const recordParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		yearMonth: ''
	})
	const actionType = ref()
	const tableList = ref([])
	const recordList = ref([])
	const ColumnInfo = [
		{
			label: '所属年月',
			prop: 'yearMonth'
		},
		{
			label: '姓名',
			prop: 'userName'
		},
		{
			label: '所属公司',
			prop: 'company'
		},
		{
			label: '税前补发小计',
			prop: 'addAmount'
		},
		{
			label: '税前补扣小计',
			prop: 'minusAmount'
		},
		{
			label: '税后补发小计',
			prop: 'lastAddAmount'
		},
		{
			label: '税后补扣小计',
			prop: 'lastMinusAmount'
		}
	]
	const ColumnRecord = [
		{
			label: '所属年月',
			prop: 'yearMonth'
		},
		{
			label: '姓名',
			prop: 'userName'
		},
		{
			label: '所属公司',
			prop: 'company'
		},
		{
			label: '费用类型',
			prop: 'dictType'
		},
		{
			label: '补款|扣款类型',
			prop: 'dictName'
		},
		{
			label: '税务类别',
			prop: 'itemType'
		},
		{
			label: '实际补|扣款值',
			prop: 'realAmount'
		},
		{
			label: '描述',
			prop: 'memo'
		}
	]

	async function getTableList() {
		const ret = await deductApi.page({
			...form.value,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.orgName = deptOptionsFmt.value[v.orgId]?.name
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	async function getRecordList() {
		const ret = await deductRecordApi.page({
			...form.value,
			size: recordParms.size,
			current: recordParms.page
		})
		if (ret.code == 200) {
			recordList.value = ret.data.records.map((v) => {
				v.orgName = deptOptionsFmt.value[v.orgId]?.name
				v.realAmount =
					v.realAmount != 0
						? v.dictType == deptActionType.ADD
							? '+' + v.realAmount
							: '-' + v.realAmount
						: v.realAmount
				v.dictType = v.dictType == deptActionType.ADD ? '补款' : '扣款'
				return v
			})
			recordParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------

	async function del(id, type) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = type == 'info' ? await deductApi.delete([{ id }]) : await deductRecordApi.delete([{ id }])
				if (ret.code == 200) {
					Swall('success', '删除成功')
					await getTableList()
					await getRecordList()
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
	async function toExcel(type) {
		let expList
		let Column
		if (type == 'info') {
			Column = ColumnInfo
			const ret = await deductApi.page({
				...form.value
			})
			if (ret.code == 200) {
				expList = ret.data.records.map((v) => {
					v.orgName = deptOptionsFmt.value[v.orgId]?.name
					return v
				})
			}
		} else {
			Column = ColumnRecord
			const ret = await deductRecordApi.page({ ...form.value })
			if (ret.code == 200) {
				expList = ret.data.records.map((v) => {
					v.orgName = deptOptionsFmt.value[v.orgId]?.name
					v.realAmount =
						v.realAmount != 0
							? v.dictType == deptActionType.ADD
								? '+' + v.realAmount
								: '-' + v.realAmount
							: v.realAmount
					v.dictType = v.dictType == deptActionType.ADD ? '补款' : '扣款'
					return v
				})
			}
		}

		const tHeader = Column.map((v) => v.label)
		const filterVal = Column.map((v) => v.prop)
		const dictMap = {}
		let data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	async function changeAmount(row, type) {
		amountData.value.yearMonth = row.yearMonth
		amountData.value.addId = row.id
		amountData.value.dictType = type == 'add' ? 1 : 2
		actionType.value = type
		drawer.value = true
	}
	function setItems(item) {
		nextTick(() => {
			amountData.value.dictName = item.dictName
			amountData.value.realAmount = item.dictAmount
			amountData.value.dictDescription = item.dictDescription
		})
	}
	// 获取加分和减分字典

	const addDict = ref()
	const reduceDict = ref()
	async function getAllDict() {
		const addRet = await dictApi.page({ dictType: deptActionType.ADD })
		const reduceRet = await dictApi.page({ dictType: deptActionType.REDUCE })
		if (addRet.code !== 200 || reduceRet.code !== 200) {
			Swall('error', '请求失败')
			return
		}
		addDict.value = addRet.data.records
		reduceDict.value = reduceRet.data.records
	}

	function query() {
		if (activeName.value == 'info') {
			queryParms.page = 1
			getTableList()
		} else {
			recordParms.page = 1
			getRecordList()
		}
	}
	function sizeChange(e) {
		if (activeName.value == 'info') {
			queryParms.page = 1
			queryParms.size = e
			getTableList()
		} else {
			recordParms.page = 1
			recordParms.size = e
			getRecordList()
		}
	}
	function pageChange(e) {
		if (activeName.value == 'info') {
			queryParms.page = e
			getTableList()
		} else {
			recordParms.page = e
			getRecordList()
		}
	}
	// 抽屉部分
	const formData = ref({
		yearMonth: moment().format('YYYYMM')
	})
	const amountData = ref({})
	const drawer = ref(false)
	const deptDrawer = ref(false)
	function add() {
		// resetInfo()
		deptDrawer.value = true
	}
	async function saveDept() {
		const ret = await deductApi.add(formData.value)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			deptDrawer.value = false
			query()
		} else {
			Swall('error', ret.msg)
		}
	}
	async function saveScoreChange() {
		if (!amountData.value.dictName) {
			Swall('error', '请选择加/减项')
			return
		}
		const ret = await deductRecordApi.add(amountData.value)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			drawer.value = false
			query()
		}
	}
	const rightPersonList = ref([])
	function resetInfo() {
		nextTick(() => {
			formData.value = {
				yearMonth: '',
				orgId: ''
			}
			filteredList.value = []
		})
	}
	function resetCopy() {
		form.value.fromYearMonth = ''
		form.value.toYearMonth = ''
		visible.value = false
	}
	async function toCopy() {
		if (!form.value.fromYearMonth || !form.value.toYearMonth) {
			Swall('error', '请选择复制的起止年月')
			return
		}
		await ElMessageBox.confirm(
			`确定复制勾选的${form.value.fromYearMonth}的数据到${form.value.toYearMonth}吗?`,
			'提示',
			{
				confirmButtonText: '确定',
				cancelButtonText: '取消',
				type: 'warning'
			}
		)
			.then(async () => {
				let ids = []
				if (tableRef.value) {
					ids = tableRef.value.getSelectionRows().map((v) => v.id)
				}
				const ret = await deductApi.copy({
					ids,
					fromYearMonth: form.value.fromYearMonth,
					toYearMonth: form.value.toYearMonth
				})
				if (ret.code == 200) {
					Swall('success', '操作成功')
					resetCopy()
					query()
				} else {
					Swall('error', ret.msg)
				}
			})
			.catch((error) => {})
	}
	async function getMonthlyPerson(yearMonth) {
		const ret = await standardApi.listByYearMonth({
			yearMonth
		})
		if (ret.code == 200) {
			rightPersonList.value = ret.data
		}
	}
	function fetchSuggestions(queryString, callback) {
		let filteredList =
			rightPersonList.value.length > 0
				? rightPersonList.value.filter((item) => {
						return item['userName'].toLowerCase().indexOf(queryString.toLowerCase()) > -1
				  })
				: []
		callback(filteredList)
	}
	function setPersonItems(item) {
		nextTick(() => {
			formData.value.userName = item.userName
			formData.value.standardId = item.id
		})
	}
	onMounted(async () => {
		await getAllDict()
		getRecordList()
		query()
	})
</script>

<style lang="scss" scoped></style>
