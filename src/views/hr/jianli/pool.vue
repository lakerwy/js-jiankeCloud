<template>
	<div class="jianliContainer app-container style-fmt">
		<!-- 筛选 -->
		<el-form inline size="default" class="searchForm">
			<el-form-item class="date">
				<el-date-picker v-model="form.year" type="year" value-format="YYYY" placeholder="年份" />
				<el-radio-group v-show="form.year" v-model="form.type" style="margin-left: 12px">
					<el-radio-button label="春招">春招</el-radio-button>
					<el-radio-button label="秋招">秋招</el-radio-button>
				</el-radio-group>
			</el-form-item>

			<el-form-item>
				<el-select v-model="form.postType" clearable placeholder="岗位类别">
					<el-option v-for="item in jobCateOptions" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-select v-model="form.infoResource" clearable placeholder="信息来源">
					<el-option v-for="item in sourceOptions" :key="item.value" :label="item.label" :value="item.value" />
				</el-select>
			</el-form-item>

			<el-form-item class="keyword">
				<el-input v-model="form.searchKey" clearable placeholder="关键词" />
			</el-form-item>

			<el-form-item>
				<el-date-picker
					v-model="form.timeRange"
					type="daterange"
					range-separator="-"
					start-placeholder="开始时间"
					end-placeholder="结束时间"
				>
				</el-date-picker>
			</el-form-item>

			<el-form-item>
				<el-button-group>
					<el-button ref="searchBtn" type="primary" style="margin-right: 10px" @click="doSearch">查询 </el-button>
					<el-button @click="reset" style="margin-right: 12px">重置</el-button>
					<el-button @click="clickResume('add')" type="primary" style="margin-right: 12px">新增简历</el-button>
					<el-button
						v-show="form.resumeStatus != '-1'"
						type="primary"
						style="margin-right: 12px"
						@click="toTask('校招部门审核')"
					>
						部门推送</el-button
					>

					<el-button v-show="form.resumeStatus != '1'" @click="doResumes('1')" type="success" style="margin-right: 12px"
						>移入合格</el-button
					>
					<el-button
						v-show="form.resumeStatus == '0'"
						@click="doResumes('-1')"
						type="warning"
						style="margin-right: 12px"
						>不合格</el-button
					>
					<resumeExcel :mapInfo="resumeObj" @toNext="toNext" @toSucess="query" ref="importRef">导入 Excel</resumeExcel>
				</el-button-group>
			</el-form-item>
		</el-form>

		<!--tabs  resumeStatus-->
		<el-tabs v-model="activeName" @tab-click="tabClick" style="margin-top: 22px">
			<el-tab-pane label="未审核简历" name="0"></el-tab-pane>
			<el-tab-pane label="合格简历" name="1"></el-tab-pane>
			<el-tab-pane label="不合格简历" name="-1"></el-tab-pane>
		</el-tabs>

		<!-- 列表 -->
		<el-table
			ref="tableRef"
			class="jianliTable"
			style="width: 100%"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			border
			highlight-current-row
			:data="tableList"
			@selection-change="handleSelectionChange"
			row-key="id"
		>
			<el-table-column type="selection" prop="id" width="60" />
			<el-table-column label="序号" type="index" align="center" width="60" />
			<el-table-column label="姓名" prop="name" />
			<el-table-column label="电话" prop="phone" />
			<el-table-column label="岗位类别" prop="postType" />

			<el-table-column label="学校" prop="school" />

			<el-table-column label="简历" width="160">
				<template #default="scope">
					<XnNewUpload
						v-if="scope.row.resumeAttach"
						v-model="scope.row.resumeAttach"
						disabled
						:isEdit="false"
					></XnNewUpload>
				</template>
			</el-table-column>

			<el-table-column label="其他附件" width="160">
				<template #default="scope">
					<XnNewUpload
						v-if="scope.row.otherAttach"
						v-model="scope.row.otherAttach"
						disabled
						:isEdit="false"
					></XnNewUpload>
				</template>
			</el-table-column>

			<el-table-column label="部门状态" prop="status" width="120">
				<template #default="scope">
					<el-tag
						v-show="scope.row.deptInstanceId && !scope.row.deptPass"
						:type="processStatusColor[scope.row.deptStatus] || 'warning'"
						>{{ processStatusFmt[scope.row.deptStatus] }}</el-tag
					>

					<el-tag
						v-show="scope.row.deptInstanceId && scope.row.deptPass"
						:type="scope.row.deptPass == '是' ? 'success' : 'danger'"
						>{{ scope.row.deptPass == '是' ? '已办结' : '已拒绝' }}</el-tag
					>
					<el-tag v-show="!scope.row.deptInstanceId" type="info">未推荐部门</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="入职状态" width="120">
				<template #default="scope">
					<el-tag
						v-if="scope.row.interviewInstanceId"
						:type="processStatusColor[scope.row.interviewStatus] || 'warning'"
						>{{ processStatusFmt[scope.row.interviewStatus] || '' }}</el-tag
					>
					<el-tag v-else type="info">未办理入职</el-tag>
				</template>
			</el-table-column>

			<el-table-column :label="`${timeText}`" prop="createTime" sortable width="160">
				<template #default="scope">
					{{ form.resumeStatus == '0' ? scope.row.createTime : scope.row.auditTime }}
				</template>
			</el-table-column>
			<el-table-column label="备注" prop="memo" show-overflow-tooltip />
			<el-table-column label="操作" width="220">
				<template #default="scope">
					<el-button size="small" type="primary" class="pointer" @click="clickResume('edit', scope.row)"
						>查看</el-button
					>

					<el-button
						v-show="form.resumeStatus == '-1'"
						size="small"
						type="success"
						class="pointer"
						@click="doStatus(1, scope.row.id)"
						style="margin-left: 12px"
						>移入合格</el-button
					>

					<el-dropdown
						v-show="form.resumeStatus == '0' && !scope.row.deptInstanceId && !scope.row.interviewInstanceId"
						style="margin-top: 1px"
					>
						<el-button type="success" size="small" class="el-dropdown-link">
							审核
							<el-icon class="el-icon--right">
								<arrow-down />
							</el-icon>
						</el-button>
						<template #dropdown>
							<el-dropdown-menu>
								<el-dropdown-item>
									<div size="small" type="info" @click="doStatus(1, scope.row.id)" class="op_button_css">合格</div>
								</el-dropdown-item>

								<el-dropdown-item>
									<div size="small" type="info" @click="doStatus('-1', scope.row.id)" class="op_button_css">不合格</div>
								</el-dropdown-item>
							</el-dropdown-menu>
						</template>
					</el-dropdown>

					<el-button
						v-show="form.resumeStatus == '1' && !scope.row.deptInstanceId"
						size="small"
						type="warning"
						class="pointer"
						@click="doStatus('-1', scope.row.id)"
						style="margin-left: 12px"
						>移入不合格</el-button
					>

					<el-button
						v-show="
							scope.row.deptPass == '是' &&
							scope.row.deptStatus == '1' &&
							!['0', '1'].includes(scope.row.interviewStatus)
						"
						size="small"
						type="success"
						class="pointer"
						@click="toTask('校招人员面试入职', scope.row)"
						>入职流程</el-button
					>

					<el-dropdown v-if="scope.row.deptInstanceId || scope.row.interviewInstanceId">
						<el-button type="info" size="small" class="el-dropdown-link">
							流程图
							<el-icon class="el-icon--right">
								<arrow-down />
							</el-icon>
						</el-button>
						<template #dropdown>
							<el-dropdown-menu>
								<el-dropdown-item v-if="scope.row.deptInstanceId">
									<div size="small" type="info" @click="toFlow(scope.row.deptInstanceId, 'see')" class="op_button_css">
										部门流程图
									</div>
								</el-dropdown-item>

								<el-dropdown-item v-if="scope.row.interviewInstanceId">
									<div
										size="small"
										type="info"
										@click="toFlow(scope.row.interviewInstanceId, 'see')"
										class="op_button_css"
									>
										入职流程图
									</div>
								</el-dropdown-item>
							</el-dropdown-menu>
						</template>
					</el-dropdown>

					<el-button
						v-if="!scope.row.deptInstanceId && !scope.row.interviewInstanceId"
						size="small"
						type="danger"
						class="pointer"
						@click="del(scope.row.id)"
						>删除</el-button
					>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页 -->
		<el-pagination
			background
			layout="total, prev, pager, next, sizes"
			:current-page="queryParams.page"
			:page-size="queryParams.size"
			:total="queryParams.total"
			@current-change="handleCurrentChange"
			@size-change="handleSizeChange"
		/>

		<el-drawer
			v-model="drawer"
			:with-header="false"
			:size="1100"
			destroy-on-close
			@closed="resetInfo"
			style="overflow-y: auto"
		>
			<resumeAdd v-if="resumeType == 'add'" ref="resumeAddRef" @query="query"></resumeAdd>
			<resumeEdit v-if="resumeType != 'add'" ref="resumeEditRef" :formData="formData" @query="query"></resumeEdit>
		</el-drawer>

		<startProcess ref="startProcessRef" @startSuccess="query()" />
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import { useRoute } from 'vue-router'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { ArrowDown } from '@element-plus/icons-vue'
	import resumeApi from '@/api/hr/school/resumeApi'
	import resumeAdd from '../components/resumeAdd.vue'
	import resumeEdit from '../components/resumeEdit.vue'
	import resumeExcel from '../components/resumeExcel.vue'
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import processMyApi from '@/api/flw/processMyApi'
	import { jobCateOptions, sourceOptions, resumeObj } from './constants'
	import { processStatusColor, processStatus, processStatusFmt } from '@/utils/constants'
	import { resumeStatusEnum, resumeStatusText, recordFmt, resumeResultEnum } from '@/utils/hrConstants'
	import { timeFmt } from '@/utils'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import moment from 'moment'

	const route = useRoute()

	const activeName = ref('0')
	const timeText = ref('投递/新增时间')

	const selectedId = ref('')
	const selectedLen = ref(0)
	const selectedRows = ref([])
	const tableList = ref([])

	// 年份
	const year = ref(moment().format('YYYY'))
	const form = ref({
		resumeStatus: '0',
		timeRange: [],
		year: year.value,
		type: '春招',
		postType: '',
		education: '',
		infoResource: '',
		searchKey: ''
	})

	if (moment().month() > 5) {
		form.value.type = '秋招'
	}

	const queryParams = reactive({
		page: 1,
		size: 10,
		total: 0
	})

	function tabClick(tab, event) {
		form.value.resumeStatus = tab.props.name
		timeText.value = tab.props.name == '0' ? '投递/新增时间' : tab.props.name == '1' ? '审批合格时间' : '审批不合格时间'
		query()
	}

	// 列表
	async function query() {
		drawer.value = false

		// 获取列表
		const data = {
			type: form.value.type || undefined,
			year: form.value.year || undefined,
			postType: form.value.postType || undefined,
			education: form.value.education || undefined,
			infoResource: form.value.infoResource || undefined,
			searchKey: form.value.searchKey || undefined,
			current: queryParams.page,
			size: queryParams.size,
			resumeStatus: form.value.resumeStatus,
			startDate: timeFmt(form.value.timeRange && form.value.timeRange[0]),
			endDate: timeFmt(form.value.timeRange && form.value.timeRange[1]),
			sortField: form.value.resumeStatus == 0 ? 'createTime' : 'auditTime',
			sortOrder: 'DESCEND'
		}

		const res = await resumeApi.page(data)
		if (res.code == 200) {
			tableList.value = res.data.records?.map((item) => {
				item.deptName = item.deptList?.[0]?.dept
				item.deptPass = item.deptList?.[0]?.isPass
				item.deptStatus = item.deptList?.[0]?.status
				item.deptInstanceId = item.deptList?.[0]?.processInstanceId

				item.interviewStatus = item.interviewList?.[0]?.status
				item.interviewInstanceId = item.interviewList?.[0]?.processInstanceId

				item.updateTime = item.updateTime || item.createTime
				return item
			})
			queryParams.total = res.data.total
		} else {
			Swall('error', res.msg)
		}
	}
	// 简历状态 0 未审核 1 合格 -1 不合格
	async function doStatus(val, id) {
		ElMessageBox.confirm('确定操作吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await resumeApi.status({
					ids: id.split(','),
					auditTime: moment().format('YYYY-MM-DD HH:mm:ss'),
					resumeStatus: val
				})
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				} else {
					Swall('error', ret.msg)
				}
			})
			.catch(() => {})
	}

	// 批量操作合格，不合格
	function doResumes(val) {
		let ids = selectedRows.value?.map((v) => v.id).join(',')

		// 检查字符串末尾是否有逗号
		if (ids.endsWith(',')) {
			// 如果有逗号，去掉最后一个字符
			ids = ids.slice(0, -1)
		}

		if (ids) {
			doStatus(val, ids)
		}
	}
	const importRef = ref()
	async function toNext(importList, fieldList) {
		let data = importList?.map((item) => {
			item.resumeStatus = form.value.resumeStatus
			item.auditTime = moment().format('YYYY-MM-DD HH:mm:ss')

			return item
		})

		const ret = await resumeApi.batchImport(data)
		fieldList && fieldList.length > 0

		if (ret.code == 200) {
			Swall('success', '导入成功')
			query()
			importRef.value.current++
		}
	}
	function handleCurrentChange(val) {
		queryParams.page = val

		query()
	}
	function handleSizeChange(val) {
		queryParams.size = val
		query()
	}
	function doSearch() {
		query()
	}
	function reset() {
		Object.keys(form.value).forEach((item) => {
			if (item != 'resumeStatus') {
				form.value[item] = ''
			}
		})
		form.value.year = moment().format('YYYY')
		query()
	}

	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await resumeApi.delete([{ id }])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch(() => {})
	}

	function handleSelectionChange(params) {
		selectedLen.value = params.length
		selectedRows.value = params
		if (params.length === 1) {
			selectedId.value = params[0].id
		}
		if (params.length > 1) {
			selectedId.value = []
			params.map((item) => {
				selectedId.value.push(item.id)
			})
		}
	}

	const drawer = ref(false)

	const resumeType = ref()
	const resumeAddRef = ref()
	const resumeEditRef = ref()
	const formData = ref({})
	function clickResume(type, row) {
		resumeType.value = type
		formData.value = type == 'edit' ? row : {}
		drawer.value = true
	}
	function resetInfo() {}

	// -----------------------流程部分开始--------------------------

	const myModelList = ref([])
	const startProcessRef = ref()
	async function getModelList() {
		processMyApi.processMyModelList().then((data) => {
			myModelList.value = data
		})
	}

	function toTask(modelName, row) {
		const model = myModelList.value.filter((v) => v.name == modelName)
		if (modelName == '校招部门审核' && !selectedLen.value) {
			Swall('warning', '请先选择要推荐的简历')
			return
		}
		if (model && model.length > 0) {
			let rowData
			if (modelName == '校招部门审核') {
				rowData = selectedRows.value?.map((item) => {
					return {
						resumeId: item.id,
						name: item.name,
						education: item.education,
						school: item.school,
						postType: item.postType,
						resumeAttach: item.resumeAttach,
						isPass: '',
						memo: ''
					}
				})
			} else {
				rowData = row
			}

			startProcessRef.value.onOpen(model[0], 'NEW', rowData)
		} else {
			Swall('warning', '请先检查流程')
		}
	}

	const processDetailRef = ref()
	async function toFlow(processInstanceId, type) {
		processDetailRef.value.onOpen({ id: processInstanceId })
	}

	// -----------------------流程部分结束--------------------------

	onMounted(async () => {
		await getModelList()

		await query()
	})
</script>

<style lang="scss" scope>
	.jianliTable .upload-Area {
		margin-left: -10px;
	}
	.el-dropdown-link {
		margin-top: 1px;
		margin-left: 10px;
		cursor: pointer;

		display: flex;
		align-items: center;
	}
</style>
