<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>请假申请 Leave request</h2>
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
								<td class="table-cell">
									<div class="static-content-item">姓名</div>
								</td>
								<td><el-input type="text" clearable v-model="currentUser.name" disabled></el-input></td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">请假类型</div>
								</td>
								<td>
									<el-select v-model="formData.applyType" value-key="id" @change="setJiaType">
										<el-option
											v-for="item in jiaDictionary"
											:key="item.id"
											:label="item.label"
											:value="item.id"
										></el-option>
									</el-select>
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
										v-model="formData.applyBeginTime"
										placeholder="选择日期"
										format="YYYY-MM-DD"
										style="width: 100%"
										size="small"
										value-format="YYYY-MM-DD"
									>
									</el-date-picker>
									<el-select v-model="beginTime">
										<el-option value="am" label="上午"></el-option>
										<el-option value="pm" label="下午"></el-option>
									</el-select>
								</td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">结束时间</div>
								</td>
								<td colspan="12" style="display: flex">
									<el-date-picker
										:disabled="!isAdd"
										class="time-picker"
										type="date"
										v-model="formData.applyEndTime"
										placeholder="选择日期"
										format="YYYY-MM-DD"
										style="width: 100%"
										size="small"
										value-format="YYYY-MM-DD"
									>
									</el-date-picker>
									<el-select v-model="endTime">
										<el-option value="am" label="上午"></el-option>
										<el-option value="pm" label="下午"></el-option>
									</el-select>
								</td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">请假事由</div>
								</td>
								<td colspan="12">
									<el-input type="text" clearable v-model="formData.applyReason" :disabled="!isAdd"></el-input>
								</td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">图片</div>
								</td>
								<td colspan="12">
									<XnNewUpload  v-model="formData.attachments" ref="Upload" :disabled="isDisabled"></XnNewUpload >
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
	import { generalUserid, specificArray } from '@/utils/hrConstants'
	import userSelectorPlus from '@/components/TwicePack/personSelect.vue'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'

	//添加审核人员
	const userDictionary = tool.data.get('userDictionary')
	const directorIdArray = tool.data.get('directorIdArray')
	const currentUser = tool.data.get('USER_INFO')

	function getCallBack(val) {
		formData.value.auditorId = val.id
		formData.value.auditor = val.name
	}
	//部门字典
	const deptDictionary = ref(tool.data.get('alldeptDictionary'))
	const jiaDictionary = [
		{
			id: 1,
			label: '事假',
			type: 'half'
		},
		{
			id: 2,
			label: '调休',
			type: 'half'
		},
		{
			id: 3,
			label: '年假',
			type: 'half'
		},
		{
			id: 4,
			label: '病假',
			type: 'half'
		}
	]
	const setJiaType = (item) => {
		console.log('setJiaType', item)
	}
	const beginTime = ref('am')
	const endTime = ref('pm')
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({
		applyUserId: currentUser.id,
		applyUserName: currentUser.name,
		applyType: '',
		applyReason: ''
	})

	const Upload = ref()
	// 设置文件
	function setAttach(obj) {
		formData.value.attachments = obj
	}

	async function getDetail(id) {
		let infoRet = await userHolidayApi.detail({ id })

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
				console.log('watch', props.isDisabled, formData.value)
				if (props.isDisabled?.actionType == 'add') {
					formData.value = {}
				}
			})
		},
		{ deep: true, immediate: true }
	)
	const emit = defineEmits({ onBack: null })

	// 提交流程
	async function handleAdd() {
		// try {
		// } catch (error) {
		// 	return
		// }
		// const ret = await userHolidayApi .add(formData.value)
		// if (ret.code == 200) {
		// 	emit('onBack', true)
		// 	Swall('success', '保存成功')
		// }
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
				? await userHolidayApi.edit(formData.value)
				: await userHolidayApi.add(formData.value)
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
				let arr = ['applyType', 'applyBeginTime', 'applyEndTime']
				// formData.value.isLeader = directorIdArray.includes(currentUser.id) ? '1' : '0'

				if (directorIdArray.includes(currentUser.id) || generalUserid == currentUser.id) {
					formData.value.userTitle = 'supervisor'
				} else {
					formData.value.userTitle = 'staff'
					// '殷伟哲', '宋光', '李黎', '毛定华', '严驰', '韩明旭', '刘进军'
					formData.value.isSpecific = specificArray.includes(currentUser.id) ? '1' : '0'
				}

				if (isAdd.value) {
					if (formData.value.userTitle == 'staff' && formData.value.isSpecific == '0') {
						if (formData.value.isSpecific == '0') {
							formData.value.auditorId = userDictionary[currentUser.id].firstOrgLeaderId
						}
					}
				}

				tool.checkRequired(arr, formData.value)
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
</style>
