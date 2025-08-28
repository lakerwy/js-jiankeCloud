<template>
	<JkFormArea type="flow" title="人员面试入职流程" :formData="formData" :disabled="isDisabled">
		<h4>基本信息</h4>
		<JkForm>
			<tr>
				<JkFormItem required label="应聘部门">
					<el-select placeholder="" clearable filterable v-model="formData.needDept" value-key="id" @change="setItems">
						<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem required label="应聘岗位">
					<el-input v-model="formData.applyPost"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="简历">
					<el-form disabled>
						<XnNewUpload v-model="formData.resumeAttach"></XnNewUpload>
					</el-form>
				</JkFormItem>
			</tr>
			<!-- <tr>
				<JkFormItem label="面试官">
					<JkUserSelect v-model="formData.interviewerauditor"></JkUserSelect>
				</JkFormItem>
			</tr> -->
			<tr>
				<JkFormItem label="部门审批人">
					<JkUserSelect v-model="formData.deptAuditorauditor"></JkUserSelect>
				</JkFormItem>
			</tr>
		</JkForm>
		<el-card shadow="hover">
			<div>
				<ApplicationForm ref="ApplicationFormRef" v-model="formData"></ApplicationForm>
			</div>
		</el-card>

		<el-form class="mt-5" :disabled="isCurrentActivityName('部门审批人') || isDisabled">
			<h4>匹配岗位说明书任职资格要求</h4>
			<JkForm>
				<tr>
					<JkFormItem label="学历">
						<el-radio-group v-model="formData.educationLevel" size="small">
							<el-radio label="具备或超出要求"> </el-radio>
							<el-radio label="低一级"> </el-radio>
							<el-radio label="低两级"> </el-radio>
						</el-radio-group>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="专业">
						<el-radio-group v-model="formData.degreeLevel" size="small">
							<el-radio label="对口"> </el-radio>
							<el-radio label="相关"> </el-radio>
							<el-radio label="不对口"> </el-radio>
						</el-radio-group>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="职业资格">
						<el-radio-group v-model="formData.practiceQualificationLevel" size="small">
							<el-radio label="具备或超出要求"> </el-radio>
							<el-radio label="具备，但级别不够"> </el-radio>
							<el-radio label="无"> </el-radio>
						</el-radio-group>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="工作经验">
						<el-radio-group v-model="formData.experienceLevel" size="small">
							<el-radio label="达到或超出要求"> </el-radio>
							<el-radio label="有，尚未达到"> </el-radio>
							<el-radio label="无相关岗位经验"> </el-radio>
						</el-radio-group>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="素质能力">
						<el-radio-group v-model="formData.abilityLevel" size="small">
							<el-radio label="大部分(80%以上)"> </el-radio>
							<el-radio label="部分达到(60%-79%)"> </el-radio>
							<el-radio label="较少具备(低于60%)"> </el-radio>
						</el-radio-group>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="执业资格证书核查">
						<XnNewUpload v-model="formData.backgroundReport"></XnNewUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="学历验证">
						<XnNewUpload v-model="formData.educationReport"></XnNewUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="收入证明">
						<XnNewUpload v-model="formData.incomeReport"></XnNewUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="其他附件">
						<XnNewUpload v-model="formData.otherAttach"></XnNewUpload>
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>建议薪酬</h4>
			<JkForm>
				<tr>
					<JkFormItem label="试用期薪资(月薪)">
						<el-input placeholder="" v-model="formData.trialSalary"> <template #suffix> 元/月</template></el-input>
					</JkFormItem>
					<JkFormItem label="试用期绩效">
						<el-input placeholder="" v-model="formData.contractPerformance"
							><template #suffix> 元/月</template></el-input
						>
					</JkFormItem>
					<JkFormItem label="社保缴纳基数">
						<el-input placeholder="" v-model="formData.socialSecurityBase"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="转正薪资(月薪)">
						<el-input placeholder="" v-model="formData.transferSalary"><template #suffix> 元/月</template></el-input>
					</JkFormItem>
					<JkFormItem label="转正绩效">
						<el-input placeholder="" v-model="formData.transferPerformance"
							><template #suffix> 元/月</template></el-input
						>
					</JkFormItem>
					<JkFormItem label="公积金基数">
						<el-input placeholder="" v-model="formData.fundBase"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="试用期限(月)">
						<el-input placeholder="" v-model="formData.trialPeriod"></el-input>
					</JkFormItem>
					<JkFormItem label="综合年薪(万元/年)">
						<el-input placeholder="" v-model="formData.yearSalary"></el-input>
					</JkFormItem>
					<JkFormItem label="其他(如注册补贴)"
						><el-input placeholder="" v-model="formData.otherCompensation"></el-input
					></JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="拟入职日期"><el-input placeholder="" v-model="formData.joinDate"></el-input></JkFormItem>
				</tr>
			</JkForm>
			<!-- <h4>董事长意见</h4>
			<JkForm>
				<tr>
					<JkFormItem label="结果">
						<el-radio-group v-model="formData.bossResult" size="small">
							<el-radio label="同意录用"> </el-radio>
							<el-radio label="存档储备"> </el-radio>
							<el-radio label="不予考虑"> </el-radio>
						</el-radio-group>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="意见">
						<el-input
							placeholder=""
							type="textarea"
							:autosize="{ minRows: 3 }"
							v-model="formData.bossOpinion"
						></el-input>
					</JkFormItem>
				</tr>
			</JkForm> -->
		</el-form>
	</JkFormArea>
</template>

<script setup>
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import ApplicationForm from './components/ApplicationForm.vue'
	import socialResumeApi from '@/api/hr/social/socialResumeApi'
	import { ElLoading } from 'element-plus'
	import socialInterviewApi from '@/api/hr/social/socialInterviewApi'
	import { handelUpload } from '@/api/upload'
	import { indexEmployeeEntry } from './appraisal'
	import { processCopy } from '@/utils/index'
	
	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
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
	const { snowflake, initData, getData, formRef, resetForm, isDisabled, isDisabledObj } = useFlwCreate(props, submitApi)
	const formData = ref({})
	const formDataFmt = ref({})
	const ApplicationFormRef = ref(null)

	watch(
		() => props.value,
		(newVal, oldVal) => {
			nextTick(() => {
				formData.value = tool.serializeOrDeserialize(
					{
						...newVal
					},
					false
				)
			})
		},
		{ deep: true, immediate: true }
	)
	const rules = [
		{
			label: '应聘部门',
			prop: 'needDept'
		},
		{
			label: '应聘岗位',
			prop: 'applyPost'
		}
	]
	/*-------------业务代码开始-------------*/
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			if (!isDisabled.value) {
				const loading = ElLoading.service({
					lock: true,
					text: '截图中',
					background: 'rgba(0, 0, 0, 0.7)'
				})
				const fd = await tool.uploadImgageByDiv(ApplicationFormRef.value.formRef, '人员信息')
				const ret = await handelUpload(fd)
				if (ret.code === 200) {
					formData.value.imgInfo = ret.data[0].fileId
				}
				loading.close()
			}
			formDataFmt.value = {
				...formData.value
			}
			// formDataFmt.value.interviewerauditorId = formData.value.interviewerauditor?.map((v) => v.id).join(',')
			formDataFmt.value.deptAuditorauditorId = formData.value.deptAuditorauditor?.map((v) => v.id).join(',')
			formDataFmt.value.indexDetailOption = indexEmployeeEntry
			resolve(
				tool.serializeOrDeserialize({
					...formDataFmt.value
				})
			)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			let formTemp = {
				...formDataFmt.value
			}
			const ret = isDisabled.value
				? await socialInterviewApi.edit(tool.serializeOrDeserialize(formTemp))
				: await socialInterviewApi.add(tool.serializeOrDeserialize(formTemp))
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	async function getDetail(id) {
		const ret = await socialResumeApi.detail({ id })
		if (ret.code == 200) {
			formData.value = {
				...ret.data,
				...formData.value,
				hrSocialResumeId: ret.data.id,
				eduJson: ret.data.eduJson == '[{}]' ? [] : JSON.parse(ret.data.eduJson),
				workJson: ret.data.workJson == '[{}]' ? [] : JSON.parse(ret.data.workJson),
				relativeJson: ret.data.relativeJson == '[{}]' ? [] : JSON.parse(ret.data.relativeJson)
			}
		}
	}

	function setItems(item) {
		nextTick(() => {
			formData.value.needDeptId = item.id
			formData.value.needDept = item.name
		})
	}
	/*-------------业务代码结束-------------*/

	onBeforeMount(() => {
		nextTick(() => {
			if (props.rowData && props.rowData.id != 'row') {
				formData.value.rowDataId = props.rowData.id
			}
			getDetail(formData.value.rowDataId)
		})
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
</style>
