<template>
	<div>
		<a-drawer v-model:visible="drawer" :with-header="false" :width="1100" @close="closeDrawer" :closable="false">
			<div style="padding: 0 0 0 45px">
				<div v-if="addStatus">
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
					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'">打印</el-button>
				</div>
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>工作部署</h2>
						<div>
							<div flex="main:justify">
								<div class="top-area">预定人: {{ detail.opt || userInfo.name }}</div>
								<div class="top-area">预定日期: {{ detail.optDate || '--' }}</div>
								<div class="top-area">SN:{{ detail.sn || '--' }}</div>
							</div>
						</div>
					</div>
					<div class="pra-line"></div>

					<el-form ref="vForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
						<h4>基本信息 Basic Information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">会议名称</div>
										</td>
										<td colspan="3"><el-input v-model="detail.theme" disabled></el-input></td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">开始时间</div>
										</td>
										<td class="text-left">
											<el-date-picker
												style="width: 100%"
												v-model="detail.beginTime"
												type="datetime"
												format="YYYY-MM-DD HH:mm"
												value-format="YYYY-MM-DD HH:mm:ss"
												disabled
											/>
										</td>
										<td class="table-cell">
											<div class="static-content-item">结束时间</div>
										</td>
										<td class="text-left">
											<el-date-picker
												style="width: 100%"
												v-model="detail.endTime"
												type="datetime"
												format="YYYY-MM-DD HH:mm"
												value-format="YYYY-MM-DD HH:mm:ss"
												disabled
											/>
										</td>
									</tr>
								</tbody>
							</table>
						</div>

						<h4>相关工作部署</h4>
						<JkDynamicTable v-model="workArrangeList" :idFlag="false">
							<el-table-column label="部署事项" prop="taskName" width="250">
								<template #default="scope">
									<el-input
										type="textarea"
										rows="3"
										placeholder=""
										v-model="scope.row.taskName"
										size="small"
									></el-input>
								</template>
							</el-table-column>
							<el-table-column label="责任部门" prop="leadOrg">
								<template #default="scope">
									<el-select v-model="scope.row.leadOrg" clearable filterable placeholder="请选择" size="small">
										<el-option v-for="item in alldeptDictionary" :key="item.id" :label="item.name" :value="item.id" />
									</el-select>
								</template>
							</el-table-column>

							<el-table-column label="责任人" prop="leadId">
								<template #default="scope">
									<el-select v-model="scope.row.leadId" clearable filterable placeholder="请选择" size="small">
										<el-option
											v-for="item in allUserList"
											:key="item.id"
											:label="`${item.name} - ${item.positionName}`"
											:value="item.id"
										/>
									</el-select>
								</template>
							</el-table-column>

							<el-table-column label="执行人" prop="belonger">
								<template #default="scope">
									<el-select v-model="scope.row.belonger" clearable filterable placeholder="请选择" size="small">
										<el-option
											v-for="item in allUserList"
											:key="item.id"
											:label="`${item.name} - ${item.positionName}`"
											:value="item.id"
										/>
									</el-select>
								</template>
							</el-table-column>

							<el-table-column label="开始时间" prop="taskStartTime" width="120">
								<template #default="scope">
									<el-date-picker
										class="time-picker"
										value-format="YYYY-MM-DD"
										v-model="scope.row.taskStartTime"
										type="date"
										size="small"
									/>
								</template>
							</el-table-column>

							<el-table-column label="结束时间" prop="taskEndTime" width="120">
								<template #default="scope">
									<el-date-picker
										class="time-picker"
										value-format="YYYY-MM-DD"
										v-model="scope.row.taskEndTime"
										type="date"
										size="small"
									/>
								</template>
							</el-table-column>

							<el-table-column label="状态" prop="taskStatus" width="100">
								<template #default="scope">
									<el-select v-model="scope.row.taskStatus" clearable placeholder="请选择" size="small">
										<el-option
											v-for="item in taskStatusOptions"
											:label="item.label"
											:value="item.value"
											:key="item.value"
										/>
									</el-select>
								</template> </el-table-column
							>>
						</JkDynamicTable>
					</el-form>
				</div>
			</div>
		</a-drawer>
	</div>
</template>

<script setup name="arrangement">
	import taskInfoApi from '@/api/task/taskInfoApi'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Delete, Bell } from '@element-plus/icons'
	import { taskStatusOptions } from '@/utils/constants'
	import _ from 'lodash'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	const userInfo = tool.data.get('USER_INFO')
	const allUserList = ref(tool.data.get('allUserList'))
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	const userDictionary = ref(tool.data.get('userDictionary'))

	// 查看
	const currentTime = moment().format('YYYY-MM-DD')

	const addStatus = ref(false)
	//  --------------------- 抽屉部分 --------------------------
	const detail = ref({})
	const drawer = ref(false)
	const actionType = ref()

	function closeDrawer() {
		drawer.value = false
	}

	// 详情
	async function getDetail(id) {}

	function resetInfo() {
		Object.keys(detail.value).forEach((key) => {
			detail.value[key] = null
		})
	}

	// 打开抽屉
	async function openDrawer(params) {
		await getTaskPage(params.id)
		detail.value = params
		actionType.value = 'see'

		drawer.value = true
	}

	// 相关工作部署
	const workArrangeList = ref([])

	// 工作部署列表
	async function getTaskPage(proId) {
		const ret = await taskInfoApi.page({ infoType: 0, proId: proId, proType: 'REZ_CONFERENCE' })
		if (ret.code == 200 && ret.data.records.length) {
			addStatus.value = false
			workArrangeList.value = ret.data.records
		} else {
			addStatus.value = true
			workArrangeList.value = [{ taskStartTime: moment().format('YYYY-MM-DD') }]
		}
	}

	const save = async () => {
		let params = {
			proId: detail.value.id,
			proType: 'REZ_CONFERENCE',
			thirdBizTaskInfoVoList: workArrangeList.value.map((item) => {
				item.taskStartTime = moment(item.taskStartTime).format('YYYY-MM-DD HH:mm:ss')
				item.taskEndTime = moment(item.taskEndTime).endOf('day').format('YYYY-MM-DD HH:mm:ss')
				item.proId = detail.value.id
				item.proType = 'REZ_CONFERENCE'
				item.taskRemark = detail.value.theme

				tool.checkRequired(['taskName', 'leadOrg', 'leadId', 'belonger', 'taskStartTime', 'taskEndTime'], item)
				return item
			})
		}

		const ret = await taskInfoApi.editThirdWork(params)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			drawer.value = false
		} else {
			Swall('error', ret.msg)
		}
	}

	onBeforeMount(async () => {
		nextTick(async () => {})
	})

	defineExpose({
		openDrawer
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.red-dot {
		color: red;
		padding-right: 2px;
	}

	sign-box .h4-title {
		display: flex !important;
		justify-content: space-between;
	}

	.text-left {
		text-align: left !important;
	}

	.cursor {
		cursor: pointer;
	}

	:deep(.form-addable .table-layout) {
		position: relative;
		margin-bottom: 5px;
	}

	.delIcon {
		margin: 1% 0 0 0.5%;
		position: absolute;
		cursor: pointer;
	}
	.delIcon:hover {
		color: var(--el-color-danger);
	}
</style>
