<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="" v-if="hasPerm('ALL_TASK_LIST')">
				<!-- <el-input v-model="form.searchKey" placeholder="请输入关键词"></el-input> -->
				<el-select clearable filterable v-model="form.orgId" placeholder="请选择部门">
					<el-option v-for="item in alldeptDictionary" :key="item.id" :label="item.name" :value="item.id"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="">
				<el-date-picker v-model="form.year" type="year" @change="query" placeholder="选择年份" />
			</el-form-item>
			<el-form-item label="">
				<el-select clearable filterable v-model="form.isScored" placeholder="是否评分">
					<el-option label="已评分" :value="1"></el-option>
					<el-option label="待评分" :value="0"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add" v-if="hasPerm('ALL_TASK_LIST')">新增</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
			</el-form-item>
		</el-form>

		<a-collapse v-model:activeKey="activeKey" accordion>
			<a-collapse-panel :key="index" v-for="(item, index) in tableList" :header="item.orgName">
				<el-table
					:data="item.taskList"
					border
					style="width: 100%"
					size="small"
					:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
					:cell-style="{ backgroundColor: 'rgb(250,250,250)' }"
				>
					<el-table-column label="序号" type="index" width="50" align="center" />
					<el-table-column label="年度重点工作任务" prop="taskName" width="150" />
					<el-table-column label="开始/结束时间" prop="startDate" width="100">
						<template #default="scope">
							<div>
								<el-tag type="success">{{ scope.row.startDate }}</el-tag>
							</div>
							<div style="margin-top: 6px">
								<el-tag type="info">{{ scope.row.endDate }}</el-tag>
							</div>
						</template>
					</el-table-column>
					<el-table-column label="过程节点" prop="node" width="300">
						<template #default="scope">
							<el-input
								placeholder=""
								type="textarea"
								rows="3"
								autosize
								:disabled="!hasPerm('ALL_TASK_LIST')"
								v-model="scope.row.node"
								@blur="updateField(scope.row.node, 'node', scope.row.id)"
							></el-input>
						</template>
					</el-table-column>
					<el-table-column label="标志性成果" prop="markResult" />
					<el-table-column label="权重" prop="rate" width="60" />
					<el-table-column label="实际完成情况描述" width="210">
						<template #default="scope">
							<el-input
								placeholder=""
								type="textarea"
								:disabled="scope.row.finishStatus == 100"
								:autosize="{ minRows: 2 }"
								v-model="scope.row.memo"
								@blur="updateField(scope.row.memo, 'memo', scope.row.id)"
							></el-input>
						</template>
					</el-table-column>
					<el-table-column label="成果附件" width="220">
						<template #default="scope">
							<el-form :disabled="scope.row.finishStatus == 100">
								<XnNewUpload
									@success="updateField(scope.row.attach, 'attach', scope.row.id, scope.row)"
									:disabled="scope.row.finishStatus == 100"
									v-model="scope.row.attach"
								></XnNewUpload>
							</el-form>
						</template>
					</el-table-column>
					<el-table-column label="完成进度" width="100">
						<template #default="scope">
							<el-input
								style="width: 70px"
								:disabled="scope.row.finishStatus == 100"
								v-model="scope.row.finishStatus"
								@blur="updateField(scope.row.finishStatus, 'finishStatus', scope.row.id, scope.row)"
							>
								<template #suffix> % </template></el-input
							>
						</template>
					</el-table-column>
					<el-table-column label="进度分" prop="progressScore" width="60" />
					<el-table-column label="成效分" prop="effectScore" width="60" />
					<el-table-column label="状态" width="80">
						<template #default="scope">
							<el-tag :type="tagFmt(scope.row)">{{ tagStatus(scope.row) }}</el-tag>
						</template>
					</el-table-column>
					<el-table-column label="操作" width="130">
						<template #default="scope">
							<el-button
								v-if="scope.row.finishStatus == 100"
								size="small"
								type="primary"
								@click="toTask(scope.row, '1687345840037376001')"
								class="op_button_css"
								>绩效评估</el-button
							>
							<el-button
								v-if="scope.row.status == 1 && hasPerm('ALL_TASK_LIST')"
								size="small"
								type="primary"
								@click="del(scope.row.id)"
								class="op_button_css"
								>删除</el-button
							>
						</template>
					</el-table-column>
				</el-table>
			</a-collapse-panel>
		</a-collapse>

		<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="resetInfo">
			<div style="padding: 10px 0 0 30px">
				<div style="margin-bottom: 10px">
					<el-button type="primary" class="el-icon-circle-check" @click="save" v-if="actionType !== 'see'">
						保存</el-button
					>
					<el-button type="warning" @click="actionType = 'see'" v-if="actionType !== 'see' && actionType !== ''">
						取消</el-button
					>
					<el-button
						type="primary"
						class="el-icon-circle-check"
						@click="actionType = 'edit'"
						v-show="actionType == 'see'"
					>
						编辑</el-button
					>
					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
				</div>
			</div>
			<ComponentPage ref="ComponentPageRef"></ComponentPage>
		</el-drawer>
	</div>
	<startProcess ref="startProcessRef" />
	<ProcessDetail ref="processDetailRef" />
</template>

<script setup>
	import ComponentPage from '@/views/flw/customform/departReporting/task-create.vue'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessageBox, ElMessage } from 'element-plus'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'
	import deptTaskApi from '@/api/info/deptTaskApi'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	const activeKey = ref(['0'])
	const userInfo = ref(tool.data.get('USER_INFO'))
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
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
		orgId: '',
		isScored: '',
		year: moment().format('YYYY')
	})
	const actionType = ref()
	const tableList = ref([])
	const Upload = ref()

	async function getTableList() {
		const ret = await deptTaskApi.page({
			orgId: hasPerm('ALL_TASK_LIST') ? form.value.orgId : '',
			year: moment(form.value.year).format('YYYY'),
			isScored: form.value.isScored
		})
		if (ret.code == 200) {
			tableList.value = ret.data.map((v) => {
				v.totalScore = v.totalScore.toFixed(2)
				//计算全部权重总和
				const totalWeight = v.taskList.reduce((sum, item) => sum + item.rate, 0)
				v.taskList.forEach((j) => {
					j.startDate = j.startDate && moment(j.startDate).format('YYYY-MM-DD')
					j.endDate = j.endDate && moment(j.endDate).format('YYYY-MM-DD')
					//权重=当前权重/全部权重总和
					j.testRate = ((j.rate / totalWeight) * 100).toFixed(2) + '%'
					j.rate = (j.rate * 100).toFixed(1) + '%'
					j.totalScore = v.totalScore
					j.progressScore = j.progressScore.toFixed(2)
					j.effectScore = j.effectScore.toFixed(2)
				})
				return v
			})
		}
	}
	// -----------------------检索部分结束--------------------------
	// -----------------------流程部分开始--------------------------
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import processMyApi from '@/api/flw/processMyApi'
	import { processStatus } from '@/utils/constants'
	import messageApi from '@/api/dev/messageApi'
	import { Swall } from '@/utils/common'

	const myModelList = ref([])
	const startProcessRef = ref()
	const processDetailRef = ref()
	async function getModelList() {
		processMyApi.processMyModelList().then((data) => {
			myModelList.value = data
			// 加入展开的
		})
	}

	function toTask(row, id) {
		if (row.status == 100) {
			processDetailRef.value.onOpen({ id: row.bossProcessInstanceId })
		} else {
			if (row.taskRatingProcessInstanceId) {
				Swall('error', '该任务已发起评分，请勿重复发起！')
				return
			}
			const model = myModelList.value.filter((v) => v.id == id)
			if (model && model.length > 0) {
				startProcessRef.value.onOpen(model[0], 'NEW', row)
			} else {
				Swal({
					icon: 'warning',
					text: '请先检查流程',
					button: false,
					timer: 1000
				})
			}
		}
	}
	const ComponentPageRef = ref()
	watch(
		() => actionType.value,
		(newVal, oldVal) => {
			nextTick(() => {
				ComponentPageRef.value.isDisabled = newVal == 'edit'
			})
		}
	)
	// -----------------------流程部分结束--------------------------
	const toExcel = () => {
		let expList = tableList.value.reduce((result, orgItem) => {
			// 使用 concat 将各个orgItem的taskList合并
			return result.concat(orgItem.taskList)
		}, [])
		const tHeader = [
			'部门名称',
			'绩效总分(满分80)',
			'年度重点工作任务',
			'开始时间',
			'结束时间',
			'过程节点',
			'标志性成果',
			'权重',
			'实际完成情况描述',
			'完成进度(%)',
			'进度分',
			'成效分'
		]
		const filterVal = [
			'orgName',
			'totalScore',
			'taskName',
			'startDate',
			'endDate',
			'node',
			'markResult',
			'rate',
			'memo',
			'finishStatus',
			'progressScore',
			'effectScore'
		]
		const dictMap = {}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	async function updateField(val, fieldName, id, row) {
		if (fieldName == 'finishStatus') {
			const regex = /^(?:[1-9]\d?|100)$/
			if (!regex.test(val)) {
				ElMessage.warning('请输入1-100之间的整数')
				query()
				return
			}
		}
		if (fieldName == 'finishStatus' && val == 100) {
			try {
				await ElMessageBox.confirm(
					'请确认进度是否为100%完成，一旦确定，即确认此项工作已完成，将不能再修改完成情况！',
					'提示',
					{
						confirmButtonText: '确定',
						cancelButtonText: '取消',
						type: 'warning'
					}
				)
				messageApi.messageSend({
					subject: '部门年度考核任务提示',
					receiverIdList: ['1666651361895821314'],
					content: `${row.orgName}年度任务进度为100,请及时检查!`,
					processInstanceId: '',
					taskMap: {},
					category: 'SYS'
				})
			} catch (error) {
				query()
				return
			}
		}

		const ret = await deptTaskApi.update({
			id,
			colName: fieldName,
			colValue: val
		})
		if (ret.code == 200) {
			query()
			ElMessage.success('操作成功')
		}
	}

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
			orgId: hasPerm('ALL_TASK_LIST') ? '' : userInfo.value.firstOrgId,
			isScored: '',
			year: moment().format('YYYY')
		}
		query()
	}
	function query() {
		queryParms.page = 1
		getTableList()
	}
	const drawer = ref(false)
	function add() {
		actionType.value = ''
		drawer.value = true
		resetInfo()
	}
	async function save() {
		ComponentPageRef.value.getData().then(async (values) => {
			const ret = await deptTaskApi.add(values)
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
		})
	}
	function tagFmt(row) {
		if (row.status == processStatus.COMPLETED) {
			if (row.effectScore == 0) {
				return 'info'
			}
		} else if (row.status == processStatus.Scored) {
			return 'success'
		} else {
			return 'warning'
		}
	}
	function tagStatus(row) {
		if (row.status == processStatus.COMPLETED) {
			if (row.effectScore == 0) {
				return '进行中'
			}
		} else if (row.status == processStatus.Scored) {
			return '已评分'
		} else {
			return '审核中'
		}
	}
	function resetInfo() {
		nextTick(() => {
			ComponentPageRef.value.formData = {
				year: moment().format('YYYY')
			}
			ComponentPageRef.value.newTaskRef.taskList = []
		})
	}
	provide('getDeptTask', query)
	onMounted(async () => {
		query()
		await getModelList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
