<template>
	<div class="task-container">
		<el-tabs v-model="activeName.tableActiveName" class="demo-tabs" @tab-change="tabChange">
			<el-tab-pane label="全部" name="all"></el-tab-pane>
			<el-tab-pane label="我创建的" name="notYet"></el-tab-pane>
			<el-tab-pane label="我执行的" name="myDoing"></el-tab-pane>
			<el-tab-pane label="我参与的" name="myPart"></el-tab-pane>
		</el-tabs>
		<el-form ref="form" label-width="80px" inline>
			<el-form-item>
				<el-date-picker
					v-model="dateRange"
					type="daterange"
					format="YYYY-MM-DD"
					value-format="YYYY-MM-DD"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
					@change="timeRange"
				/>
			</el-form-item>
			<el-form-item>
				<el-select v-model="taskSearchKey.taskStatus">
					<el-option label="未完成" value="0"></el-option>
					<el-option label="完成" value="1"></el-option>
					<el-option label="已完成" value="2"></el-option>
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-button
					type="primary"
					@click="
						() => {
							TaskTable.getTableList()
						}
					"
				>
					筛选
				</el-button>
				<el-button type="primary" @click="reset('SearchKey')"> 重置 </el-button>
			</el-form-item>
		</el-form>
		<div class="table">
			<el-table :data="taskableList" :scroll="{ x: 1200 }" bordered rowKey="id">
				<template v-for="(val, key) in obj">
					<el-table-column :label="val" :prop="key" show-overflow-tooltip>
						<template #default="scope">
							<template v-if="key == 'taskStatus'">
								<el-tag :type="scope.row[key] == 0 ? 'danger' : scope.row[key] == 1 ? 'warning' : 'info'">{{
									taskStatusMap[scope.row[key]]
								}}</el-tag>
							</template>
							<template v-if="key == 'taskPriority'">
								<el-tag
									:type="
										scope.row[key] == 0 || scope.row[key] == 1
											? 'success'
											: scope.row[key] == 2 || scope.row[key] == 3
												? 'warning'
												: 'danger'
									"
									>{{ taskPriorityMap[scope.row[key]] }}</el-tag
								>
							</template>
							<template v-if="key == 'belonger'">
								{{ getNameById('user', scope.row[key]) }}
							</template>
						</template>
					</el-table-column>
				</template>

				<el-table-column label="操作" width="100" fixed="right">
					<template #default="scope">
						<el-button type="primary" @click="see(scope.row)">查看</el-button>
					</template>
				</el-table-column>
			</el-table>
			<el-pagination
				v-model:current-page="taskSearchKey.current"
				v-model:page-size="taskSearchKey.size"
				:page-sizes="[10, 20, 50, 100]"
				background
				layout="total, sizes, prev, pager, next, jumper"
				:total="taskSearchKey.total"
				@size-change="(e) => TaskTable.sizeChange(e)"
				@current-change="(e) => TaskTable.currentPageChange(e)"
			/>
		</div>
		<div class="drawer">
			<DetailDrawer
				ref="detailDrawerRef"
				:activeName="activeName"
				:detail="detail"
				:allUserList="allUserList"
				:taskStatusOptions="taskStatusOptions"
				:taskPriorityMap="taskPriorityMap"
				:taskPriorityOptions="taskPriorityOptions"
			></DetailDrawer>
		</div>
	</div>
</template>

<script setup>
	import moment from 'moment'
	import { taskInfoHttp } from '@/api/task/task'
	import tool from '@/utils/tool'
	import { tableClass } from '@/utils/constructorObj'
	import DetailDrawer from './componment/detailDrawer.vue'
	const detailDrawerRef = ref(null)
	// const activeName = ref('all')
	const activeName = reactive({
		tableActiveName: 'all',
		detailTabName: '全部'
	})
	const taskStatusTextMap = {
		all: 0,
		notYet: '1',
		myDoing: '2',
		myPart: '3'
	}
	const taskStatusMap = {
		0: '未完成',
		1: '完成中',
		2: '已完成'
	}
	const taskStatusOptions = [
		{
			name: '未完成',
			value: '0'
		},
		{
			name: '完成中',
			value: '1'
		},
		{
			name: '已完成',
			value: '2'
		}
	]
	const taskPriorityOptions = [
		{
			name: '最低',
			value: '0'
		},
		{
			name: '较低',
			value: '1'
		},
		{
			name: '普通',
			value: '2'
		},
		{
			name: '较高',
			value: '3'
		},
		{
			name: '最高',
			value: '4'
		}
	]
	const taskPriorityMap = {
		0: '最低',
		1: '较低',
		2: '普通',
		3: '较高',
		4: '最高'
	}
	const obj = {
		id: 'ID',
		taskName: '任务名称',
		taskPriority: '任务优先级',
		taskStatus: '任务状态',
		belonger: '	任务执行者',
		taskEndTime: '任务结束时间',
		taskStartTime: '任务开始时间',
		taskRemark: '任务备注'
	}
	const allUserList = ref(JSON.parse(localStorage.getItem('allUserList')))
	const taskableList = ref([])
	const detail = ref({})
	const taskSearchKey = reactive({
		infoType: 0,
		taskStartTime: '',
		taskEndTime: '',
		parentId: null,
		taskStatus: '',
		taskName: null,
		searchKey: '',
		current: 1,
		size: 10,
		total: 11
	})

	const dateRange = ref()
	const getDataProcessing = (v) => {
		return v
	}
	const TaskTable = new tableClass(taskableList, taskSearchKey, detail, taskInfoHttp, getDataProcessing)
	const getTableListData = () => {
		TaskTable.getTableList()
	}
	const getDataMonthRange = () => {
		const today = new Date()
		// 获取当前月份的第一天
		taskSearchKey.taskStartTime = moment(new Date(today.getFullYear(), today.getMonth(), 1)).format('YYYY-MM-DD')
		// 获取当前月份的最后一天
		taskSearchKey.taskEndTime = moment(new Date(today.getFullYear(), today.getMonth() + 1, 0)).format('YYYY-MM-DD')
	}
	const tabChange = (e) => {
		taskSearchKey.infoType = taskStatusTextMap[e]
		TaskTable.getTableList()
	}
	const timeRange = (e) => {
		taskSearchKey.taskStartTime = e[0]
		taskSearchKey.taskEndTime = e[1]
	}
	const getNameById = (type, id) => {
		switch (type) {
			case 'taskStatus':
				break
			case 'taskPriority':
				break
			case 'user':
				let user = allUserList.value.find((v) => v.id == id)
				return user.name
				break
			case 'belonger':
				break
		}
	}
	const see = (row) => {
		// drawerVisable.value = true
		detailDrawerRef.value.openDrawer(true)
		TaskTable.getDetail(row.id)
	}

	const reset = (type) => {
		switch (type) {
			case 'SearchKey':
				Object.keys(taskSearchKey).forEach((item) => {
					if (!['infoType', 'current', 'size', 'total'].includes(item)) {
						taskSearchKey[item] = ''
					}
				})
				getDataMonthRange()
				break
			case 'searchkey':
				break
			case 'searchkey':
				break
		}
	}

	onMounted(() => {
		getDataMonthRange()
		getTableListData()
	})
</script>

<style lang="scss" scoped>
	.task-container {
		width: 100%;
		padding: 0 20px;
		margin-bottom: 50px;
		.table {
			width: 100%;
		}
	}
</style>
