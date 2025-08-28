<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>员工季度目标填报</h2>
				<div>
					<p style="margin-top: 25px">流水号 {{ formData.sn || '--' }}</p>
				</div>
			</div>
			<div class="pra-line"></div>
			<h4>基本信息 Basic Information</h4>
			<el-form ref="vForm" label-position="top" label-width="80px" size="large" :disabled="isDisabled">
				<!-- rowspan="1" colspan="1" -->

				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">考核人</div>
								</td>
								<td colspan="2">
									<el-input disabled type="text" clearable v-model="formData.userName"> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">部门</div>
								</td>
								<td colspan="2">
									<el-input disabled type="text" clearable v-model="formData.firstOrgName"> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">职位</div>
								</td>
								<td colspan="2">
									<el-input disabled type="text" clearable v-model="formData.positionName"> </el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">入职日期</div>
								</td>
								<td colspan="2">
									<el-input disabled type="text" clearable v-model="formData.entryDate"> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">年度</div>
								</td>
								<td colspan="2">
									<el-date-picker
										type="year"
										placeholder="请选择日期"
										v-model="formData.year"
										value-format="YYYY"
									></el-date-picker>
								</td>
								<td class="table-cell">
									<div class="static-content-item">季度</div>
								</td>
								<td colspan="2">
									<el-select
										v-model="formData.seasonLable"
										placeholder=""
										@change="
											(item) => {
												formData.seasonLable = item.label
												formData.season = item.value
											}
										"
									>
										<el-option
											v-for="item in seasonOptions"
											:key="item.value"
											:label="item.label"
											:value="item"
										></el-option>
									</el-select>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>设置审核人 (默认为部门负责人，可手动修改为直属上级)</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<JkFormItem label="审核人" required>
									<el-select filterable v-model="formData.reviewedUserId" placeholder="">
										<el-option
											v-for="item in userDictionary"
											:key="item.id"
											:label="item.name + '—' + (item.name == '孟成' ? '科学发展研究院/' : '') + item.firstOrgName"
											:value="item.id"
										></el-option>
									</el-select>
								</JkFormItem>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>任务明细 Recruitment Details (建议控制在8条以内)</h4>
				<div>
					<newTaskForm
						:disabled="isDisabled"
						:actionType="'目标'"
						v-model="formData.paramList"
						ref="newTaskRef"
					></newTaskForm>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup name="levelStartTaskForm">
	import newTaskForm from './newTaskForm.vue'
	import tool from '@/utils/tool'
	import taskApi from '@/api/employee/taskApi'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import processApi from '@/api/flw/processApi'
	import { seasonOptions } from '@/utils/constants'
	import { indexEmployeeObjective, setCheckAgain } from './index'
	import { processCopy } from '@/utils/index'

	// 用户字典
	const getTaskList = inject('getTaskList', null)
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	const userDictionary = ref(tool.data.get('userDictionary'))
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({})
	// ------------------------------------------------------业务固定模板结束-------------------------------------------------------
	// ------------------------------------------------------流程固定模板开始-------------------------------------------------------
	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
		},
		disabled: {
			type: Boolean,
			default: () => false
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
	const newTaskRef = ref()
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				formData.value = newVal
			}
		},
		{ deep: true, immediate: true }
	)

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
			try {
				let params = { ...formData.value }
				params.processInstanceId = value
				const ret = isDisabled.value ? await taskApi.flwEdit(params) : await taskApi.flwAdd(params)
				if (ret.code == 200) {
					if (getTaskList) {
						getTaskList()
					}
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
	// 数据提交，此方法提供给工作流界面使用
	const getData = (isDraft) => {
		return new Promise((resolve, reject) => {
			try {
				submitApi(isDraft).then((value) => {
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
	const isCheckAgain = ref(false)
	const submitApi = (isDraft) => {
		return new Promise(async (resolve, reject) => {
			if (!formData.value.reviewedUserId) {
				Swall('error', '请选择审核人')
				reject()
			}
			if (!isCheckAgain.value && !isDisabled.value) {
				return setCheckAgain().then(() => {
					isCheckAgain.value = true
				})
			}
			if (!isDraft) {
				const isValid = newTaskRef.value.taskList.every((v) => {
					return v != ''
				})
				if (!isValid || newTaskRef.value.taskList.length == 0) {
					Swall('error', '请补全所有任务信息')
					reject()
				}
				if (newTaskRef.value.totalRate != 100) {
					Swall('error', '权重需要相加等于100')
					reject()
				}
				if (!isDisabled.value) {
					const ret = await taskApi.check({
						season: formData.value.season,
						userId: formData.value.userId,
						orgId: formData.value.orgId,
						year: formData.value.year
					})
					if (ret.code == 200 && ret.data) {
						Swall('error', '当前季度已经提交过目标啦！')
						reject()
					}
					if (ret.code != 200) {
						Swall('error', ret.msg)
						reject()
					}
				}
			}
			formData.value.indexDetailOption = indexEmployeeObjective
			formData.value.paramList = newTaskRef.value.taskList
			resolve(formData.value)
		})
	}
	let nextQuarterTime = moment().add(2, 'months')
	function getCurrentQuarter() {
		// let currentDate = new Date()
		// let currentMonth = currentDate.getMonth() + 1 // 月份从0开始，需要加1
		let currentMonth = nextQuarterTime.format('MM')
		if (currentMonth >= 1 && currentMonth <= 3) {
			return {
				lable: '第一季度',
				value: 1
			}
		} else if (currentMonth >= 4 && currentMonth <= 6) {
			return {
				lable: '第二季度',
				value: 2
			}
		} else if (currentMonth >= 7 && currentMonth <= 9) {
			return {
				lable: '第三季度',
				value: 3
			}
		} else if (currentMonth >= 10 && currentMonth <= 12) {
			return {
				lable: '第四季度',
				value: 4
			}
		}
	}
	onBeforeMount(() => {
		nextTick(() => {
			if (!isDisabled.value) {
				const { lable, value } = getCurrentQuarter()
				formData.value.year = nextQuarterTime.format('YYYY')
				formData.value.userId = userInfo.value.id
				formData.value.userName = userInfo.value.name
				formData.value.orgId = userInfo.value.orgId
				formData.value.reviewedUserId = formData.value.reviewedUserId
					? formData.value.reviewedUserId
					: userInfo.value.firstOrgLeaderId
				formData.value.firstOrgName = userInfo.value.firstOrgName
				if (!formData.value.season) formData.value.season = value
				if (!formData.value.seasonLable) formData.value.seasonLable = lable
				formData.value.positionName = userInfo.value.positionName
				formData.value.entryDate = userInfo.value.entryDate
			}
		})
	})
	defineExpose({
		initData,
		getData,
		formData,
		resetForm,
		isDisabled,
		handelBusiness,
		newTaskRef
	})
	// ------------------------------------------------------流程固定模板结束-------------------------------------------------------
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.top-area {
		margin-right: 100px;
		margin-top: 20px;
	}
</style>
