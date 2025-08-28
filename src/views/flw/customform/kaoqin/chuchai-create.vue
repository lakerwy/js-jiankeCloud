<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>出差申请 Business Trip</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">发起人: {{ formData.applyUser || '--' }}</div>
						<div class="top-area">发起日期: {{ formData.applyTime || '--' }}</div>
						<div class="top-area">SN:{{ formData.sn || '--' }}</div>
					</div>
				</div>
			</div>
			<div class="pra-line"></div>

			<h4>基本信息 Basic Information</h4>
			<el-form
				ref="formRef"
				label-position="top"
				label-width="80px"
				size="large"
				:model="formData"
				:disabled="isDisabled"
			>
				<!-- rowspan="1" colspan="1" -->
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item">出差事由</div>
								</td>
								<td colspan="7">
									<el-input
										type="text"
										clearable
										v-model="formData.applyReason"
										placeholder="请输入出差事由"
										:disabled="!isAdd"
									></el-input>
								</td>
							</tr>

							<tr>
								<td class="table-cell required">
									<div class="static-content-item">出差天数</div>
								</td>
								<td colspan="7">
									<el-input
										type="text"
										clearable
										v-model="formData.totalDays"
										placeholder="自动计算"
										disabled
									></el-input>
								</td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">出差备注</div>
								</td>
								<td colspan="7">
									<el-input
										type="text"
										clearable
										v-model="formData.remark"
										placeholder="请输入具体备注"
										:disabled="!isAdd"
									></el-input>
								</td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">同行人</div>
								</td>
								<td colspan="7">
									<el-input
										type="text"
										clearable
										v-model="formData.tongxing"
										placeholder="请输入"
										:disabled="!isAdd"
									></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>

				<div flex="main:justify">
					<h4>行程 Trip Schedule</h4>
					<p>
						<el-button type="primary" size="default" :disabled="!isAdd" @click="addParamList"> 添加行程 </el-button>
					</p>
				</div>

				<!-- 行程 -->
				<div class="table-container">
					<table
						class="table-layout"
						v-for="(item, index) in formData.businessTripAddParamList"
						:key="index"
						style="position: relative; margin-bottom: 5px"
					>
						<tbody>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item">交通工具</div>
								</td>
								<td colspan="5">
									<el-radio-group v-model="item.trafficType" size="small" style="margin-left: 10px">
										<el-radio label="1">飞机</el-radio>
										<el-radio label="2">火车</el-radio>
										<el-radio label="3">汽车</el-radio>
										<el-radio label="4">其他</el-radio>
									</el-radio-group>
								</td>

								<div class="delIcon">
									<delete-outlined v-if="!isDisabled" @click="delParamList(index)" />
								</div>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">交通工具名称</div>
								</td>
								<td colspan="7">
									<el-input
										type="text"
										clearable
										v-model="item.trafficName"
										placeholder="请输入名称"
										:disabled="!isAdd"
									></el-input>
								</td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">出发地</div>
								</td>
								<td>
									<el-input
										type="text"
										clearable
										v-model="item.basePlace"
										placeholder="请输入出发地"
										:disabled="!isAdd"
									></el-input>
								</td>

								<td class="table-cell">
									<div class="static-content-item">目的地</div>
								</td>
								<td>
									<el-input
										type="text"
										clearable
										v-model="item.destPlace"
										placeholder="请输入目的地"
										:disabled="!isAdd"
									></el-input>
								</td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">开始时间</div>
								</td>
								<td colspan="12" style="display: flex">
									<el-date-picker
										:disabled="!isAdd"
										class="time-picker"
										type="date"
										v-model="item.applyBeginTime"
										@change="changeTime(index)"
										placeholder="选择日期"
										format="YYYY-MM-DD"
										style="width: 100%"
										size="small"
										value-format="YYYY-MM-DD"
									>
									</el-date-picker>
									<el-select v-model="item.beginType">
										<el-option value="1" label="上午"></el-option>
										<el-option value="2" label="下午"></el-option>
									</el-select>
								</td>

								<td class="table-cell">
									<div class="static-content-item">结束时间</div>
								</td>
								<td colspan="12" style="display: flex">
									<el-date-picker
										:disabled="!isAdd"
										class="time-picker"
										type="date"
										v-model="item.applyEndTime"
										@change="changeTime(index)"
										placeholder="选择日期"
										format="YYYY-MM-DD"
										style="width: 100%"
										size="small"
										value-format="YYYY-MM-DD"
									>
									</el-date-picker>
									<el-select v-model="item.endType">
										<el-option value="1" label="上午"></el-option>
										<el-option value="2" label="下午"></el-option>
									</el-select>
								</td>
							</tr>

							<tr>
								<td class="table-cell required">
									<div class="static-content-item">时长(天)</div>
								</td>
								<td colspan="7">
									<el-input
										type="text"
										clearable
										v-model="item.businessTripDays"
										placeholder="自动计算"
										disabled
									></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>
		</div>
		<user-selector-plus ref="userRef" :limit="1" @getCallBack="getCallBack" />
	</div>
</template>

<script setup>
	import userHolidayApi from '@/api/hr/userHolidayApi '
	import userBusinessTripApi from '@/api/hr/userBusinessTripApi'
	import personnelApi from '@/api/hr/personnelApi'
	import { specificArray } from '@/utils/hrConstants'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import SnowflakeId from 'snowflake-id'
	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})

	//添加审核人员
	const userDictionary = tool.data.get('userDictionary')
	const directorIdArray = tool.data.get('directorIdArray')
	const currentUser = tool.data.get('USER_INFO')
	import userSelectorPlus from '@/components/TwicePack/personSelect.vue'

	function getCallBack(val) {
		formData.value.auditorId = val.id
		formData.value.auditor = val.name
	}
	//部门字典
	const deptDictionary = ref(tool.data.get('alldeptDictionary'))

	// id: snowflake.generate(),
	function addParamList() {
		nextTick(() => {
			formData.value.businessTripAddParamList.push({
				applyBeginTime: null,
				applyEndTime: null,
				businessTripDays: 0,
				trafficType: '',
				trafficName: '',
				basePlace: '',
				destPlace: ''
			})
		})
	}
	function delParamList(index) {
		if (formData.value.businessTripAddParamList.length == 1) {
			return ElMessage.warning('至少保留一条')
		}
		formData.value.businessTripAddParamList.splice(index, 1)
	}

	async function changeTime(index) {
		let beginTime = formData.value.businessTripAddParamList[index].applyBeginTime
		let endTime = formData.value.businessTripAddParamList[index].applyEndTime
		if (beginTime && endTime) {
			let params = {
				beginTime: beginTime,
				beginType: '1',
				endTime: endTime,
				endType: '1'
			}
			const ret = await userHolidayApi.calculateDay(params)
			if (ret.code == 200) {
				formData.value.businessTripAddParamList[index].businessTripDays = ret.data
			}
		}
	}
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({
		userId: currentUser.id,
		userName: currentUser.name,
		orgId: currentUser.orgId,
		applyReason: '',
		applyMemo: '',
		tongxing: '',
		businessTripAddParamList: [
			{
				applyBeginTime: null,
				applyEndTime: null,
				businessTripDays: 0,
				trafficType: '',
				trafficName: '',
				basePlace: '',
				destPlace: ''
			}
		]
	})

	async function getDetail(id) {
		let infoRet = await userBusinessTripApi.detail({ id })

		if (infoRet.code == 200) {
			formData.value = { ...infoRet.data }
		}
	}

	// ------------------------------------------------------业务固定模板结束-------------------------------------------------------
	// ------------------------------------------------------流程固定模板开始-------------------------------------------------------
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
		},
		isDisabled: {
			type: Object,
			default: () => {}
		}
	})

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)

	console.log('11', isDisabled.value)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = newVal

					formData.value.location =
						formData.value.location && formData.value.location.length > 0 ? formData.value?.location?.split(',') : null
				})
			}
		},
		{ deep: true, immediate: true }
	)

	const isAdd = ref(true)
	watch(
		() => props.isDisabled,
		(newVal, oldVal) => {
			if (props.isDisabled) {
				isAdd.value = props.isDisabled.actionType != 'add'
				isDisabled.value = props.isDisabled.actionType != 'add'
			}

			nextTick(() => {
				console.log('watch', props.isDisabled, isAdd.value, formData.value)
				if (props.isDisabled?.actionType == 'add') {
					formData.value = {}
				}
			})
		},
		{ deep: true, immediate: true }
	)
	const emit = defineEmits({ onBack: null })

	async function handleAdd() {
		try {
			let arr = ['applyAttendanceTime']
			// tool.checkRequired(arr, formData.value)
		} catch (error) {
			return
		}

		const ret = await userBusinessTripApi.addFlw(formData.value)
		if (ret.code == 200) {
			emit('onBack', true)
			Swall('success', '保存成功')
		}
	}

	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
	}
	//增加或者修改业务表:新增时为isDisabled：false，修改时isDisabled：true
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			// 判断是编辑状态还是添加状态+
			formData.value.processInstanceId = value

			const ret = isDisabled.value
				? await userBusinessTripApi.edit(formData.value)
				: await userBusinessTripApi.addFlw(formData.value)
			if (ret.code == 200) {
				resolve()
			} else {
				reject()
			}
		})
	}
	// 数据提交，此方法提供给工作流界面使用
	const getData = () => {
		return new Promise((resolve, reject) => {
			try {
				submitApi().then((value) => {
					resolve(value)
				})
			} catch (error) {
				reject(error)
			}
		})
	}
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			// 这里调用自己的api接口，完了成功后记得resolve()
			// 实际情况下这里会被统一网络请求给过滤，能到这肯定是能行的
			try {
				let arr = ['applyAttendanceTime']

				if (isAdd.value) {
					formData.value.userTitle = directorIdArray.includes(currentUser.id) ? 'supervisor' : 'staff'
				}
				console.log('sub', isAdd.value, formData.value)

				// tool.checkRequired(arr, formData.value)
			} catch (error) {
				console.log(error)

				return
			}

			resolve(formData.value)
		})
		// 如果想把这个数据存进自己的业务表，那么这里提交就行了
	}

	onBeforeMount(() => {
		nextTick(async () => {
			if (props.rowData) {
				getDetail(props.rowData.id)
			}
		})
	})

	defineExpose({
		initData,
		getData,
		resetForm,
		isDisabled,
		handelBusiness,
		handleAdd
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep().el-autocomplete {
		width: 100%;
	}

	.delIcon {
		margin: 1% 0 0 0.5%;
		position: absolute;
		cursor: pointer;
	}
</style>
