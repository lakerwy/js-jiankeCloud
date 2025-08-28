<template>
	<JkFormArea type="flow" title="申请用车" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息</h4>
		<JkForm>
			<tr>
				<JkFormItem label="用车人" required>
					<el-select v-model="formData.apply" clearable filterable value-key="id" @change="setDept">
						<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="所属部门">
					<el-input disabled v-model="formData.dept" placeholder=""></el-input>
				</JkFormItem>
				<JkFormItem label="手机号">
					<el-input disabled v-model="formData.userMobile" placeholder=""></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="出发地">
					<el-input v-model="formData.startFrom" placeholder=""></el-input>
				</JkFormItem>
				<JkFormItem label="目的地"> <el-input v-model="formData.destination" placeholder=""></el-input> </JkFormItem>
			</tr>

			<tr>
				<JkFormItem label="预计用车时间" required>
					<el-date-picker
						type="datetime"
						v-model="formData.predictTransportTime"
						placeholder="选择日期"
						className="time-picker"
						format="YYYY-MM-DD HH:mm"
						value-format="YYYY-MM-DD HH:mm:ss"
					></el-date-picker>
				</JkFormItem>
				<JkFormItem label="预计还车时间" required>
					<el-date-picker
						type="datetime"
						v-model="formData.predictCarTime"
						placeholder="选择日期"
						className="time-picker"
						format="YYYY-MM-DD HH:mm"
						value-format="YYYY-MM-DD HH:mm:ss"
					></el-date-picker>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="随行人员">
					<el-input v-model="formData.retinue" clearable></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="用车事由">
					<el-input type="textarea" rows="3" v-model="formData.carFor"></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
		<el-form :disabled="isDisabledObj.approve" size="large">
			<h4>派车信息</h4>
			<!--			<p v-if="availableNum < 3" class="text-red-500">{{ statusText }}</p>-->
			<JkForm>
				<tr>
					<JkFormItem label="车辆">
						<el-select v-model="formData.labelCar" value-key="id" clearable @change="setCar" :disabled="currentShenhe">
							<el-option
								v-for="item in allCarList"
								:key="item.id"
								:label="`${item.licenseNo} - ${item.vehicleBrand}`"
								:value="item"
							>
							</el-option>
						</el-select>
					</JkFormItem>
					<JkFormItem label="驾驶员">
						<el-select v-model="formData.driver" value-key="id" clearable @change="setDriver" :disabled="currentShenhe">
							<el-option v-for="item in allCarDriverList" :key="item.id" :label="item.name" :value="item"> </el-option>
						</el-select>
					</JkFormItem>
				</tr>
			</JkForm>
			<h4>还车信息</h4>
			<JkForm>
				<tr>
					<JkFormItem label="实际开始时间">
						<el-date-picker
							type="datetime"
							v-model="formData.startTime"
							placeholder="选择日期"
							className="time-picker"
							format="YYYY-MM-DD HH:mm"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</JkFormItem>
					<JkFormItem label="实际结束时间">
						<el-date-picker
							type="datetime"
							v-model="formData.endTime"
							placeholder="选择日期"
							className="time-picker"
							format="YYYY-MM-DD HH:mm"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="发车里程">
						<el-input type="number" clearable v-model="formData.startMileage"></el-input>
					</JkFormItem>
					<JkFormItem label="还车里程">
						<el-input type="number" clearable v-model="formData.endMileage"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="里程小计">
						<el-input type="number" clearable v-model="formData.subTotal"></el-input>
					</JkFormItem>
				</tr>
			</JkForm>
		</el-form>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import processApi from '@/api/flw/processApi'
	import { getUserDetail, orgDetail } from '@/api/webapp'
	import dictApi from '@/api/dev/dictApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import moment from 'moment'
	import {
		AddVehicleApply,
		AddApply,
		UpdateVehicleApply,
		GetVehicleInformationPageList,
		GetDriversPageList,
		getAvailableInfo
	} from '@/api/carKeke'
	import { Swall } from '@/utils/common'
	import { indexDetailOption } from './index'
	import { processCopy } from '@/utils/index'

	const allUserList = tool.data.get('allUserList')
	const allCarList = ref([])
	const allCarDriverList = ref([])

	// 可用车辆
	const availableNum = ref(0)
	const statusText = ref('')

	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	// 当前节点是否为上级主管
	const currentShenhe = isCurrentActivityName('审核人')

	// 当前节点是否为行政
	const currentXZ = isCurrentActivityName('行政')

	// 当前节点是否为司机
	const currentSiji = isCurrentActivityName('司机')

	// 当前节点是否为司机更换
	const currentAgain = isCurrentActivityName('司机更换')

	console.log('current', currentSiji, currentAgain)
	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
		},
		buttonInfo: {
			type: Array,
			default: () => []
		},
		rowData: {
			type: Object,
			default: () => {}
		}
	})
	const formData = ref({})
	const carAdminUserId = ref()
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			try {
				let params = { ...formData.value }
				params.processInstanceId = value
				const ret = isDisabled.value ? await UpdateVehicleApply(params) : await AddApply(params)
				if (ret.code == 200) {
					resolve(ret)
				} else {
					// await processApi.processEnd([{ id: value }])
					await processCopy(isDisabled.value, value)
				}
			} catch (error) {
				reject(error)
			}
		})
	}

	const { snowflake, initData, getData, formRef, resetForm, isDisabled, isDisabledObj } = useFlwCreate(props, submitApi)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			if (!isDisabled.value) {
				formData.value.labelCar = ''

				formData.value.predictTransportTime = null
				formData.value.predictCarTime = null

				formData.value.driver = ''
				formData.value.driverId = ''
				formData.value.driverIdAgain = ''
				formData.value.startTime = null
				formData.value.endTime = null
				formData.value.startMileage = null
				formData.value.endMileage = null
				formData.value.subTotal = null
			}

			console.log('formData.value ', formData.value)
		},
		{ deep: true, immediate: true }
	)

	// 里程小记
	watch(
		() => [formData.value.startMileage, formData.value.endMileage],
		() => {
			if (formData.value.startMileage && formData.value.endMileage) {
				formData.value.subTotal = formData.value.endMileage - formData.value.startMileage
			}
		},
		{ deep: true }
	)

	watch(
		() => [formData.value.predictTransportTime, formData.value.predictCarTime],
		(newValue, oldValue) => {
			if (newValue[0] && newValue[1]) {
				checkAvailableCars()
			}
		},
		{
			deep: true
		}
	)
	/*-------------流程代码开始-------------*/
	const rules = [
		{ label: '申请人', prop: 'apply' },
		{ label: '预计用车时间', prop: 'predictTransportTime' },
		{ label: '预计还车时间', prop: 'predictCarTime' }
	]
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise((resolve, reject) => {
			if (!isDisabled.value && tool.data.get('flowButtonType') !== 'SAVE') {
				if (availableCars.value < 1) {
					Swall('error', '暂无可用司机，请联系管理员')
					return
				}
				if (availableNum.value < 1) {
					Swall('error', '暂无可用车辆，请联系车辆管理员')
					return
				}
			}
			tool.checkRequired(rules, formData.value)
			// 还车时间不能早于用车时间
			if (moment(formData.value.predictCarTime).isBefore(moment(formData.value.predictTransportTime))) {
				Swall('error', '预计还车时间不能早于用车时间')
				return
			}

			if (isDisabled.value) {
			} else {
				// sn 单号
				const date = moment(new Date()).format('YYYYMMDDHHmmss')

				const rand = Math.random() * 1000
				const ceil = Math.ceil(rand)
				const sn = 'UC' + date + ceil

				formData.value.sn = sn
				formData.value.carAdminUserId = carAdminUserId.value
			}

			formDataFmt.value = {
				...formData.value
			}
			formDataFmt.value.indexDetailOption = indexDetailOption
			resolve(formDataFmt.value)
		})
	}
	/*-------------流程代码结束-------------*/
	async function setDept(item) {
		const ret = await getUserDetail({ id: item.id })
		if (ret.code == 200) {
			formData.value.apply = ret.data.name
			formData.value.dept = ret.data.orgName
			formData.value.userMobile = ret.data.phone

			formData.value.opt = ret.data.name
			formData.value.users = ret.data.name
			formData.value.userId = ret.data.id

			await getOrgInfo(item.id)
		}
	}

	const availableCars = ref(0)
	// 可用车辆查询
	async function checkAvailableCars() {
		availableNum.value = 0
		availableCars.value = 0
		const carsArray = ['鄂A1J759', '鄂A4K0S1', '鄂A0Z83F', '鄂A2JK02', '鄂A2JK03']
		let ret
		if (formData.value.predictTransportTime && formData.value.predictCarTime) {
			let param = {
				predictTransportTime: formData.value.predictTransportTime,
				predictCarTime: formData.value.predictCarTime
			}
			ret = await getAvailableInfo(param)
		}
		if (ret && ret.code == 200) {
			// 汽车状态：可用 1，出车 2，维保 3，其他 4
			ret.data.availableVehicles.map((item) => {
				// if (carsArray.includes(item.licenseNo)) {
				// 	availableNum.value += 1
				// }
				availableNum.value += 1
			})
			ret.data.availableDrivers.map((item) => {
				availableCars.value += 1
			})

			if (availableNum.value >= 3) {
				statusText.value = '车辆充足'
			} else if (availableNum.value == 2) {
				statusText.value = '车辆紧张(请先联系车辆管理员再申请用车)'
			} else {
				statusText.value = '暂无可用车辆'
			}
		} else {
		}
	}

	async function getDrivers() {
		const ret = await GetDriversPageList({
			dispatchType: '公派'
		})
		if (ret.code == 200) {
			allCarDriverList.value = ret.data.records
		}
	}
	async function getUseCar() {
		let ret
		if (formData.value.predictTransportTime && formData.value.predictCarTime) {
			let param = {
				predictTransportTime: formData.value.predictTransportTime,
				predictCarTime: formData.value.predictCarTime
			}
			ret = await getAvailableInfo(param)
		}
		if (ret && ret.code == 200) {
			allCarList.value = ret.data.availableVehicles
			allCarDriverList.value = ret.data.availableDrivers
		}
		// 已派车司机在更换司机时人可以选择
		if (currentSiji || currentAgain) getAllList()
	}

	async function setCar(item) {
		nextTick(() => {
			formData.value.vehicleId = item.id
			formData.value.vehicle = item.licenseNo
			formData.value.startMileage = item.totalMileage
			formData.value.labelCar = item.licenseNo + ' - ' + item.vehicleBrand
		})
	}
	async function setDriver(item) {
		nextTick(() => {
			formData.value.driver = item.name
			formData.value.driverUserId = item.driverUserId

			// 更换司机
			if (currentSiji) {
				formData.value.driverIdAgain = item.driverUserId
			}
		})
	}

	async function getAllList() {
		const [carlistRes, carDriverListRes] = await Promise.all([
			GetVehicleInformationPageList({
				useType: '公用'
				// status: '1'
			}),
			GetDriversPageList({
				dispatchType: '公派'
				// status: '1'
			})
		])
		console.log(carlistRes, carDriverListRes)
		if (carlistRes.code == 200 && carDriverListRes.code == 200) {
			allCarList.value = carlistRes.data.records
			allCarDriverList.value = carDriverListRes.data.records
		}
	}

	async function getOrgInfo(id) {
		// 部门详情
		orgDetail({ id: id }).then((resp) => {
			if (resp.code === 200) {
				const info = resp.data
				orgInfo.value = info
				tool.data.set('orgInfo', info)
			} else {
			}
		})
	}

	async function getBasicInfo() {
		// 字典
		dictApi.dictTree().then((resp) => {
			if (resp.code == 200) {
				tool.data.set('DICT_TYPE_TREE_DATA', resp.data)

				const adminDict = _.find(resp.data, { dictValue: 'KEKE-CAR' })
				console.log('adminDict', adminDict)
				if (adminDict.children?.length) {
					const adminInfo = _.keyBy(adminDict.children, 'dictLabel')

					carAdminUserId.value = adminInfo?.['VITE_ADMIN_USERID']?.dictValue
					tool.data.set('adminInfo', adminInfo)
				}
			}
		})
	}

	onBeforeMount(() => {
		nextTick(async () => {
			// await getAllList()
			await getBasicInfo()
			await getUseCar()
		})
	})
	defineExpose({
		initData,
		getData,
		resetForm,
		isDisabled,
		handelBusiness
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
