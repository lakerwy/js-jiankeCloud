<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>员工季度目标评分</h2>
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
									<div class="static-content-item">关联目标</div>
								</td>
								<td colspan="7">
									<el-select disabled v-model="formData.season" placeholder="" @change="getTaskInfo">
										<el-option
											v-for="item in seasonOptions"
											:key="item.value"
											:label="item.label"
											:value="item.value"
										></el-option>
									</el-select>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">考核人</div>
								</td>
								<td colspan="4">
									<el-input disabled type="text" clearable v-model="formData.userName"> </el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">部门</div>
								</td>
								<td colspan="2">
									<el-input disabled type="text" clearable v-model="formData.orgName"></el-input>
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
									<el-select filterable v-model="formData.reviewedUserId" @change="setReviewedUser" placeholder="">
										<el-option
											v-for="item in userDictionary"
											:key="item.id"
											:label="item.name + '—' + item.firstOrgName"
											:value="item.id"
										></el-option>
									</el-select>
								</JkFormItem>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>关键事项评估（80%） Recruitment Details</h4>
				<div>
					<newTaskForm
						:disabled="isDisabled"
						:isApproval="isApproval"
						:actionType="'评分'"
						v-model="formData.paramList"
						ref="newTaskRef"
					></newTaskForm>
				</div>
				<h4 class="mt-3">综合能力评估（20%） Recruitment Details</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell" colspan="1" style="line-height: 38px">
									<div class="static-content-item">评价指标</div>
								</td>
								<td class="table-cell" colspan="5" style="width: 350px">
									<div class="static-content-item">行为描述</div>
								</td>
								<td class="table-cell" colspan="1">
									<div class="static-content-item">权重(%)</div>
								</td>
								<td class="table-cell" colspan="1" style="width: 100px">
									<div class="static-content-item red">自评(10)</div>
								</td>
								<td class="table-cell" colspan="1" style="width: 100px">
									<div class="static-content-item" :class="!isApproval ? 'red' : ''">评分(10)</div>
								</td>
							</tr>
							<template v-for="item in comprehensiveArray">
								<tr>
									<td colspan="1" style="text-align: center">
										{{ item.evaluating }}
									</td>
									<td colspan="5">
										<div v-html="item.description" style="text-align: left; margin: 3px 0 3px 10px"></div>
									</td>
									<td colspan="1" style="text-align: center">
										{{ item.weight }}
									</td>
									<td colspan="1" style="text-align: center">
										<a-input-number
											required
											:disabled="isDisabled"
											:max="10"
											:min="0"
											:precision="1"
											:controls="false"
											v-model:value="item.self"
											placeholder="请填写"
										/>
									</td>

									<td colspan="1" style="text-align: center">
										<a-input-number
											:disabled="isApproval"
											:max="10"
											:min="0"
											:precision="1"
											:controls="false"
											v-model:value="item.score"
										/>
									</td>
								</tr>
							</template>
							<tr>
								<td colspan="1" style="text-align: center; line-height: 38px">合计</td>
								<td colspan="5" style="text-align: center"></td>
								<td colspan="1" style="text-align: center">{{ formData.empExpressionRateTotal }}</td>
								<td colspan="1" style="text-align: center">{{ formData.empExpressionSelfScore }}</td>
								<td colspan="1" style="text-align: center">{{ formData.empExpressionScore }}</td>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>季度小结 Quarterly Summary</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<JkFormItem label="总结" required>
									<el-input
										type="textarea"
										:autosize="{ minRows: 3 }"
										clearable
										v-model="formData.memo"
										placeholder="请填写"
									>
									</el-input>
								</JkFormItem>
							</tr>
						</tbody>
					</table>
				</div>

				<h4>负责人审核 Quarterly Rating</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<JkFormItem label="总分(100)" :required="!isApproval">
									<el-form>
										<el-input size="large" disabled placeholder="自动计算" v-model="formData.empSeasonScore"></el-input>
									</el-form>
								</JkFormItem>
							</tr>
							<tr>
								<td>
									<div class="static-content-item">评语</div>
								</td>
								<td colspan="7">
									<el-form>
										<el-input
											size="large"
											:disabled="isApproval"
											type="textarea"
											:autosize="{ minRows: 3 }"
											v-model="formData.leaderMemo"
											placeholder="请负责人填写"
										></el-input>
									</el-form>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup name="levelStartTaskForm">
	import newTaskForm from './newTaskForm.vue'
	import tool from '@/utils/tool'
	import taskApi from '@/api/employee/taskApi'
	import performanceApi from '@/api/employee/performanceApi'
	import moment from 'moment'
	import { seasonOptions } from '@/utils/constants'
	import processApi from '@/api/flw/processApi'
	import { calcFn } from '@/utils/math.js'
	import { Swall } from '@/utils/common'
	import { setCheckAgain } from '@/views/flw/customform/employeePerformance/index'
	import { processCopy } from '@/utils/index'

	// import { indexEmployeeScore } from './index'
	const getTaskList = inject('getTaskList', null)
	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	const userDictionary = ref(tool.data.get('userDictionary'))

	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({})
	const comprehensiveArray = ref([
		{
			evaluating: '工作执行能力',
			description: `1.能够强力执行公司战略及各项政策;	<br/>2.工作响应速度快，严格按照工作计划完成任务;<br/>3.工作完成质量好，大多数情况下无纰漏;`,
			weight: 25,
			self: null,
			score: null
		},
		{
			evaluating: '团队合作能力',
			description: `1.具有团队合作精神，有知识分享的意识；<br/>2.在工作中能够与同事进行清晰的信息传递，进行有效的沟通；`,
			weight: 25,
			self: null,
			score: null
		},
		{
			evaluating: '专业知识能力',
			description: `1.能够迅速掌握在工作中该岗位必须的专业技能；<br/>2.能够运用专业知识在工作中解决发生的问题；`,
			weight: 25,
			self: null,
			score: null
		},
		{
			evaluating: '工作责任心及态度',
			description:
				'1.工作积极认真，具有主动性，能够服从上级安排的各项任务；<br/>2. 对自己的岗位表现出高度的热情和投入；<br/>3.为了达到更高质量的工作成果，愿意付出更多努力；',
			weight: 25,
			self: null,
			score: null
		}
	])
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
	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				formData.value = newVal
			}
		},
		{ deep: true, immediate: true }
	)
	watch(
		() => comprehensiveArray.value,
		(newValue, oldValue) => {
			if (comprehensiveArray.value && comprehensiveArray.value.length > 0) {
				formData.value.empExpressionSelfScore = comprehensiveArray.value.reduce((total, item) => {
					return total + calcFn.mul(Number(item.self), calcFn.divide(Number(item.weight), 100)) * 10
				}, 0)
				formData.value.empExpressionScore = comprehensiveArray.value.reduce((total, item) => {
					return total + calcFn.mul(Number(item.score), calcFn.divide(Number(item.weight), 100)) * 10
				}, 0)
				formData.value.empExpressionRateTotal = comprehensiveArray.value.reduce((total, item) => {
					return total + item.weight
				}, 0)
			}
		},
		{ deep: true, immediate: true }
	)
	nextTick(() => {
		if (!isApproval.value) {
			watch(
				() => [comprehensiveArray.value, newTaskRef.value?.empTaskScore],
				() => {
					formData.value.empSeasonScore = calcFn.add(
						calcFn.mul(Number(formData.value.empExpressionScore ?? 0), 0.2),
						calcFn.mul(Number(newTaskRef.value?.empTaskScore ?? 0), 0.8)
					)
				},
				{ deep: true }
			)
		}
	})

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
				params.empTaskJson = JSON.stringify(newTaskRef.value.taskList)
				params.empExpressionJson = JSON.stringify(comprehensiveArray.value)
				params.empTaskSelfScore = newTaskRef.value.empTaskSelfScore
				params.empTaskScore = newTaskRef.value.empTaskScore
				params.paramList = undefined
				const ret = isDisabled.value ? await performanceApi.edit(params) : await performanceApi.add(params)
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
	const isChecked = ref(false)
	async function getTaskCheck() {
		isChecked.value = false
		const ret = await performanceApi.check({
			season: formData.value.season,
			userId: formData.value.userId,
			orgId: formData.value.orgId,
			year: formData.value.year
		})
		if (ret.code == 200) {
			isChecked.value = ret.data
		}
	}
	// 自定义数据去除
	const isCheckAgain = ref(false)
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			if (!isCheckAgain.value && !isDisabled.value) {
				return setCheckAgain().then(() => {
					isCheckAgain.value = true
				})
			}
			await getTaskCheck() //校验当前员工本年本季度是否已经提交过绩效评估
			if (isChecked.value && !isDisabled.value) return Swall('error', '本年本季度已经提交过绩效评估,请不要重复填写')

			for (const item of formData.value.paramList) {
				if (!isDisabled.value) {
					if (item.complete?.length < 5) {
						Swall('error', '完成情况不能低于 5 个字')
						return
					}
					if (!item.selfScore) {
						Swall('error', '请填写完关键事项自评')
						return
					}
				}
				if (!isApproval.value) {
					if (!item.score) {
						Swall('error', '请填写完关键事项评分')
						return // 直接退出循环
					}
				}
			}

			for (const item of comprehensiveArray.value) {
				if (!isDisabled.value) {
					if (!item.self) {
						Swall('error', '请填写完综合能力自评')
						return // 直接退出循环
					}
				}

				if (!isApproval.value) {
					if (!item.score) {
						Swall('error', '请填写完综合能力评分')
						return // 直接退出循环
					}
				}
			}

			tool.checkRequired(['memo', 'reviewedUserId'], formData.value)

			if (!isApproval.value) {
				tool.checkRequired(['empSeasonScore'], formData.value)
			}
			// formData.value.indexDetailOption = indexEmployeeScore
			formData.value.comprehensiveArray = JSON.stringify(comprehensiveArray.value)

			resolve(formData.value)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}
	async function getTaskInfo() {
		const ret = await taskApi.listByUserId({
			season: formData.value.season,
			userId: formData.value.userId,
			orgId: formData.value.orgId,
			year: formData.value.year
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value.paramList = ret.data
			})
		}
	}

	// 设置审核人, 评分会用到
	function setReviewedUser(userId) {
		formData.value.reviewedUserId = userId
		formData.value.reviewedUserName = userDictionary.value[userId]?.name
		formData.value.assesUserId = userId
		formData.value.assesUserName = userDictionary.value[userId]?.name
	}
	onBeforeMount(() => {
		getTaskCheck()
		nextTick(async () => {
			if (!isDisabled.value && props.rowData?.userId) {
				formData.value.year = props.rowData.year
				formData.value.userId = props.rowData.userId
				formData.value.userName = props.rowData.userName
				formData.value.orgId = props.rowData.orgId
				formData.value.reviewedUserId = userInfo.value.firstOrgLeaderId
				formData.value.reviewedUserName = userInfo.value.firstOrgLeaderName
				formData.value.assesUserId = userInfo.value.firstOrgLeaderId
				formData.value.assesUserName = userInfo.value.firstOrgLeaderName

				formData.value.orgName = props.rowData.orgName
				formData.value.season = Number(props.rowData.season)
				await getTaskInfo()
			}
			if (formData.value.comprehensiveArray && formData.value.comprehensiveArray.length > 0) {
				comprehensiveArray.value = [...formData.value.comprehensiveArray]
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
