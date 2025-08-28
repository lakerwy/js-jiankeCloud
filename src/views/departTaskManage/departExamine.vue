<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeName" @tab-change="getRecordList">
			<el-tab-pane label="部门考核列表" name="1">
				<el-form :model="form" inline>
					<!-- <el-form-item label="">
						<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
					</el-form-item> -->
					<el-form-item label="">
						<el-date-picker v-model="form.year" type="year" @change="query" placeholder="选择年份" />
					</el-form-item>
					<el-form-item>
						<el-button type="primary" @click="query">查询</el-button>
						<el-button type="primary" @click="add">新增</el-button>
						<!-- <el-button type="primary" plain @click="toExcel">导出Excel</el-button> -->
						<el-button @click="reset">重置</el-button>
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
					<el-table-column label="加分小计" prop="addScore" />
					<el-table-column label="减分小计" prop="minusScore" />
					<el-table-column label="考核总分" prop="totalScore" />
					<el-table-column label="操作">
						<template #default="scope">
							<el-button size="" type="primary" @click="changeScore(scope.row, 'add')" class="op_button_css"
								>加分</el-button
							>
							<el-button size="" type="primary" @click="changeScore(scope.row, 'reduce')" class="op_button_css"
								>减分</el-button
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

				<el-drawer title="添加考核" v-model="drawer" size="20%" @closed="scoreData = {}">
					<el-form label-width="80px" size="default">
						<el-form-item :label="actionType == 'add' ? '加分项' : '减分项目'">
							<el-select value-key="id" v-model="scoreData.dictName" placeholder="" @change="setItems">
								<el-option
									v-for="item in actionType == 'add' ? addDict : reduceDict"
									:key="item.id"
									:label="item.dictName"
									:value="item"
								></el-option>
							</el-select>
						</el-form-item>
						<el-form-item label="类型">
							<el-input disabled v-model="scoreData.dictName"></el-input>
						</el-form-item>
						<el-form-item label="分值">
							<el-input-number disabled v-model="scoreData.dictScore"></el-input-number>
						</el-form-item>
						<el-form-item label="字典描述">
							<el-input disabled type="textarea" rows="2" v-model="scoreData.dictDescription"></el-input>
						</el-form-item>
						<el-form-item :label="actionType == 'add' ? '实际加分' : '实际减分'">
							<el-input-number v-model="scoreData.realScore"></el-input-number>
						</el-form-item>
						<el-form-item label="加|减依据具体描述">
							<el-input type="textarea" rows="4" v-model="scoreData.memo"></el-input>
						</el-form-item>
						<el-form-item style="float: right">
							<el-button type="primary" @click="saveScoreChange">保存</el-button>
						</el-form-item>
					</el-form>
				</el-drawer>
				<el-drawer title="添加考核部门" @closed="resetInfo" destroy-on-close v-model="deptDrawer" size="20%">
					<el-form size="default">
						<el-form-item label="部门">
							<el-select style="width: 80%" clearable filterable v-model="formData.orgId" placeholder="">
								<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.id"></el-option>
							</el-select>
						</el-form-item>
						<el-form-item label="年度">
							<el-input disabled v-model="formData.assYear" style="width: 80%"></el-input>
						</el-form-item>
						<el-form-item style="float: right">
							<el-button type="primary" @click="saveDept">保存</el-button>
						</el-form-item>
					</el-form>
				</el-drawer>
			</el-tab-pane>
			<el-tab-pane label="部门考核记录" name="2">
				<el-table
					:data="recordList"
					border
					:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
					default-expand-all
					:key="Math.random()"
				>
					<el-table-column label="部门名称" prop="orgName"></el-table-column>
					<el-table-column label="年度" prop="assYear"></el-table-column>
					<el-table-column label="考核类型" prop="dictType" />
					<el-table-column label="加分|减分类型" prop="dictName" />
					<el-table-column label="实际加|减分值" prop="realScore" />
					<el-table-column label="描述" prop="memo" />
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
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'
	import deptAssApi from '@/api/info/deptAssApi'
	import deptRecordsApi from '@/api/info/deptRecordsApi'
	import deptDictApi from '@/api/info/deptDictApi'
	import { deptActionType } from '@/utils/deptTaskConstants'
	import { Swall } from '@/utils/common'
	const activeName = ref('1')
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	const deptOptionsFmt = ref(tool.data.get('deptDictionary'))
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
	const recordParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		year: moment().format('YYYY')
	})
	const actionType = ref()
	const tableList = ref([])
	const recordList = ref([])

	async function getTableList() {
		const ret = await deptAssApi.page({
			assYear: moment(form.value.year).format('YYYY'),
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
		const ret = await deptRecordsApi.page({
			size: recordParms.size,
			current: recordParms.page
		})
		if (ret.code == 200) {
			recordList.value = ret.data.records.map((v) => {
				v.orgName = deptOptionsFmt.value[v.orgId]?.name
				v.realScore =
					v.realScore != 0 ? (v.dictType == deptActionType.ADD ? '+' + v.realScore : '-' + v.realScore) : v.realScore
				v.dictType = v.dictType == deptActionType.ADD ? '加分' : '减分'
				return v
			})
			recordParms.total = ret.data.total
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
				const ret = await deptTaskApi.delete([{ id }])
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
		scoreData.value.orgId = row.orgId
		scoreData.value.assYear = row.assYear
		scoreData.value.assId = row.id
		actionType.value = type
		drawer.value = true
	}
	// 获取加分和减分字典

	const addDict = ref()
	const reduceDict = ref()
	async function getAllDict() {
		const addRet = await deptDictApi.page({ dictType: deptActionType.ADD })
		const reduceRet = await deptDictApi.page({ dictType: deptActionType.REDUCE })
		if (addRet.code !== 200 || reduceRet.code !== 200) {
			Swall('error', '请求失败')
			return
		}
		addDict.value = addRet.data.records
		reduceDict.value = reduceRet.data.records
	}
	function setItems(item) {
		nextTick(() => {
			scoreData.value.dictId = item.id
			scoreData.value.dictName = item.dictName
			scoreData.value.dictScore = item.dictScore
			scoreData.value.dictDescription = item.dictDescription
		})
	}
	function query() {
		queryParms.page = 1
		getTableList()
	}
	function sizeChange(e) {
		if (activeName.value == '1') {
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
		if (activeName.value == '1') {
			queryParms.page = e
			getTableList()
		} else {
			recordParms.page = e
			getRecordList()
		}
	}
	// 抽屉部分
	const formData = ref({
		assYear: moment().format('YYYY'),
		orgId: ''
	})
	const scoreData = ref({})
	const drawer = ref(false)
	const deptDrawer = ref(false)
	function add() {
		// resetInfo()
		deptDrawer.value = true
	}
	async function saveDept() {
		if (!formData.value.orgId) {
			Swall('error', '请选择部门')
			return
		}
		const ret = await deptAssApi.add(formData.value)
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
	async function saveScoreChange() {
		if (!scoreData.value.dictName) {
			Swall('error', '请选择加/减项')
			return
		}
		const ret = await deptRecordsApi.add(scoreData.value)
		if (ret.code == 200) {
			await Swal({
				icon: 'success',
				text: '保存成功',
				button: false,
				timer: 1000
			})
			drawer.value = false
			query()
		}
	}
	function resetInfo() {
		nextTick(() => {
			formData.value = {
				assYear: moment().format('YYYY'),
				orgId: ''
			}
		})
	}
	onMounted(async () => {
		await getAllDict()
		getRecordList()
		query()
	})
</script>

<style lang="scss" scoped></style>
