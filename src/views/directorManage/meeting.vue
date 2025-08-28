<template>
	<div class="app-container style-fmt fomt meeting">
		<el-form :model="form" inline size="default">
			<el-form-item label="日期">
				<el-date-picker
					v-model="form.time"
					:disabled-date="disabledDate"
					type="date"
					size="default"
					value-format="YYYY-MM-DD"
					placeholder="请选择日期"
					:clearable="false"
					@change="query"
				>
				</el-date-picker>
			</el-form-item>

			<el-form-item>
				<div flex="">
					<div class="statusItem">
						<div class="statusBox" style="border: 1px solid #eaebed"></div>
						空闲
					</div>
					<div class="statusItem">
						<div class="statusBox active"></div>
						已预定
					</div>
					<div class="statusItem">
						<div class="statusBox mine"></div>
						我的预订
					</div>
					<div class="statusItem">
						<div class="statusBox expired"></div>
						不可预定
					</div>
				</div>
			</el-form-item>
		</el-form>

		<div v-for="(item, index) in list" :key="index" class="conference-box">
			<div class="clearfix" style="margin-bottom: 10px">
				<div>
					<div style="display: flex">
						<div style="width: 120px">
							<el-image v-if="item.fileId" :src="item.fileUrl" fit="contain" />
						</div>
						<div style="margin-left: 22px; font-size: 16px">
							<div class="car-no">{{ item.conferencename }}</div>
							<div class="car-no">
								<div class="conference-num">
									<el-icon style="margin-right: 4px"><UserFilled /></el-icon> <span>{{ item.containMax }}</span>
									<span style="margin-left: 22px">{{ item.device }}</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- 时间段 -->
			<div class="item-area">
				<div flex="">
					<div v-for="(i, index) in item.conferenceTimes" :key="index">
						<el-popconfirm
							:title="conferenceText"
							:icon="Warning"
							:icon-color="conferenceColor"
							width="200"
							ok-text="确定"
							cancel-text="取消"
							@confirm="addClick(i)"
							@cancel="addCancel(i)"
							placement="top"
						>
							<template #reference>
								<div>
									<div
										:id="i.blockId"
										class="item-box"
										:class="i.timeClass"
										v-on:mousedown="doTouchstart(i)"
										v-on:mousemove="doTouchmove(i)"
										v-on:mouseup="doTouchend(i)"
									></div>

									<div class="item-timeNum">
										{{ i.hour }}
									</div>
								</div>
							</template>
						</el-popconfirm>
					</div>
				</div>
			</div>
		</div>

		<conferenceAdd ref="conferenceAddRef" @query="query" />
	</div>
</template>

<script setup name="meeting">
	import conferenceApi from '@/api/xingz/conferenceApi'
	import rezApi from '@/api/xingz/rezApi'
	import roleApi from '@/api/sys/roleApi'
	import userCenterApi from '@/api/sys/userCenterApi'
	import userSelectorPlus from '@/components/Selector/userSelectorPlus.vue'
	import { Delete, Search, UserFilled, Warning } from '@element-plus/icons'

	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import _ from 'lodash'
	import tool from '@/utils/tool'
	import conferenceAdd from '@/views/directorManage/components/conferenceAdd.vue'

	const userInfo = tool.data.get('USER_INFO')
	const allUserList = ref(tool.data.get('allUserList'))
	const userDictionary = ref(tool.data.get('userDictionary'))

	const baseUrl = import.meta.env.VITE_API_BASEURL

	const form = ref({
		time: moment().format('YYYY-MM-DD')
	})

	const disabledDate = (time) => {
		return time.getTime() < moment().startOf('day').format('x')
	}

	function query() {
		getTimeList()
	}

	// 房间列表
	// 获取会议室列表
	const type = ref(['onsite'])
	const rooms = ref({})
	const roomsOptions = ref([])
	async function getRooms() {
		const ret = await conferenceApi.page()

		if (ret.code == 200) {
			roomsOptions.value = ret.data.records.map((v) => {
				rooms.value[v.id] = v.name

				return v
			})
		}
	}

	const list = ref([])
	async function getTimeList() {
		let params = {
			day: form.value.time
		}
		const ret = await rezApi.conferenceTimeList(params)
		let roomsDict = { 0: 'a', 1: 'b', 2: 'c', 3: 'd', 4: 'e', 5: 'f' }
		if (ret.code == 200) {
			list.value = ret.data.map((item, index) => {
				// 会议室标记，做时间块点击、选择用
				let roomFlag = roomsDict[index]
				item.fileUrl = item.fileId ? `${baseUrl}/api/webapp/dev/file/download?id=${item.fileId}` : ''

				// 时间整点
				item.conferenceTimes.forEach((i, index) => {
					i.blockType = roomFlag
					i.blockIndex = index
					i.blockId = roomFlag + index

					i.conferenceConfigId = item.conferenceId

					let currentHour = moment(new Date()).hour()
					let currentMinute = moment(new Date()).minute()
					let timeClass = ''
					let hour = moment(i.endTime).hour()
					let minuteBegin = moment(i.beginTime).minute()
					let minute = moment(i.endTime).minute()
					// 未来的时间
					if (moment(i.beginTime).format('x') > moment().endOf('day').format('x')) {
					} else {
						if ((hour < currentHour || (hour == currentHour && minute < currentMinute)) && !i.rezUserID) {
							i.rezUserName = '已过期'
							timeClass = 'expired'
						}
					}

					if (i.rezUserID) {
						if (i.rezUserID == userInfo.id) {
							timeClass = 'mine'
						} else {
							timeClass = 'active'
						}
					}
					i.timeClass = timeClass
					i.hour = minuteBegin == 0 ? hour : ''
				})

				return item
			})
		}
	}

	// 跳转
	const goMore = () => {
		router.push({ path: '/hr/onboarding' })
	}

	// 预约会议
	const conferenceAddRef = ref()
	const conferenceText = ref('预约会议')
	const conferenceStatus = ref('')
	const conferenceColor = ref('')

	const paramsBegin = ref(null)
	const paramsEnd = ref(null)
	// 是否拖动选择
	const isDrag = ref(false)
	// 点击
	function openChange(params) {
		checkTime(params)
	}

	// 旧的选中取消
	function removeSelected() {
		document.querySelectorAll('.item-box').forEach((elem) => {
			elem.classList.remove('time-selected')
		})
	}

	// mousedown
	function doTouchstart(params) {
		isDrag.value = false
		paramsBegin.value = params
		console.log('touchstart', params)

		// 旧的选中取消
		removeSelected()
	}

	// mousemove
	function doTouchmove(params) {
		isDrag.value = true

		if (paramsBegin.value && params.blockType == paramsBegin.value.blockType) {
			if (!params.timeClass) {
				let elMove = document.getElementById(params.blockId)
				elMove.classList.add('time-selected')
			}
		}
	}
	// ----------------------- touchend -----------------------
	function doTouchend(params) {
		if (isDrag.value) {
			// 拖拽
			params.beginTime = paramsBegin.value.beginTime
			params.beginIndex = paramsBegin.value.blockIndex
			let blockType = params.blockType
			let timeAvailable = true
			for (let i = params.beginIndex; i <= params.blockIndex; i++) {
				// 连续的时间区间
				let el = document.getElementById(`${blockType}${i}`)

				if (el.classList.contains('active') || el.classList.contains('mine') || el.classList.contains('expired')) {
					timeAvailable = false
				} else {
					el.classList.add('time-selected')
				}
			}

			let elEnd = document.getElementById(params.blockId)

			// 时长
			let timeSpan = moment(params.beginTime).format('HH:mm') + '-' + moment(params.endTime).format('HH:mm')

			let hourCount = moment(params.endTime).diff(params.beginTime, 'hours', true)

			let timeText = hourCount + '小时'
			let hourInt = Math.floor(hourCount)
			let hourDecimal = hourCount % 1
			if (hourDecimal) {
				timeText = hourInt + '小时' + hourDecimal * 60 + '分钟'
			}

			conferenceText.value = timeSpan + '  ' + timeText

			// 有不可用的时间
			if (timeAvailable) {
				elEnd.click()
			} else {
				// 旧的选中取消
				removeSelected()

				// 清空初始值
				paramsBegin.value = null
			}

			// checkTime(params)
		} else {
			if (!params.timeClass) {
				let el = document.getElementById(params.blockId)
				el.classList.add('time-selected')
			}

			checkTime(params)
		}
		console.log('touchend', isDrag.value, ['start', paramsBegin.value], ['end', params])
		// 清空初始值
		paramsBegin.value = null
	}

	function checkTime(params) {
		// 数据初始化
		conferenceText.value = params.time + ' 30分钟'
		conferenceStatus.value = ''
		conferenceColor.value = ''

		let currentHour = moment(new Date()).hour()
		let currentMinute = moment(new Date()).minute()
		let hour = moment(params.endTime).hour()
		let minute = moment(params.endTime).minute()

		// 未来的时间
		if (moment(params.beginTime).format('x') > moment().endOf('day').format('x')) {
		} else {
			if ((hour < currentHour || (hour == currentHour && minute < currentMinute)) && !params.rezUserID) {
				conferenceText.value = '已过期'
				conferenceStatus.value = 'expired'
				conferenceColor.value = '#e6a23c'
			}
		}

		if (params.rezUserID) {
			conferenceText.value = '已被 ' + userDictionary.value[params.rezUserID].name + ' 预约'
			conferenceStatus.value = 'active'
			conferenceColor.value = '#409eff'
		}
	}

	// 确定添加
	function addClick(params) {
		if (!params.timeClass) {
			addConf(params)
		}
	}

	function addCancel(params) {
		// 旧的选中取消
		removeSelected()
	}
	function addConf(params) {
		conferenceAddRef.value.openDrawer(params)
	}

	onMounted(async () => {
		await getRooms()
		await getTimeList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.conference-box {
		margin-bottom: 32px;
		padding-bottom: 12px;
		border-bottom: 1px solid #e6e6e6;
	}
	.statusItem {
		display: flex;
		margin-right: 22px;
	}
	.statusBox {
		width: 16px;
		height: 16px;
		align-self: center;
		margin-right: 2px;
	}

	.expired {
		background-color: #eaebed !important;
	}
	.active {
		background-color: rgb(163, 165, 167) !important;
	}
	.mine {
		background-color: #409eff !important;
	}

	.time-selected {
		background-color: #deedfd !important;
		border: 1px solid #0079f4 !important;
	}

	.meeting {
		.box-card {
			width: 1300px;
			margin-bottom: 20px;
		}
		.car-no {
			line-height: 27px;
		}
		.item-area {
			.item-box {
				margin-right: 2px;
				width: 50px;
				height: 20px;
				background-color: white;
				border: 1px solid rgb(221, 216, 216);
			}
			.expired {
				background-color: #eaebed;
			}
			.active {
				background-color: rgb(163, 165, 167);
			}
			.item-timeNum {
				font-size: 14px;

				color: rgb(163, 165, 168);
				margin-top: 5px;
				user-select: none;
			}
		}
		.carImage {
			width: 158px;
			height: 90px;
			background-size: 100% 100%;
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
	}
</style>
