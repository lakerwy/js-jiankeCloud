<template>
	<div>
		<a-drawer v-model:visible="drawer" :with-header="false" :width="1100" @close="closeDrawer" :closable="false">
			<div style="padding: 0 0 0 45px">
				<!-- <div>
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
				</div> -->
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>会议详情</h2>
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
										<td colspan="3"><el-input clearable v-model="detail.theme"></el-input></td>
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
											<div class="static-content-item">预定人</div>
										</td>
										<td colspan="5"><el-input clearable v-model="detail.opt"></el-input></td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">参与人</div>
										</td>
										<td colspan="5" style="text-align: left">
											<el-tag v-for="name in detail.nameArray" style="margin: 4px">{{ name }}</el-tag>
											<el-input v-if="!detail.nameArray?.length"></el-input>
										</td>
									</tr>
								</tbody>
							</table>

							<!-- 议程 -->
							<!-- <div class="shift-time">
								议程 <span v-show="actionType != 'see'" class="shift-add" @click="addAgenda">添加</span>
							</div>
							<table class="table-layout table-shift">
								<tbody>
									<tr v-for="(itemV, index) in agendaItems" :key="index">
										<td>
											<el-input clearable v-model="itemV.content" style="width: 990px">
												<template #prepend>{{ index + 1 }} 、</template>
											</el-input>
										</td>
										<div v-if="actionType != 'see'" @click="delShift(index)" class="item-delete">
											<el-icon><Delete /></el-icon>
										</div>
									</tr>
								</tbody>
							</table> -->
						</div>
					</el-form>

					<!-- <div v-if="detail && detail.id">
						<h4>会议签到二维码 Checkin Qrcode</h4>
						<vue-qr :text="detail.QrcodeUrl" :size="160" :margin="0" />
						<div>{{ detail.QrcodeUrl }}</div>
					</div> -->
				</div>
			</div>
		</a-drawer>

		<!-- 选择职员 -->
		<user-selector-plus
			ref="userselectorPlusRef"
			:org-tree-api="selectorApiFunction.orgTreeApi"
			:user-page-api="selectorApiFunction.userPageApi"
			:checked-user-list-api="selectorApiFunction.checkedUserListApi"
			@onBack="userCallBack"
		/>

		<a-modal v-model:visible="outVisible" title="外部参会人员" @ok="outOk" :width="720">
			<div style="margin-bottom: 22px">
				<el-button type="success" @click="addOut">添加</el-button>
			</div>
			<el-form ref="outForm" :rules="outRules" label-position="right" label-width="80px" size="large">
				<div v-for="(user, index) in outUsers" :key="index" style="display: flex">
					<el-form-item label="姓名" prop="outsideUser">
						<el-input v-model="user.outsideUser" placeholder="请输入姓名" style="width: 160px"></el-input>
					</el-form-item>

					<el-form-item label="手机号" prop="phone">
						<el-input v-model="user.phone" placeholder="请输入姓名" style="width: 160px"></el-input>
					</el-form-item>

					<el-form-item>
						<div @click="delOut(index)" class="item-delete">
							<el-icon><Delete /></el-icon>
						</div>
					</el-form-item>
				</div>
			</el-form>
		</a-modal>
	</div>
</template>

<script setup name="conferenceAdd">
	import router from '@/router'
	import conferenceApi from '@/api/xingz/conferenceApi'
	import rezApi from '@/api/xingz/rezApi'
	import usersignApi from '@/api/xingz/usersignApi'
	import roleApi from '@/api/sys/roleApi'
	import userCenterApi from '@/api/sys/userCenterApi'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Delete, Bell } from '@element-plus/icons'
	import userSelectorPlus from '@/components/Selector/userSelectorPlus.vue'
	import vueQr from 'vue-qr/src/packages/vue-qr.vue'
	import _ from 'lodash'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	const validatePhone = /^1[3456789]\d{9}$/

	const baseDomain = import.meta.env.VITE_DOMAIN
	const userInfo = tool.data.get('USER_INFO')
	const allUserList = ref(tool.data.get('allUserList'))
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	const userDictionary = ref(tool.data.get('userDictionary'))

	// 查看
	const currentTime = moment().format('YYYY-MM-DD HH:mm:ss')

	const rooms = ref({})
	const roomsOptions = ref([])
	const detail = ref({
		id: null,
		conferenceConfigId: '',
		opt: '',
		optDate: '',
		sn: '',
		joinUserName: '',
		outUserName: '',
		outUserNameStr: '',
		onLineName: '',
		rezAgenda: '',
		remark: ''
	})

	// 重复周期
	const timeOptions = ref([])
	// 周
	const weekOptions = ref([
		{
			label: '周一',
			value: '1'
		},
		{
			label: '周二',
			value: '2'
		},
		{
			label: '周三',
			value: '3'
		},
		{
			label: '周四',
			value: '4'
		},
		{
			label: '周五',
			value: '5'
		},
		{
			label: '周六',
			value: '6'
		},
		{
			label: '周日',
			value: '7'
		}
	])

	// 月
	const monthRange = _.range(1, 32)
	const monthOptions = ref([])
	monthRange.map((item) => {
		monthOptions.value.push({
			label: String(item),
			value: String(item)
		})
	})

	// 选择重复周期
	function changeStatus() {
		detail.value.meetingTime = null
		if (detail.value.repeatStatus == '1') {
			timeOptions.value = weekOptions.value
			detail.value.meetingTime = moment().format('E')
		} else if (detail.value.repeatStatus == '2') {
			timeOptions.value = monthOptions.value
			detail.value.meetingTime = moment().format('D')
		} else {
			timeOptions.value = []
		}
	}

	// 议程
	const agendaItems = ref([])
	function addAgenda() {
		agendaItems.value.push({})
	}

	function delShift(index) {
		agendaItems.value.splice(index, 1)
	}

	//  --------------------- 抽屉部分 --------------------------
	const drawer = ref(false)
	const actionType = ref()

	function closeDrawer() {
		drawer.value = false
	}

	const selectJiluUser = async (val) => {}

	// 详情
	const signUsers = ref([])
	const unsignUsers = ref([])
	async function getDetail(id) {
		const ret = await rezApi.detail({ id })

		if (ret.code == 200) {
			// detail.value = { ...ret.data }
			if (ret.data && ret.data.conferenceUserSignList) {
				signUsers.value = ret.data.conferenceUserSignList.filter((item) => item.isSign == 1)

				unsignUsers.value = ret.data.conferenceUserSignList.filter((item) => item.isSign != 1)
			}
		}
	}

	// 修改签到状态
	const signTitle = ref('')
	async function clickSign(item) {
		signTitle.value = `确定修改 ${item.userSignName} 的签到状态吗`
	}
	async function modifySign(item) {
		let signStatus = item.isSign ? 0 : 1
		const parmas = {
			rezId: item.rezId,
			id: item.id,
			phone: item.phone,
			isSign: signStatus
		}

		const ret = await usersignApi.edit(parmas)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			await getDetail(item.rezId)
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

	// 打开用户选择器
	const userselectorPlusRef = ref()
	const recordCacheData = ref({
		id: '1570687866138206209',
		orgId: '1543842934270394368'
	})

	const userArray = ref([])

	const openRoleUserSelector = (record) => {
		// 打开人员选择器的时候，缓存一个记录数据
		// 查询接口，查到这个角色是多少个用户都有它
		userselectorPlusRef.value.showUserPlusModal(userArray.value)
	}

	// 人员选择器回调
	const userCallBack = (value) => {
		let userArr = []
		const param = {
			id: recordCacheData.value.id,
			grantInfoList: value.map((item) => {
				userArr.push(item.name)
				return item.id
			})
		}
		userArray.value = param.grantInfoList
		if (drawer.value) {
			detail.value.joinUser = userArray.value.join(',')
			detail.value.joinUserName = userArr.join(',')
		}
	}
	// 传递设计器需要的API
	const selectorApiFunction = {
		orgTreeApi: (param) => {
			return roleApi.roleOrgTreeSelector(param).then((data) => {
				let dataTree = data.filter((item) => item.name != '合作伙伴')
				return Promise.resolve(dataTree)
			})
		},
		userPageApi: (param) => {
			return roleApi.roleUserSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		},
		checkedUserListApi: (param) => {
			return userCenterApi.userCenterGetUserListByIdList(param).then((data) => {
				return Promise.resolve(data)
			})
		}
	}

	// 外部人员
	const outVisible = ref(false)
	const outUsers = ref([{ outsideUser: '', phone: '' }])

	const outRules = {
		// outsideUser: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
		// phone: [{ required: true, validator: validatePhone, message: '请输入正确手机号', trigger: 'blur' }]
	}
	function outClick() {
		outVisible.value = true
	}

	function addOut() {
		outUsers.value.push({ outsideUser: '', phone: '' })
	}
	function delOut(index) {
		if (outUsers.value.length) {
			outUsers.value.splice(index, 1)
		}
	}
	function outOk() {
		outUsers.value = outUsers.value.filter((item) => item.outsideUser && item.phone)

		let outArr = _.map(outUsers.value, 'outsideUser')
		detail.value.outUserNameStr = outArr.join(' , ')
		outVisible.value = false
	}

	// 选择主持人
	function selectPreside(val) {}

	function selectRecord(val) {}

	function resetInfo() {
		Object.keys(detail.value).forEach((key) => {
			detail.value[key] = null
		})
		userArray.value = []

		agendaItems.value = [
			{
				content: ''
			}
		]
	}

	// 打开抽屉
	async function openDrawer(params) {
		// 会议列表预约 or 首页预约
		if (!params || !params.id) {
			resetInfo()

			detail.value.conferenceConfigId = (params && params.conferenceConfigId) || null
			detail.value.beginTime = (params && params.beginTime) || null
			detail.value.endTime = (params && params.endTime) || null

			actionType.value = 'add'
		} else {
			detail.value = params
			actionType.value = 'see'

			await getDetail(params.id)
		}

		changeStatus()
		agendaItems.value = (params && params.agendaItems) || []

		// 参与人
		userArray.value = (params && params.joinUserArr) || []

		drawer.value = true
	}

	// 会议预约
	const emit = defineEmits(['query'])
	const save = async () => {
		let rezAgenda = _.map(agendaItems.value, 'content')

		detail.value.rezAgenda = rezAgenda ? rezAgenda.join(',') : ''

		// 重复周期
		if (detail.value.repeatStatus == '1') {
			detail.value.weekTime = detail.value.meetingTime
			detail.value.dayTime = null
		} else if (detail.value.repeatStatus == '2') {
			detail.value.weekTime = null
			detail.value.dayTime = detail.value.meetingTime
		} else {
			detail.value.weekTime = null
			detail.value.dayTime = null
		}

		detail.value.outsideSignList = outUsers.value
		const ret = actionType.value == 'edit' ? await rezApi.edit(detail.value) : await rezApi.add(detail.value)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			await getDetail(detail.value.id)
			drawer.value = false
			emit('query')
		} else {
			Swall('error', ret.msg)
		}
	}

	onBeforeMount(async () => {
		nextTick(async () => {
			await getRooms()
		})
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

	// 签到状态
	.sign-box {
		border-radius: 12px;
		.sign-name {
			color: white;
			padding-left: 6px;
			padding-right: 6px;
			border-radius: 6px;
		}

		.sign-status {
			margin-left: 6px;
			margin-right: 6px;
		}
	}
	.sign-yes {
		border: 1px solid var(--el-color-success);

		.sign-name {
			background-color: var(--el-color-success);
		}
	}
	.sign-no {
		border: 1px solid var(--el-color-danger);
		.sign-name {
			background-color: var(--el-color-danger);
		}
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
		margin-top: 12px;
	}
	.item-delete:hover {
		cursor: pointer;
		color: red;
	}

	.text-left {
		text-align: left !important;
	}

	.cursor {
		cursor: pointer;
	}
</style>
