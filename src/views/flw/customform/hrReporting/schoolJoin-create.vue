<template>
	<JkFormArea type="flow" title="校招人员面试入职流程" :formData="formData" :disabled="isDisabled">
		<h4>基本信息</h4>
		<JkForm>
			<tr>
				<JkFormItem required label="应聘部门">
					<el-select placeholder="" clearable filterable v-model="formData.dept" value-key="id" @change="setItems">
						<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="岗位类别">
					<el-input v-model="formData.postType" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="简历">
					<el-form disabled>
						<XnNewUpload v-model="formData.resumeAttach"></XnNewUpload>
					</el-form>
				</JkFormItem>
			</tr>
		</JkForm>
		<el-card shadow="hover">
			<div>
				<SchoolForm ref="SchoolFormRef" v-model="formData"></SchoolForm>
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
					<JkFormItem label="学习成绩">
						<el-radio-group v-model="formData.academicPerformance" size="small">
							<el-radio label="优秀（班级/年级前20%）"> </el-radio>
							<el-radio label="良好（班级/年级前50%）"> </el-radio>
							<el-radio label="一般（及格）"> </el-radio>
						</el-radio-group>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="实践经验">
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
			</JkForm>

			<h4>建议薪酬</h4>
			<JkForm>
				<tr>
					<JkFormItem label="试用期固定薪资(月薪)">
						<el-input placeholder="" v-model="formData.trialSalary"> <template #suffix> 元/月</template></el-input>
					</JkFormItem>
					<JkFormItem label="试用期限">
						<el-input placeholder="" v-model="formData.trialMonth"><template #suffix> 月</template></el-input>
					</JkFormItem>
					<JkFormItem label="社保缴纳基数">
						<el-input placeholder="" v-model="formData.socialSecurityBase"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="转正薪资(月薪)">
						<el-input placeholder="" v-model="formData.transferSalary"><template #suffix> 元/月</template></el-input>
					</JkFormItem>

					<JkFormItem label="公积金基数">
						<el-input placeholder="" v-model="formData.fundBase"></el-input>
					</JkFormItem>
					<JkFormItem label="其他（如注册补贴）">
						<el-input placeholder="" v-model="formData.transferOther"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="拟入职日期"><el-input placeholder="" v-model="formData.joinDate"></el-input></JkFormItem>
				</tr>
			</JkForm>
		</el-form>
	</JkFormArea>
</template>

<script setup>
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import SchoolForm from './components/SchoolForm.vue'
	import { ElLoading } from 'element-plus'
	import interviewApi from '@/api/hr/school/interviewApi'
	import resumeApi from '@/api/hr/school/resumeApi'
	import { handelUpload } from '@/api/upload'
	import { indexSchoolJoin } from './appraisal'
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
	const SchoolFormRef = ref(null)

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
			prop: 'dept'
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
				const fd = await tool.uploadImgageByDiv(SchoolFormRef.value.formRef, '人员信息')
				const ret = await handelUpload(fd)
				if (ret.code === 200) {
					formData.value.imgInfo = ret.data[0].fileId
				}
				loading.close()
			}
			formDataFmt.value = {
				...formData.value
			}

			formDataFmt.value.indexDetailOption = indexSchoolJoin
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
				? await interviewApi.edit(tool.serializeOrDeserialize(formTemp))
				: await interviewApi.add(tool.serializeOrDeserialize(formTemp))
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	async function getDetail(id) {
		const ret = await resumeApi.detail({ id })
		if (ret.code == 200) {
			formData.value = {
				...ret.data,
				...formData.value,
				resumeId: ret.data.id,
				eduJson: ret.data.eduJson == '[{}]' ? [] : JSON.parse(ret.data.eduJson),
				workJson: ret.data.workJson == '[{}]' ? [] : JSON.parse(ret.data.workJson),
				relativeJson: ret.data.relativeJson == '[{}]' ? [] : JSON.parse(ret.data.relativeJson)
			}
		}
	}

	function setItems(item) {
		nextTick(() => {
			formData.value.dept = item.name
			formData.value.deptId = item.id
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
