<template>
	<JkFormArea type="flow" title="试用期考核责任" :formData="formData" :disabled="isDisabled">
		<h4>基本信息 Basic Information</h4>
		<JkForm>
			<tr>
				<JkFormItem label="试用人员" required>
					<el-select clearable v-model="formPerson.name" filterable value-key="id" @change="setPersonItems">
						<el-option v-for="item in personDictionary" :key="item.id" :label="item.name" :value="item"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="身份证号">
					<el-input type="text" clearable v-model="formPerson.idNumber" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="部门">
					<el-input type="text" clearable v-model="formPerson.dept" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="职务">
					<el-input type="text" clearable v-model="formPerson.duty" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="入职日期">
					<el-input type="text" clearable v-model="formPerson.hireDate" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="转正时间">
					<el-input type="text" clearable v-model="formPerson.positiveTime" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="试用期" colspan="2">
					<el-input type="text" clearable v-model="formPerson.trialPeriod" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="签约单位" colspan="5">
					<el-input type="text" clearable v-model="formPerson.contractUnit" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="岗位职责">
					<XnNewUpload v-model="formData.dutyAttach"></XnNewUpload>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="申请人类型" required>
					<el-radio-group v-model="formData.applyType" size="small">
						<el-radio label="职员"> </el-radio>
						<el-radio label="部门负责人"> </el-radio>
					</el-radio-group>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="审核人" :required="formData.applyType == '职员' ? true : false">
					<JkUserSelect v-model="formData.auditor"></JkUserSelect>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="分管领导">
					<JkUserSelect v-model="formData.deputyAuditor"></JkUserSelect>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>试用期目标责任</h4>
		<el-form :disabled="!isGoal">
			<JkDynamicTable
				isSaveOne
				class="tableArea"
				v-model="formData.pointJson"
				:header-cell-style="{ 'text-align': 'center' }"
			>
				<el-table-column
					label="考核指标/重点工作"
					prop="title"
					:labelClassName="isGoal ? 'labelRequired' : ''"
					width="260"
				>
					<template #default="scope">
						<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="scope.row.title"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="目标" prop="goal" :labelClassName="isGoal ? 'labelRequired' : ''">
					<template #default="scope">
						<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="scope.row.goal"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="权重（%）" prop="weight" :labelClassName="isGoal ? 'labelRequired' : ''" width="120">
					<template #default="scope">
						<el-input-number :min="1" :max="100" :controls="false" v-model="scope.row.weight"></el-input-number>
					</template>
				</el-table-column>
			</JkDynamicTable>
		</el-form>
		<!--		<h4>试用期考核责任附件</h4>-->
		<!--		<el-form :disabled="!isShowAttach">-->
		<!--			<JkForm>-->
		<!--				<tr>-->
		<!--					<JkFormItem label="下载模板">-->
		<!--						<el-text-->
		<!--							class="ml-2 p-2 inline-block cursor-pointer"-->
		<!--							type="primary"-->
		<!--							@click="tool.downloadEla('1802886467474239489')"-->
		<!--							>试用期考核责任模板</el-text-->
		<!--						>-->
		<!--					</JkFormItem>-->
		<!--				</tr>-->
		<!--				<tr>-->
		<!--					<JkFormItem label="扫描复印件（签字）" :required="isShowAttach">-->
		<!--						<XnNewUpload v-model="formData.scanAttach"></XnNewUpload>-->
		<!--					</JkFormItem>-->
		<!--				</tr>-->
		<!--			</JkForm>-->
		<!--		</el-form>-->
		<p>
			试用期人员操作流程步骤： 添加“试用期目标责任”项，填写必填内容，所有项权重总和为100%；<br />
			<!--			2.下载“试用期考核责任模板"文件，填写内容，打印签字；<br />-->
			<!--			3.手机APP扫描"试用期考核责任模板"签字文件，导出为PDF扫描件，上传至系统；<br />-->
		</p>
	</JkFormArea>
</template>

<script setup>
	import appraisalApi from '@/api/hr/appraisalApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import personnelApi from '@/api/hr/personnelApi'
	import moment from 'moment'
	import { basicOption, goalOption, indexDetailOption } from './appraisal'
	import { Swall } from '@/utils/common'
	import { processCopy } from '@/utils/index'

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
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	const formData = ref({})
	/*--isGoal,isShowAttach验证是否该节点审批人--*/
	const isGoal = ref(false)
	const isShowAttach = ref(false)
	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	function setIsDisabled(val) {
		try {
			isGoal.value =
				isCurrentActivityName('试用人员') || isCurrentActivityName('人资部门') || isCurrentActivityName('人力资源中心')
			isShowAttach.value =
				isCurrentActivityName('试用人员') || isCurrentActivityName('人资部门') || isCurrentActivityName('人力资源中心')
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
				if (!formData.value.pointJson || formData.value.pointJson?.length == 0) {
					formData.value.pointJson = [{}]
				}
				if (formData.value.personnelId && formData.value.formPerson) {
					formPerson.value = { ...formData.value.formPerson }
				}
				if (formData.value.applyType) setIsDisabled(formData.value.applyType)
			})
		},
		{ deep: true, immediate: true }
	)
	const formDataFmt = ref({})
	/*-------------业务代码开始-------------*/
	function submitApi() {
		return new Promise((resolve, reject) => {
			let tempBasic = [...basicOption]
			if (formData.value.applyType !== '职员') tempBasic.pop()
			tool.checkRequired(tempBasic, formData.value)
			if (isGoal.value) {
				let totalWeight = 0
				for (const item of formData.value.pointJson) {
					tool.checkRequired(goalOption, item)
					totalWeight = Number(totalWeight + item.weight)
				}
				if (totalWeight !== 100) return Swall('error', `试用期目标责任权重总和必须为100%`)
			}
			// if (isShowAttach.value) {
			// 	tool.checkRequired([{ label: '扫描复印件', prop: 'scanAttach' }], formData.value)
			// }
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
			formDataFmt.value.flwType = 'tryDuty'
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let formTemp = {
				...formData.value
			}
			formTemp.pointJson = JSON.stringify(formTemp.pointJson)
			formTemp.auditor = JSON.stringify(formTemp.auditor)
			const ret = isDisabled.value ? await appraisalApi.edit(formTemp) : await appraisalApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	/*-------------业务代码结束-------------*/
	/*-----获取字典数据-----*/
	const formPerson = ref({})
	const personDictionary = ref([])
	async function getAllPerson() {
		const ret = await personnelApi.pageAll({
			employNature: '试用',
			status: '0'
		})
		if (ret.code == 200) {
			personDictionary.value = ret.data.records
		}
	}
	function setPersonItems(item) {
		nextTick(() => {
			formData.value.personnelId = item.id
			formData.value.userId = item.userId
			formData.value.userName = item.name
			formPerson.value = {
				...item,
				hireDate: item.hireDate ? moment(item.hireDate).format('YYYY-MM-DD') : item.hireDate
				// positiveTime: moment(item.optDate).format('YYYY-MM-DD')
			}
			let formTemp = ['name', 'idNumber', 'dept', 'duty', 'hireDate', 'positiveTime', 'trialPeriod', 'contractUnit']
			formTemp.forEach((v) => {
				formData.value[v] = formPerson.value[v]
			})
		})
	}
	onBeforeMount(() => {
		nextTick(async () => {
			formData.value.indexDetailOption = indexDetailOption
			await getAllPerson()
			if (formData.value.personnelId && !formData.value.formPerson) {
				personnelApi.detail({ id: formData.value.personnelId }).then((res) => {
					if (res.code == 200) formPerson.value = res.data
				})
			}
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
