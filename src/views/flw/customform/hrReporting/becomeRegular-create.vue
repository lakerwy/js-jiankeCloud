<template>
	<JkFormArea type="flow" title="试用期转正考核" :formData="formData" :disabled="isDisabled">
		<h4>基本信息 Basic Information</h4>
		<JkForm>
			<tr>
				<JkFormItem label="试用人员" required>
					<el-select clearable v-model="formPerson.name" filterable value-key="id" @change="setPersonItems">
						<el-option v-for="item in personDictionary" :key="item.id" :label="item.name" :value="item"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="部门">
					<el-input type="text" clearable v-model="formPerson.dept" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="考核责任表流水号">
					<!--					<el-input type="text" clearable v-model="formPerson.sn"></el-input>-->
					<div class="text-blue-400 cursor-pointer text-center" @click="toDetail(formPerson.processInstanceId)">
						{{ formPerson.sn }}
					</div>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="职务">
					<el-input type="text" clearable v-model="formPerson.duty" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="入职时间">
					<el-input type="text" clearable v-model="formPerson.hireDate" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="转正时间">
					<el-input type="text" clearable v-model="formPerson.positiveTime" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="毕业学校">
					<el-input type="text" clearable v-model="formPerson.graduateSchool" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="最高学历">
					<el-input type="text" clearable v-model="formPerson.highestEducation" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="专业">
					<el-input type="text" clearable v-model="formPerson.major" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="毕业时间" required>
					<el-date-picker
						type="date"
						v-model="formData.graduateDate"
						placeholder="选择日期"
						size="large"
						class="time-picker"
						style="width: 100%"
						value-format="YYYY-MM-DD"
					></el-date-picker>
				</JkFormItem>
				<JkFormItem label="最高职称" required>
					<el-input type="text" clearable v-model="formData.highTitleLever"></el-input>
				</JkFormItem>
				<JkFormItem label="考核类型" required>
					<el-select placeholder="" clearable filterable v-model="formData.type">
						<el-option value="设计人员"></el-option>
						<el-option value="其他人员"></el-option>
						<el-option value="市场部人员"></el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="注册证书" colspan="2" required>
					<el-input type="text" clearable v-model="formData.certNo"></el-input>
				</JkFormItem>
				<JkFormItem label="申请人类型" colspan="5">
					<el-input type="text" clearable v-model="formPerson.applyType" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="审核人">
					<JkUserSelect v-model="formData.auditor"></JkUserSelect>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="分管领导">
					<JkUserSelect v-model="formData.deputyAuditor"></JkUserSelect>
				</JkFormItem>
			</tr>
		</JkForm>
		<el-form :disabled="isDisabled && !isGoal">
			<h4>试用期责任得分（70%）</h4>
			<el-table
				:data="formData.pointScoreJson"
				border
				class="tableArea mb-4"
				size="small"
				:header-cell-style="{ 'text-align': 'center' }"
				show-summary
				:summary-method="
					(v) => {
						return tool.getSummaries(v, ['weight', 'mark'])
					}
				"
			>
				<el-table-column label="序号" type="index" width="70" align="center" fixed></el-table-column>
				<el-table-column align="center" label="考核指标/重点工作" prop="title" width="200"></el-table-column>
				<el-table-column align="center" label="目标" prop="goal"></el-table-column>
				<el-table-column
					align="center"
					label="目标完成情况"
					prop="finish"
					:labelClassName="isGoal ? 'labelRequired' : ''"
				>
					<template #default="scope">
						<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="scope.row.finish"></el-input>
					</template>
				</el-table-column>
				<el-table-column align="center" label="权重（%）" prop="weight"></el-table-column>
				<el-table-column align="center" label="评分（10）" prop="mark" :labelClassName="isGoal ? 'labelRequired' : ''">
					<template #default="scope">
						<el-input-number :max="10" :min="0" :controls="false" v-model="scope.row.mark"></el-input-number>
					</template>
				</el-table-column>
			</el-table>
			<h4>综合素质得分（30%）</h4>
			<el-table
				:data="formData.zhszScoreJson"
				border
				size="small"
				class="tableArea mb-4"
				:header-cell-style="{ 'text-align': 'center' }"
				show-summary
			>
				<el-table-column label="序号" type="index" width="70" align="center" fixed></el-table-column>
				<el-table-column align="center" label="考核项目" prop="title" width="200"></el-table-column>
				<el-table-column align="center" label="考核标准" prop="goal"></el-table-column>
				<el-table-column align="center" label="权重（%）" width="110" prop="weight"> </el-table-column>
				<el-table-column
					align="center"
					label="评分（10）"
					prop="mark"
					width="180"
					:labelClassName="isGoal ? 'labelRequired' : ''"
				>
					<template #default="scope">
						<el-input-number
							:precision="2"
							:max="10"
							:min="0"
							:controls="false"
							v-model="scope.row.mark"
						></el-input-number>
						<!--					<el-rate v-model="scope.row.mark" show-score allow-half score-template=" {value}" />-->
					</template>
				</el-table-column>
			</el-table>
			<h4>试用期部门转正意见</h4>
			<JkForm>
				<tr>
					<JkFormItem label="试用期责任得分 （70%）">
						<el-input type="text" clearable v-model="formData.syzrScore" disabled></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="综合素质得分（占30%）">
						<el-input type="text" clearable v-model="formData.zhszScore" disabled></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="总分（100）">
						<el-input type="text" clearable v-model="formData.totalScore" disabled></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="优点" :required="isGoal">
						<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.advantage"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="不足" :required="isGoal">
						<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.insufficient"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="工作改进建议" :required="isGoal">
						<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.workSuggestion"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="考核评定结果" :required="isGoal">
						<el-radio-group v-model="formData.khResult" size="default">
							<el-radio v-for="(item, index) in radioOption" :key="index" :label="item.value">{{
								item.value
							}}</el-radio>
						</el-radio-group>
					</JkFormItem>
				</tr>
			</JkForm>
		</el-form>
		<h4>人力资源中心意见</h4>
		<el-form :disabled="!isShowAttach">
			<JkForm>
				<tr>
					<JkFormItem label="意见内容" :required="isShowAttach">
						<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.content"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="试用期薪资" :required="isShowAttach">
						<el-input type="text" clearable v-model="formData.tryPay"></el-input>
					</JkFormItem>
					<JkFormItem label="转正后薪资" :required="isShowAttach">
						<el-input type="text" clearable v-model="formData.turnPay"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="试用期职级" :required="isShowAttach">
						<el-input type="text" clearable v-model="formData.tryLevel"></el-input>
					</JkFormItem>
					<JkFormItem label="转正后职级" :required="isShowAttach">
						<el-input type="text" clearable v-model="formData.turnLevel"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="转正考察审批附件" :required="isShowAttach">
						<XnNewUpload v-model="formData.khspAttach"></XnNewUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="备注">
						<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.memo"></el-input>
					</JkFormItem>
				</tr>
			</JkForm>
		</el-form>
		<ProcessDetail ref="processDetailRef" />
	</JkFormArea>
</template>

<script setup>
	import personnelApi from '@/api/hr/personnelApi'
	import appraisalApi from '@/api/hr/appraisalApi'
	import becomeRegularApi from '@/api/hr/becomeRegularApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import moment from 'moment'
	import { ElMessage } from 'element-plus'
	import { becomeBasicOption, becomeDeptOption, becomeHrOption, indexProbationAssessment } from './appraisal'
	import { processCopy } from '@/utils/index'
	
	const processDetailRef = ref()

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
	const radioOption = [
		{ label: 1, value: '提前转正 （95分以上,提前一个月转正）' },
		{ label: 2, value: '正常转正 （60分~95分,含60分和95分）' },
		{ label: 3, value: '延期转正 （50分~60分,含50分,延期试用一个月）' },
		{ label: 4, value: '换岗试用 （50分~60分,含50分,换岗试用一个月,视具体情况而定）' },
		{ label: 5, value: '解除劳动关系 （50分以下）' }
	]
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	const setTableData = () => [
		{ id: 1, title: '知识全面性', goal: '相对于工作岗位，知识全面、结构合理', weight: 10 },
		{ id: 2, title: '工作技巧性', goal: '有相当的工作技巧，能稳妥的完成工作任务', weight: 10 },
		{ id: 3, title: '理解、领悟能力', goal: '能正确理解上级指示及工作任务的目的和要求', weight: 10 },
		{ id: 4, title: '实施、执行能力', goal: '能按照工作要求保质保期的完成工作任务', weight: 10 },
		{ id: 5, title: '组织纪律性', goal: '能遵守公司工作纪律及规章制度，服从上级指挥', weight: 10 },
		{ id: 6, title: '积极主动性', goal: '能积极主动的开展工作，不等不靠', weight: 10 },
		{ id: 7, title: '工作责任心', goal: '有很强的工作责任心，勇于承担责任', weight: 10 },
		{ id: 8, title: '工作协调性', goal: '能协调配合同事开展工作，团队意识良好', weight: 10 },
		{ id: 9, title: '主动学习意识', goal: '能积极主动的学习与工作相关知识，并运用到实际工作中', weight: 10 },
		{ id: 10, title: '创新意识', goal: '有强烈的创新意识，工作中能举一反三', weight: 10 }
	]
	const formData = ref({
		zhszScoreJson: setTableData()
	})
	// 用户字典
	const userInfo = ref(tool.data.get('USER_INFO'))
	const isDepartHr = userInfo.value.firstOrgName !== '人力资源中心'
	/*--isGoal,isShowAttach验证是否该节点审批人--*/
	const isGoal = ref(false)
	const isShowAttach = ref(false)
	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	function setIsDisabled(val) {
		try {
			isGoal.value =
				isCurrentActivityName('部门负责人') ||
				(isCurrentActivityName('人力资源中心') && val !== '职员') ||
				isCurrentActivityName('分管领导')
			isShowAttach.value = isCurrentActivityName('人力资源中心')
		} catch (error) {
			console.log(error)
		}
	}
	watch(
		() => props.value,
		(newVal, oldVal) => {
			nextTick(() => {
				formData.value = {
					...newVal,
					auditorId: ''
				}
				console.log(formData.value, 'formData.value')
				if (!formData.value.zhszScoreJson || formData.value.zhszScoreJson?.length == 0) {
					formData.value.zhszScoreJson = setTableData()
				}
				if (formData.value.hrTryDutyId && formData.value.formPerson) {
					formPerson.value = { ...formData.value.formPerson }
				}
				if (formData.value.applyType) setIsDisabled(formData.value.applyType)
			})
		},
		{ deep: true, immediate: true }
	)
	const formDataFmt = ref({})
	// 调用发起流程，formDataFmt.value里面引用数据类型要转成JSON
	function submitApi() {
		return new Promise((resolve, reject) => {
			tool.checkRequired(becomeBasicOption, formData.value)
			if (isGoal.value) {
				let labelArry = [
					{ label: '目标完成情况', prop: 'finish' },
					{ label: '试用期责任得分/评分', prop: 'mark' }
				]
				for (const item of formData.value.pointScoreJson) {
					tool.checkRequired(labelArry, item)
				}
				for (const item of formData.value.zhszScoreJson) {
					tool.checkRequired([{ label: '综合素质得分/评分', prop: 'mark' }], item)
				}
				tool.checkRequired(becomeDeptOption, formData.value)
			}
			// 是否是人力资源中心，则不需要填写人力资源中心意见
			if (isShowAttach.value) {
				tool.checkRequired(becomeHrOption, formData.value)
			}
			formData.value.indexDetailOption = indexProbationAssessment
			formDataFmt.value = {
				...formData.value,
				formPerson: { ...formPerson.value }
			}
			if (formDataFmt.value.auditor?.length > 0) {
				formDataFmt.value.auditorId = formData.value.auditor.map((v) => v.id).join(',')
			}
			if (formDataFmt.value.deputyAuditor?.length > 0) {
				formDataFmt.value.deputyAuditorId = formData.value.deputyAuditor.map((v) => v.id).join(',')
			} else {
				formDataFmt.value.deputyAuditorId = ''
			}
			formDataFmt.value.flwType = 'tryTurn'
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let formTemp = tool.serializeOrDeserialize({
				...formData.value
			})
			const ret = isDisabled.value ? await becomeRegularApi.edit(formTemp) : await becomeRegularApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
					// await processApi.processEnd([{ id: value }])
					await processCopy(isDisabled.value, value)
			}
		})
	}
	/*-----获取字典及数据-----*/
	const formPerson = ref({})
	const personDictionary = ref([])
	async function getAllPerson() {
		const ret = await appraisalApi.page({
			status: '1'
		})
		if (ret.code == 200) {
			personDictionary.value = ret.data.records
		}
	}
	function setPersonItems(item) {
		nextTick(() => {
			formData.value.hrTryDutyId = item.id
			formData.value.personnelId = item.personnelId
			formData.value.applyType = item.applyType
			formData.value.userName = item.name
			formPerson.value = tool.serializeOrDeserialize(
				{
					...item,
					hireDate: item.hireDate ? moment(item.hireDate).format('YYYY-MM-DD') : item.hireDate
					// positiveTime: moment(item.optDate).format('YYYY-MM-DD')
				},
				false
			)
			formData.value.pointScoreJson = formPerson.value.pointJson
			formData.value.auditor = formPerson.value.auditor
			let formTemp = ['name', 'dept', 'duty', 'hireDate', 'positiveTime', 'graduateSchool', 'highestEducation', 'major']
			formTemp.forEach((v) => {
				formData.value[v] = formPerson.value[v]
			})
		})
	}
	function toDetail(id) {
		if (id) {
			processDetailRef.value.onOpen({ id })
		} else {
			ElMessage.warning('该立项为旧数据未经过流程，无详细信息')
		}
	}
	// 创建一个计算得分的通用函数
	function calculateScore(scoresArray, rate) {
		let temp = 0
		temp = scoresArray.reduce((total, item) => {
			let temp = item.weight && item.mark ? Number(((item.weight * item.mark * rate) / 10).toFixed(2)) : 0
			return total + temp
		}, 0)
		return temp ? Number(temp.toFixed(2)) : 0
	}
	watch(
		() => formData.value.pointScoreJson,
		(newVal, oldVal) => {
			if (newVal && newVal.length > 0) {
				formData.value.syzrScore = calculateScore(formData.value.pointScoreJson, 0.7)
			}
		},
		{ deep: true }
	)
	watch(
		() => formData.value.zhszScoreJson,
		(newVal, oldVal) => {
			if (newVal && newVal.length > 0) {
				formData.value.zhszScore = calculateScore(formData.value.zhszScoreJson, 0.3) || ''
			}
		},
		{ deep: true }
	)
	watchEffect(() => {
		if (formData.value.syzrScore && formData.value.zhszScore) {
			formData.value.totalScore = Number(
				(Number(formData.value.syzrScore) + Number(formData.value.zhszScore)).toFixed(2)
			)
		}
	})
	onBeforeMount(() => {
		getAllPerson()

		if (formData.value.hrTryDutyId && !formData.value.formPerson) {
			appraisalApi.detail({ id: formData.value.hrTryDutyId }).then((res) => {
				if (res.code == 200) formPerson.value = res.data
			})
		}
	})
	defineExpose({
		initData,
		getData,
		resetForm,
		handelBusiness,
		isDisabled
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	#printArea {
		:deep(.el-rate__text) {
			color: #ff9900;
		}
		.el-radio-group {
			height: auto !important;
			flex-direction: column !important;
			align-items: start !important;
		}
	}
	.tableArea {
		font-size: 14px;
		:deep(.el-input-number) {
			.el-input__inner {
				text-align: center !important;
			}
		}
	}
</style>
