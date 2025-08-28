<template>
	<div class="app-container style-fmt fomt">
		<el-form :model="form" inline size="default">
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<el-table :data="tableList" border @row-dblclick="(row) => toEdit(row, 'see')">
			<el-table-column label="会议名称" prop="theme"> </el-table-column>
			<el-table-column label="申请人" prop="rezUserName"></el-table-column>
			<el-table-column label="参与人" prop="joinUserName" show-overflow-tooltip></el-table-column>
			<el-table-column label="时间">
				<template #default="scope">
					<div>
						<el-tag type="success">{{ moment(scope.row.beginTime).format('YYYY-MM-DD HH:mm') }}</el-tag>
					</div>
					<div style="margin-top: 6px">
						<el-tag type="info">{{ moment(scope.row.endTime).format('YYYY-MM-DD HH:mm') }}</el-tag>
					</div>
				</template>
			</el-table-column>

			<el-table-column label="会议记录">
				<template #default="scope">
					<el-tag type="info" v-if="scope.row.confirmStatus == '-1'">不需审核</el-tag>
					<el-tag type="warning" v-if="!scope.row.confirmStatus">待审核</el-tag>
					<el-tag type="success" v-if="scope.row.confirmStatus == '1'">已审核</el-tag>
				</template>
			</el-table-column>

			<el-table-column label="会议纪要">
				<template #default="scope">
					<el-tag type="info" v-if="scope.row.summaryStatus == '-1'">不需审核</el-tag>
					<el-tag type="warning" v-if="!scope.row.summaryStatus">待审核</el-tag>
					<el-tag type="success" v-if="scope.row.summaryStatus == '1'">已审核</el-tag>
				</template>
			</el-table-column>

			<el-table-column label="会签">
				<template #default="scope">
					<el-tag type="info" v-if="scope.row.signStatus == '-1'">不需会签</el-tag>
					<el-tag type="warning" v-if="!scope.row.signStatus">待会签</el-tag>
					<el-tag type="success" v-if="scope.row.signStatus == '1'">已通过</el-tag>
					<el-tag type="danger" v-if="scope.row.signStatus == '2'">已拒绝</el-tag>
				</template>
			</el-table-column>

			<el-table-column label="会议地点" prop="roomName"> </el-table-column>

			<el-table-column fixed="right" label="操作" width="220">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
						>详情</el-button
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

		<!-- 会议记录 -->
		<el-drawer v-model="drawer" :with-header="false" :size="1100">
			<div style="padding: 20px 0 45px 45px">
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>会议记录</h2>
					</div>
					<div class="pra-line"></div>
					<h4>基本信息 Basic Information</h4>

					<el-form ref="vForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">会议名称</div>
										</td>
										<td colspan="5">
											<el-input clearable v-model="detail.theme"></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">开始时间</div>
										</td>
										<td>
											<el-date-picker
												v-model="rezRecordVo.beginTime"
												type="datetime"
												format="YYYY-MM-DD HH:mm"
												value-format="YYYY-MM-DD HH:mm:ss"
												placeholder="请选择"
											/>
										</td>
										<td class="table-cell">
											<div class="static-content-item">结束时间</div>
										</td>
										<td>
											<el-date-picker
												v-model="rezRecordVo.endTime"
												type="datetime"
												format="YYYY-MM-DD HH:mm"
												value-format="YYYY-MM-DD HH:mm:ss"
												placeholder="请选择"
											/>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">组织部门</div>
										</td>
										<td colspan="5">
											<el-input clearable v-model="rezRecordVo.depts"></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">参与人</div>
										</td>
										<td colspan="5">
											<el-input clearable v-model="detail.joinUserName"> </el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">缺席人员</div>
										</td>
										<td colspan="5">
											<el-input clearable v-model="rezRecordVo.absentReason"></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">主持人</div>
										</td>
										<td>
											<el-select
												placeholder="请选择主持人"
												v-model="rezRecordVo.presideUser"
												clearable
												filterable
												value-key="id"
												style="width: 100%"
											>
												<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item.id">
												</el-option>
											</el-select>
										</td>
										<td>
											<div class="static-content-item">记录人</div>
										</td>
										<td>
											<el-select
												placeholder="请选择记录人"
												v-model="rezRecordVo.recordUser"
												clearable
												filterable
												value-key="id"
												style="width: 100%"
											>
												<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item.id">
												</el-option>
											</el-select>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</el-form>

					<!-- 记录 -->
					<h4 v-if="conferenceRecord.record">会议审核 Meeting Record</h4>
					<el-form v-if="conferenceRecord.record" label-position="top" label-width="80px" size="large">
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">会议记录</div>
										</td>
										<td colspan="5">
											<el-input
												v-model="conferenceRecord.record"
												disabled
												type="textarea"
												:autosize="{ minRows: 6 }"
											></el-input>
										</td>
									</tr>
									<tr v-if="detail.confirmStatus != '-1'">
										<td class="table-cell">
											<div class="static-content-item">会议纪录审核</div>
										</td>
										<td colspan="5" style="text-align: left; padding: 4px">
											<el-button
												v-if="!detail.confirmStatus"
												type="success"
												@click="meetingConfirm(detail.idConfirm, 1, 1)"
												>通过</el-button
											>
											<el-button v-if="detail.confirmStatus == 1" type="success" disabled>已审核</el-button>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</el-form>

					<!-- 纪要 -->
					<h4 v-if="conferenceRecord.confSummary">会议纪要 Meeting Summary</h4>
					<el-form v-if="conferenceRecord.confSummary" label-position="top" label-width="80px" size="large">
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">会议纪要</div>
										</td>
										<td colspan="5">
											<el-input
												v-model="conferenceRecord.confSummary"
												disabled
												type="textarea"
												:autosize="{ minRows: 6 }"
											></el-input>
										</td>
									</tr>
									<tr v-if="detail.summaryStatus != '-1'">
										<td class="table-cell">
											<div class="static-content-item">会议纪要审核</div>
										</td>
										<td colspan="5" style="text-align: left; padding: 4px">
											<el-button
												v-if="!detail.summaryStatus"
												type="success"
												@click="meetingConfirm(detail.idSummary, 1, 2)"
												>通过</el-button
											>
											<el-button v-if="detail.summaryStatus == 1" type="success" disabled>已审核</el-button>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</el-form>

					<h4 v-if="conferenceWorkArrange" style="display: flex">
						相关工作部署和反馈 Work Arrangement and Feedback

						<div style="margin-left: 22px">
							<el-button
								type="primary"
								class="el-icon-circle-check"
								@click="arrangeEdit"
								v-if="actionArrange !== 'see'"
							>
								保存</el-button
							>
							<el-button
								type="warning"
								@click="actionArrange = 'see'"
								v-if="actionArrange !== 'see' && actionArrange !== ''"
							>
								取消</el-button
							>
							<el-button
								type="primary"
								class="el-icon-circle-check"
								@click="actionArrange = 'edit'"
								v-show="actionArrange == 'see'"
							>
								编辑</el-button
							>
						</div>
					</h4>
					<el-form
						v-if="conferenceWorkArrange"
						:disabled="actionArrange == 'see'"
						label-position="top"
						label-width="80px"
						size="large"
					>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">部署事项</div>
										</td>
										<td colspan="5">
											<el-input clearable v-model="conferenceWorkArrange.workArrange" disabled></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">安排完成时间</div>
										</td>
										<td colspan="5">
											<el-input clearable v-model="conferenceWorkArrange.finishTimeText" disabled></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">工作进展</div>
										</td>
										<td colspan="5">
											<el-input clearable v-model="conferenceWorkArrange.workEvolve"></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">是否完成</div>
										</td>
										<td>
											<el-select
												placeholder="请选择"
												v-model="conferenceWorkArrange.isWorkEnd"
												clearable
												value-key="id"
												style="width: 100%"
											>
												<el-option label="未完成" :value="0"> </el-option>
												<el-option label="已完成" :value="1"> </el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">汇报方式</div>
										</td>
										<td>
											<el-select
												placeholder="请选择"
												v-model="conferenceWorkArrange.feedbackType"
												clearable
												value-key="id"
												style="width: 100%"
											>
												<el-option label="未汇报" value="0"> </el-option>
												<el-option label="口头汇报" value="1"> </el-option>
												<el-option label="钉钉汇报" value="2"> </el-option>
												<el-option label="书面汇报" value="3"> </el-option>
											</el-select>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</el-form>

					<h4 v-if="detail.signStatus != '-1'">会议审核</h4>
					<el-form v-if="detail.signStatus != '-1'" label-position="top" label-width="80px" size="large">
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">审核</div>
										</td>
										<td colspan="5" style="text-align: left; padding: 4px">
											<el-button v-if="!detail.signStatus" type="success" @click="meetingConfirm(detail.idSign, 1, 3)"
												>通过</el-button
											>
											<el-button v-if="!detail.signStatus" type="danger" @click="meetingConfirm(detail.idSign, 2, 3)"
												>拒绝</el-button
											>
											<el-button v-if="detail.signStatus == 1" type="success" disabled>已通过</el-button>
											<el-button v-if="detail.signStatus == 2" type="danger" disabled>已拒绝</el-button>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</el-form>
				</div>
			</div>
		</el-drawer>
	</div>
</template>

<script setup name="meetingMy">
	import router from '@/router'
	import conferenceApi from '@/api/xingz/conferenceApi'
	import conferenceRecordApi from '@/api/xingz/conferenceRecordApi'
	import confirmUserApi from '@/api/xingz/confirmUserApi'
	import workArrangeApi from '@/api/xingz/workArrangeApi'
	import rezApi from '@/api/xingz/rezApi'
	import _ from 'lodash'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	const userInfo = tool.data.get('USER_INFO')
	const allUserList = ref(tool.data.get('allUserList'))
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	const userDictionary = ref(tool.data.get('userDictionary'))
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		status: 1,
		keyWord: '',
		timeRange: ''
	})

	const rooms = ref({})
	const roomsOptions = ref([])
	const drawer = ref(false)
	const actionType = ref('see')
	const detail = ref({
		id: null,
		onLineName: '',
		onLineCode: ''
	})
	// 会议详情
	const rezRecordVo = ref({
		theme: '',
		record: '',
		beginTime: '',
		endTime: '',
		depts: '',
		joinUserName: '',
		absentReason: '',
		presideUser: '',
		recordUser: '',
		recordConfirmIds: '',
		confirmUserIds: '',
		agendaItems: []
	})
	// 会议记录
	const conferenceRecord = ref({
		record: ''
	})
	// 工作部署
	const conferenceWorkArrange = ref(null)
	const agendaItems = ref([])
	async function toEdit(row, type) {
		actionType.value = type
		drawer.value = true
		await getJiluDetail(row.conferenceRez)

		rezRecordVo.value = row.conferenceRez
		detail.value = { ...row }
		agendaItems.value = row.conferenceRez.agendaItems || []
	}

	async function getJiluDetail(row) {
		let params = {
			id: row.recordId,
			conferenceRecId: row.id
		}

		const ret = await conferenceRecordApi.detail(params)

		// 会议记录
		if (ret.code == 200) {
			conferenceRecord.value = { ...ret.data.conferenceRecord }
			// 工作部署列表
			ret.data.conferenceWorkArrangeList.map((v) => {
				if (v.dutyUserId == userInfo.id) {
					conferenceWorkArrange.value = v
					conferenceWorkArrange.value.finishTimeText = moment(v.finishTime).format('YYYY-MM-DD')
				}
			})

			// arrangementList.value = ret.data.conferenceWorkArrangeList
			// 记录确认人
			if (ret.data.conferenceRecord && ret.data.conferenceRecord.recordConfirmIds) {
				// jiluUserIds.value = ret.data.conferenceRecord.recordConfirmIds.split(',')
			}
			// 纪要确认人
			if (ret.data.conferenceRecord && ret.data.conferenceRecord.confirmUserIds) {
				// jiyaoUserIds.value = ret.data.conferenceRecord.confirmUserIds.split(',')
			}
		} else {
			Swall('error', ret.msg)
		}
	}

	// 工作反馈
	const actionArrange = ref('see')
	async function arrangeEdit() {
		let params = {
			id: conferenceWorkArrange.value.id,
			workEvolve: conferenceWorkArrange.value.workEvolve,
			isWorkEnd: conferenceWorkArrange.value.isWorkEnd,
			feedbackType: conferenceWorkArrange.value.feedbackType
		}

		const ret = await workArrangeApi.edit(params)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			actionArrange.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}

	// 会议审核 通知类别：1 记录通知，2 纪要通知，3 会签通知
	async function meetingConfirm(id, status, noticeType) {
		let params = {
			id: id,
			status: status,
			noticeType: noticeType
			// recordId: rezRecordVo.value.id,
			// confirmUserId: userInfo.id,
		}

		const ret = await confirmUserApi.edit(params)

		if (ret.code == 200) {
			Swall('success', '操作成功')
			await getTableList()
			drawer.value = false
		} else {
			Swall('error', ret.msg)
		}
	}

	// 获取会议室列表
	async function getRooms() {
		const ret = await conferenceApi.page()

		if (ret.code == 200) {
			roomsOptions.value = ret.data.records.map((v) => {
				rooms.value[v.id] = v.name

				return v
			})
		}
	}

	// 列表
	const tableList = ref([])
	const getTableList = async () => {
		let params = {
			rezUser: userInfo.id,
			searchKey: form.value.keyWord || undefined,
			status: form.value.status || undefined,
			size: queryParms.size,
			current: queryParms.page
		}

		const ret = await rezApi.userRezPage(params)
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				// 会议详情 conferenceRez
				let conferenceRez = v.conferenceRez
				v.recordId = conferenceRez.recordId
				v.theme = conferenceRez.theme
				v.roomName = conferenceRez.conferenceConfigId ? rooms.value[conferenceRez.conferenceConfigId] : ''
				v.rezUserName = conferenceRez.rezUser ? userDictionary.value[conferenceRez.rezUser].name : ''

				// 参与人
				v.joinUserName = ''
				if (conferenceRez.joinUser) {
					let joinUserArr = conferenceRez.joinUser.split(',')
					let joinUserNameArr = joinUserArr.map((u) => {
						return userDictionary.value[u] ? userDictionary.value[u].name : ''
					})
					v.joinUserName = joinUserNameArr.join(',')
				}

				// 议程
				if (conferenceRez.rezAgendas) {
					conferenceRez.agendaItems = conferenceRez.rezAgendas.map((val) => {
						return { content: val }
					})
				}

				// 记录审核人 confirmUserId
				v.confirmIds = _.map(v.recordList, 'confirmUserId')
				v.confirmDict = _.keyBy(v.recordList, 'confirmUserId')
				v.confirmStatus = v.confirmIds.includes(userInfo.id) ? v.confirmDict[userInfo.id].status : '-1'
				v.idConfirm = v.confirmIds.includes(userInfo.id) ? v.confirmDict[userInfo.id].id : ''

				// 纪要审核人 confirmUserId
				v.summaryIds = _.map(v.summaryList, 'confirmUserId')
				v.summaryDict = _.keyBy(v.summaryList, 'confirmUserId')
				v.summaryStatus = v.summaryIds.includes(userInfo.id) ? v.summaryDict[userInfo.id].status : '-1'
				v.idSummary = v.summaryIds.includes(userInfo.id) ? v.summaryDict[userInfo.id].id : ''
				// v.idSummary = v.summaryDict[userInfo.id].id

				// 会签 confirmUserId
				v.signIds = _.map(v.signList, 'confirmUserId')
				v.signDict = _.keyBy(v.signList, 'confirmUserId')
				v.signStatus = v.signIds.includes(userInfo.id) ? v.signDict[userInfo.id].status : '-1'
				v.idSign = v.signIds.includes(userInfo.id) ? v.signDict[userInfo.id].id : ''

				return v
			})

			queryParms.total = ret.data.total
		}
	}

	function reset() {
		form.value = {
			keyWord: ''
		}
		query()
	}

	async function query() {
		queryParms.page = 1
		await getTableList()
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

	onMounted(async () => {
		await getRooms()
		await query()
	})
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
