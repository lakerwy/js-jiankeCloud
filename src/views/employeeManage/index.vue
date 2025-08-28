<template>
	<div class="app-container style-fmt">
		<div flex="main:justify">
			<el-form :model="form" inline size="default">
				<el-form-item v-if="hasPerm('ALL_TASK_LIST')">
					<el-input v-model="form.searchKey" placeholder="请输入姓名"></el-input>
				</el-form-item>
				<el-form-item v-if="hasPerm('ALL_TASK_LIST')">
					<el-select filterable v-model="form.firstOrgId" placeholder="请选择部门" clearable @change="query">
						<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.id"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item>
					<el-date-picker
						v-model="form.year"
						value-format="YYYY"
						:clearable="false"
						type="year"
						@change="query"
						placeholder="选择年份"
					/>
				</el-form-item>
				<el-form-item>
					<el-select v-model="form.season" placeholder="" @change="query">
						<el-option
							v-for="item in seasonOptions"
							:key="item.value"
							:label="item.label"
							:value="item.value"
						></el-option>
					</el-select>
				</el-form-item>
				<el-form-item>
					<el-select v-model="form.isFill" clearable placeholder="是否填报目标" @change="query">
						<el-option label="是" :value="1"></el-option>
						<el-option label="否" :value="0"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item>
					<el-select v-model="form.isScore" clearable placeholder="是否评分" @change="query">
						<el-option label="是" :value="1"></el-option>
						<el-option label="否" :value="0"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item>
					<el-select v-model="form.empSeasonLevel" clearable placeholder="评级筛选" @change="query">
						<el-option v-for="item in txtArray" :value="item" :key="item"></el-option>
					</el-select>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="query">查询</el-button>
					<el-button @click="reset">重置</el-button>
					<el-button :loading="loading" type="primary" v-if="isOpenTarget" @click="toTask({}, '1703610689997307905')"
						>新增目标</el-button
					>
					<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
					<el-button v-if="hasPerm('REVIEWER_BTN')" type="success" @click="dialogVisible = true"
						>批量设置评级人</el-button
					>
				</el-form-item>
			</el-form>

			<el-table
				border
				size="small"
				:data="totalList"
				style="margin-bottom: 10px; width: 450px"
				v-if="totalList && totalList.length > 0"
			>
				<template v-for="item in txtArray" :key="item">
					<el-table-column :label="item" :min-width="60" :prop="item" align="center"> </el-table-column>
				</template>
			</el-table>
		</div>
		<el-table
			:data="tableList"
			@selection-change="handleSelectionChange"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column v-if="hasPerm('REVIEWER_BTN')" type="selection" prop="empId" width="60" />
			<el-table-column label="序号" type="index" width="60"> </el-table-column>
			<el-table-column label="人员姓名" prop="userName" width="120"> </el-table-column>
			<el-table-column label="年度" prop="year" width="120"> </el-table-column>
			<el-table-column label="季度" prop="seasonName" width="120"> </el-table-column>
			<el-table-column label="所属一级部门" prop="firstOrgName"> </el-table-column>
			<el-table-column label="所属子级部门" prop="orgName"> </el-table-column>
			<el-table-column v-if="hasPerm('REVIEWER_BTN')" label="评级人" prop="assesUserId">
				<template #default="scope">
					<el-select
						filterable
						@change="(selectedItem) => setUser(scope.row, selectedItem)"
						v-model="scope.row.assesUserName"
						value-key="id"
					>
						<el-option
							v-for="item in allUserList"
							:key="item.id"
							:label="`${item.name} - ${item.firstOrgName}`"
							:value="item"
						></el-option>
					</el-select>
				</template>
			</el-table-column>
			<el-table-column label="目标审核状态" prop="status" width="110">
				<template #default="scope">
					<el-tag
						:type="scope.row.status ? (scope.row.status == processStatus.COMPLETED ? 'success' : 'warning') : 'danger'"
						>{{
							scope.row.status ? (scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中') : '未填报'
						}}</el-tag
					>
				</template>
			</el-table-column>

			<el-table-column label="季度评级" prop="epEmpSeasonLevel" width="110">
				<template #default="scope">
					<el-select
						:disabled="hasEpEmpSeasonLevelPerm(scope.row) || scope.row.userId == userInfo.id"
						v-model="scope.row.epEmpSeasonLevel"
						placeholder=""
						@change="updateField(scope.row.epEmpSeasonLevel, 'empSeasonLevel', scope.row.epId)"
					>
						<el-option v-for="item in txtArray" :value="item" :key="item"></el-option>
					</el-select> </template
			></el-table-column>

			<el-table-column label="操作" width="310">
				<template #default="scope">
					<el-button
						v-if="scope.row.status == processStatus.COMPLETED"
						size="small"
						type="primary"
						@click="toEdit(scope.row, '目标')"
						class="op_button_css"
						>查看目标</el-button
					>
					<el-button
						v-if="scope.row.isScored == '是'"
						size="small"
						type="primary"
						@click="toEdit(scope.row, '评分')"
						class="op_button_css"
						>查看评分</el-button
					>

					<el-button
						v-if="
							scope.row.isScored == '否' &&
							scope.row.status == processStatus.COMPLETED &&
							scope.row.userId == userInfo.id &&
							isOpenScore
						"
						size="small"
						type="primary"
						@click="toTask(scope.row, '1703612253067608065')"
						class="op_button_css"
						>绩效评估</el-button
					>

					<el-button
						size="small"
						v-if="scope.row.delTask == '1' && scope.row.status == processStatus.COMPLETED && hasPerm('TASK_BTN')"
						type="danger"
						@click="delTask(scope.row, 'delTask')"
						class="op_button_css"
						>删除目标</el-button
					>
					<el-button
						size="small"
						v-if="
							scope.row.delPerformance == '1' && scope.row.epStatus == processStatus.COMPLETED && hasPerm('TASK_BTN')
						"
						type="danger"
						@click="delTask(scope.row, 'delPerformance')"
						class="op_button_css"
						>删除评分</el-button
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
	</div>
	<startProcess ref="startProcessRef" />
	<ProcessDetail ref="processDetailRef" />

	<el-dialog :destroy-on-close="true" title="选择评级人" v-model="dialogVisible" width="400">
		<el-form>
			<el-form-item label="">
				<el-select filterable @change="handleSelect" v-model="assesUserName" value-key="id" style="width: 360px">
					<el-option
						v-for="item in allUserList"
						:key="item.id"
						:label="`${item.name} - ${item.firstOrgName}`"
						:value="item"
					></el-option>
				</el-select>
			</el-form-item>

			<div style="text-align: center; margin-top: 36px">
				<el-button @click="handleCancel">取消</el-button>
				<el-button type="primary" @click="setUsers">确定</el-button>
			</div>
		</el-form>
	</el-dialog>
</template>

<script setup>
	import { processStatus } from '@/utils/constants'
	import participantsApi from '@/api/employee/participantsApi'
	import taskFlwApi from '@/api/employee/taskFlwApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessageBox, ElMessage } from 'element-plus'
	import { seasonFmt } from '@/utils/constants'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { seasonOptions } from '@/utils/constants'
	import _ from 'lodash'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'

	const allUserList = tool.data.get('allUserList')
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	const userInfo = ref(tool.data.get('USER_INFO'))
	const processDetailRef = ref()
	const loading = ref(true)
	const txtArray = ref(['S', 'A', 'B', 'C', 'D'])
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		searchKey: null,
		year: moment().format('YYYY'),
		season: null
	})
	const totalNum = ref(0)
	const maxNum = computed(() => {
		return Math.ceil(totalNum.value * 0.15)
	})
	const tableList = ref()
	const totalList = ref([])
	function formatData(data) {
		const result = {}
		data.forEach((obj) => {
			result[obj.empSeasonLevel] = obj.empSeasonLevelNums
		})
		return [result]
	}
	async function getTableList() {
		const ret = await taskFlwApi.page({
			...form.value,
			size: queryParms.size,
			current: queryParms.page
		})
		const totalRet = await taskFlwApi.total({ ...form.value })
		if (totalRet.code == 200 && totalRet.data && totalRet.data.empAssVoList.length > 0) {
			totalList.value = formatData(totalRet.data.empAssVoList)
			totalNum.value = totalRet.data.empAssNums
		} else {
			totalList.value = []
			totalNum.value = 0
		}

		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.seasonName = seasonFmt.value[v.season]
				v.isScored = v.epId ? '是' : '否'
				return v
			})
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
				const ret = await taskFlwApi.delete([{ id }])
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

	// -----------------------流程部分开始--------------------------
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import processMyApi from '@/api/flw/processMyApi'
	import performanceApi from '@/api/employee/performanceApi'
	import { Swall } from '@/utils/common'
	import configCheckApi from '@/api/dev/configCheckApi'
	const myModelList = ref([])
	const startProcessRef = ref()

	async function getModelList() {
		const ret = await processMyApi.processMyModelList()
		myModelList.value = ret
		loading.value = false
	}

	async function toTask(row, id) {
		const model = myModelList.value.filter((v) => v.id == id)
		if (model && model.length > 0) {
			startProcessRef.value.onOpen(model[0], 'NEW', row)
		} else {
			Swall('error', '请先检查流程')
		}
	}
	// -----------------------流程部分结束--------------------------
	function reset() {
		form.value = {
			searchKey: null,
			year: moment().format('YYYY'),
			season: null
		}
		const { value } = tool.getCurrentQuarter()
		form.value.season = value
		query()
	}
	async function toExcel() {
		const ret = await taskFlwApi.page({
			...form.value
		})
		let expList = ret.data.records.map((v) => {
			v.seasonName = seasonFmt.value[v.season]
			v.isScored = v.epId ? '是' : '否'
			v.status = v.status ? (v.status == processStatus.COMPLETED ? '已办结' : '审核中') : '未填报'
			return v
		})
		const tHeader = ['人员姓名', '年度', '季度', '所属一级部门', '目标审核状态', '季度评级', '季度评分']
		const filterVal = [
			'userName',
			'year',
			'seasonName',
			'firstOrgName',
			'status',
			'epEmpSeasonLevel',
			'epEmpSeasonScore'
		]
		const dictMap = {}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	async function updateField(val, fieldName, epId) {
		if (!epId) {
			Swall('error', `该员工未提交季度评分`)
			getTableList()
			return
		}
		ElMessageBox.confirm(`确定设置评级为${val}吗？设置后将无法修改！`, '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await performanceApi.update({
					epId,
					colName: fieldName,
					colValue: val
				})
				if (ret.code == 200) {
					ElMessage.success('操作成功')
					getTableList()
				}
			})
			.catch(() => {
				getTableList()
			})
	}

	async function toEdit(row, type) {
		processDetailRef.value.onOpen({ id: type == '目标' ? row.processInstanceId : row.epProcessInstanceId })
	}
	function hasEpEmpSeasonLevelPerm(row) {
		if (hasPerm('TASK_LEVEL_BTN')) {
			return false
		} else if (row.epEmpSeasonLevel) {
			return true
		} else if (hasPerm('TASK_BTN')) {
			return false
		} else return true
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
	const isOpenTarget = ref(false)
	const isOpenScore = ref(false)
	async function getConfigByKey() {
		const targetResult = await configCheckApi.getConfigByKey({ configKey: 'IS_ENABLE_TARGET' })
		const scoreResult = await configCheckApi.getConfigByKey({ configKey: 'IS_ENABLE_SCORE' })
		if (targetResult.code == 200 && scoreResult.code == 200) {
			isOpenTarget.value = JSON.parse(targetResult.data)
			isOpenScore.value = JSON.parse(scoreResult.data)
		}
	}
	provide('getTaskList', query)
	async function delTask(row, type) {
		let delText = ''
		let params = {
			delFlag: type,
			id: row.id,
			epId: row.epId
		}
		if (type == 'delTask') {
			delText = '删除目标，评分将被同步删除，请在规定时间内及时发起新的目标、绩效评估流程！'
		} else {
			delText = '删除评分，请在规定时间内及时发起新的绩效评估流程！'
		}
		ElMessageBox.confirm(delText, '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await taskFlwApi.del(params)
			if (ret.code == 200) {
				Swall('success', '操作成功')
				query()
			} else {
				Swall('error', ret.msg)
			}
		})
	}

	// 设置评审人
	function setUser(row, item) {
		console.log('setUser', {
			row,
			item
		})
		ElMessageBox.confirm('确定设置吗', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await participantsApi.setAssesUser({
					idList: [row.empId],
					assesUserId: item.id,
					assesUserName: item.name
				})
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				} else {
					Swall('error', ret.msg)
					query()
				}
			})
			.finally(() => {
				query()
			})
	}

	// 批量
	const selectedIds = ref([])
	function handleSelectionChange(params) {
		selectedIds.value = params?.map((v) => v.empId)
		selectedIds.value = _.compact(selectedIds.value)
		console.log('handleSelectionChange', selectedIds.value, params)
	}

	const dialogVisible = ref(false)
	const assesUserId = ref()
	const assesUserName = ref()

	function handleSelect(item) {
		assesUserId.value = item.id
		assesUserName.value = item.name
	}

	function handleCancel() {
		dialogVisible.value = false
		assesUserName.value = ''
	}
	async function setUsers() {
		if (selectedIds.value?.length < 1) return Swall('error', '请选择要设置人员')

		if (!assesUserName.value) return Swall('error', '请选择评级人')
		const ret = await participantsApi.setAssesUser({
			idList: selectedIds.value,
			assesUserId: assesUserId.value,
			assesUserName: assesUserName.value
		})
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
		} else {
			Swall('error', ret.msg)
			query()
		}

		handleCancel()
	}

	onMounted(async () => {
		const { value } = tool.getCurrentQuarter()
		form.value.season = value
		getConfigByKey()
		query()
		await getModelList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
