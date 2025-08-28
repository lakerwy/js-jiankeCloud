<template>
	<div class="app-container style-fmt fomt">
		<el-form :model="form" inline @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词" @keyup.enter.native="query" clearable></el-input>
			</el-form-item>

			<el-form-item>
				<el-date-picker
					v-model="form.timeRange"
					type="daterange"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<!-- <el-button type="primary" plain @click="toExcel">导出Excel</el-button> -->
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<el-table :data="tableList" border @row-dblclick="(row) => toEdit(row, 'see')">
			<el-table-column label="会议名称" prop="theme" width="300"> </el-table-column>
			<el-table-column label="预定人" prop="opt"></el-table-column>

			<el-table-column label="会议时间">
				<template #default="scope">
					<div>
						<el-tag type="success">{{ moment(scope.row.beginTime).format('YYYY-MM-DD HH:mm') }}</el-tag>
					</div>
					<div style="margin-top: 6px">
						<el-tag type="info">{{ moment(scope.row.endTime).format('YYYY-MM-DD HH:mm') }}</el-tag>
					</div>
				</template>
			</el-table-column>
			<el-table-column label="时长" prop="timeGapStr"> </el-table-column>
			<el-table-column label="会议室" prop="roomName"> </el-table-column>

			<el-table-column label="会议状态">
				<template #default="scope">
					<el-tag :type="scope.row.statusClass">{{ scope.row.statusText }}</el-tag>
				</template>
			</el-table-column>
			<el-table-column fixed="right" label="操作" width="220">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
						>详情</el-button
					>

					<el-button size="small" type="primary" @click="toEditJilu(scope.row, 'see')" class="op_button_css"
						>会议纪要</el-button
					>
					<el-button size="small" type="success" @click="toEditArrange(scope.row, 'see')" class="op_button_css"
						>工作部署</el-button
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

		<!-- 会议纪要 -->
		<a-drawer :visible="drawerJilu" :with-header="false" :width="1100" @close="closeDrawer" :closable="false">
			<div style="padding: 0 0 0 45px">
				<div v-if="detail.createUser == userInfo.id">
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
						<h2>会议纪要</h2>
						<div>
							<div flex="main:justify">
								<div class="top-area">预定人: {{ detail.opt || userInfo.name }}</div>
								<div class="top-area">预定日期: {{ detail.optDate || '--' }}</div>
								<div class="top-area">SN:{{ detail.sn || '--' }}</div>
							</div>
						</div>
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
										<td colspan="3">
											<el-input clearable v-model="detail.theme" disabled></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">会议室</div>
										</td>
										<td colspan="3">
											<el-select v-model="detail.conferenceConfigId" placeholder="请选择会议室">
												<el-option v-for="item in roomsOptions" :key="item.id" :label="item.name" :value="item.id" />
											</el-select>
										</td>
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
												placeholder="请选择"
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
												placeholder="请选择"
											/>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">参会人</div>
										</td>
										<td colspan="3">
											<el-select value-key="id" filterable v-model="detail.joinUserArray" clearable multiple>
												<el-option
													v-for="item in allUserList"
													:key="item.id"
													:label="item.name"
													:value="item.id"
												></el-option>
											</el-select>
										</td>
									</tr>

									<!-- 只能预约人编辑一次 -->
									<tr>
										<td class="table-cell">
											<div class="static-content-item">会议纪要</div>
										</td>
										<td colspan="3">
											<el-input
												:disabled="recordDisabled"
												placeholder="请会议预约人填写纪要"
												v-model="detail.record"
												clearable
												type="textarea"
												:autosize="{ minRows: 6 }"
											></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">备注</div>
										</td>
										<td colspan="3">
											<el-input v-model="detail.remark" clearable type="textarea" :autosize="{ minRows: 3 }"></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">附件</div>
										</td>
										<td colspan="3">
											<XnNewUpload v-model="detail.summaryFileId"></XnNewUpload>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</el-form>

					<el-form>
						<el-button v-if="detail.createUser == userInfo.id" type="success" @click="sendJoinMsg">抄送纪要</el-button>
					</el-form>
				</div>
			</div>
		</a-drawer>

		<!-- 会议详情 -->
		<conferenceAdd ref="conferenceAddRef" @query="query" />

		<!-- 工作部署 -->
		<arrangement ref="arrangementRef" />
	</div>
</template>

<script setup name="meetingHistory">
	import conferenceApi from '@/api/xingz/conferenceApi'
	import rezApi from '@/api/xingz/rezApi'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import _ from 'lodash'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import { timeFmt, timeFmtEnd } from '@/utils'
	import tool from '@/utils/tool'
	import conferenceAdd from '@/views/directorManage/components/conferenceAdd.vue'
	import arrangement from '@/views/directorManage/components/arrangement.vue'

	const baseDomain = import.meta.env.VITE_DOMAIN
	const userInfo = tool.data.get('USER_INFO')
	const isHrAdmin = computed(() => {
		return userInfo.roleCodeList.includes('superAdmin')
		// return true
	})

	const allUserList = ref(tool.data.get('allUserList'))
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	const userDictionary = ref(tool.data.get('userDictionary'))
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		timeRange: []
	})

	// 列表
	const tableList = ref([])
	const getTableList = async () => {
		let params = {
			// limitUserId: !isHrAdmin.value ? userInfo.id : undefined,
			searchKey: form.value.keyWord || undefined,
			beginTime: timeFmt(form.value.timeRange && form.value.timeRange[0]),
			endTime: timeFmtEnd(form.value.timeRange && form.value.timeRange[1]),

			sortField: 'beginTime',
			sortOrder: 'DESCEND',
			size: queryParms.size,
			current: queryParms.page
		}

		const ret = await rezApi.page(params)
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.delStatus = userInfo.id == v.rezUser && v.beginTime > moment().format('YYYY-MM-DD HH:mm:ss')
				// 预约人
				v.opt = v.createUser ? userDictionary.value[v.createUser]?.name : ''

				// 参与人
				let joinUserArray = v.joinUser ? v.joinUser.split(',') : []
				joinUserArray = _.compact(joinUserArray)
				v.joinUserArray = joinUserArray
				let nameArray = []
				if (joinUserArray && joinUserArray.length) {
					joinUserArray.forEach((item) => {
						nameArray.push(userDictionary.value[item]?.name)
					})
				}
				v.nameArray = _.compact(nameArray)

				v.optDate = v.createTime ? moment(v.createTime).format('YYYY-MM-DD') : ''
				// v.QrcodeUrl = `${baseDomain}/qiandao?rezId=${v.id}`
				v.roomName = v.conferenceConfigId ? rooms.value[v.conferenceConfigId] : ''

				// 时长
				let timeGap = moment(v.endTime).diff(v.beginTime, 'hours', true)
				let timeGapStr = timeGap + ' 小时'
				if (timeGap < 1) {
					timeGap = moment(v.endTime).diff(v.beginTime, 'minutes')

					timeGapStr = timeGap + ' 分钟'
				}
				v.timeGapStr = timeGapStr

				// 会议状态
				let statusClass = 'success'
				let statusText = '进行中'
				let isBefore = moment().isBefore(v.beginTime)
				let isAfter = moment().isAfter(v.endTime)
				if (isBefore) {
					statusClass = ''
					statusText = '未开始'
				}

				if (isAfter) {
					statusClass = 'info'
					statusText = '已结束'
				}
				v.statusClass = statusClass
				v.statusText = statusText

				return v
			})

			queryParms.total = ret.data.total
		}
	}

	// 会议纪要钉钉消息
	async function sendJoinMsg() {
		if (detail.value.isSendMsg == 1) {
			Swall('error', '您已经抄送过会议纪要了')
			return
		}

		ElMessageBox.confirm('确定发送抄送吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await rezApi.sendJoinMsg({ id: detail.value.id })
				if (ret.code == 200) {
					Swall('success', '发送成功')

					drawerJilu.value = false
					query()
				} else {
					Swall('error', ret.msg)
				}
			})
			.catch(() => {})
	}

	function reset() {
		form.value = {
			keyWord: ''
		}
		query()
	}

	// 查看
	const rooms = ref({})
	const roomsOptions = ref([])
	const detail = ref({
		id: null,
		opt: '',
		optDate: '',
		sn: '',
		onLineName: '',
		rezAgenda: '',
		remark: ''
	})
	const recordDisabled = ref(true)
	//  --------------------- 抽屉部分 --------------------------
	const actionType = ref()

	// 会议详情抽屉
	const conferenceAddRef = ref()
	async function toEdit(row, typeVal) {
		conferenceAddRef.value.openDrawer(row)
	}

	// 会议纪要
	const drawerJilu = ref(false)
	async function toEditJilu(row, typeVal) {
		actionType.value = typeVal
		drawerJilu.value = true
		detail.value = { ...row }

		recordDisabled.value = true
		if (!row.record && row.createUser == userInfo.id) recordDisabled.value = false
	}

	// 工作部署抽屉
	const arrangementRef = ref()
	async function toEditArrange(row, typeVal) {
		actionType.value = typeVal
		detail.value = { ...row }
		arrangementRef.value.openDrawer(row)
	}

	function closeDrawer() {
		drawerJilu.value = false
	}

	// 详情
	async function getDetail(id) {
		const ret = await rezApi.detail({ id })

		if (ret.code == 200) {
			detail.value = { ...ret.data }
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

	// 会议预约
	const save = async () => {
		detail.value.joinUser = detail.value.joinUserArray.join(',')
		const ret = actionType.value == 'edit' ? await rezApi.edit(detail.value) : await rezApi.add(detail.value)
		if (ret.code == 200) {
			Swall('success', '操作成功')

			drawerJilu.value = false
			query()
		} else {
			Swall('error', ret.msg)
		}
	}

	function resetInfo() {
		Object.keys(detail.value).forEach((key) => {
			detail.value[key] = null
		})
	}

	async function toExcel() {
		let expList
		const ret = await rezApi.page({
			searchKey: form.value.keyWord || undefined
		})
		if (ret.code == 200) {
			expList = ret.data.records
		}
		const tHeader = []
		const filterVal = []
		const dictMap = {}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}

	onMounted(async () => {
		await getRooms()
		await query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(.dialogDel .el-dialog__body) {
		padding: 10px;
	}
	.text-info {
		text-align: center;
		color: var(--el-color-info);
		font-size: 16px;
	}
	.text-radio {
		text-align: center;
		margin-top: 22px;
	}
	.red-dot {
		color: red;
		padding-right: 2px;
	}

	.h4-title {
		display: flex !important;
		justify-content: space-between;
	}
	.delIcon {
		margin-left: 12px;
		cursor: pointer;
		position: relative;
	}
	.shift-time {
		height: 56px;
		line-height: 56px;
		font-size: 16px;

		.shift-add {
			margin-left: 12px;
			color: var(--el-color-primary);
			cursor: pointer;
		}
	}

	.table-shift {
		display: flex;
		margin-bottom: 22px;
	}

	.item-delete {
		align-items: center;
		display: flex;
		margin-left: 6px;
		font-size: 20px;
	}
	.item-delete:hover {
		cursor: pointer;
		color: red;
	}

	.text-left {
		text-align: left !important;
	}
</style>
