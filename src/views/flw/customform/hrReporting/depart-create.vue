<template>
	<div>
		<JkFormArea type="flow" title="离职申请(总部)" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息 Basic Information</h4>
			<JkForm>
				<tr>
					<JkFormItem label="申请人">
						<el-select
							v-if="isHrAdmin"
							clearable
							v-model="formData.name"
							placeholder=""
							filterable
							value-key="id"
							@change="setPersonItems"
						>
							<el-option
								v-for="item in personDictionary"
								:key="item.id"
								:label="item.name + '-' + item.dept"
								:value="item"
							></el-option>
						</el-select>
						<el-input v-else disabled placeholder="" v-model="formData.name"></el-input>
					</JkFormItem>
					<JkFormItem label="部门">
						<el-input disabled type="text" clearable v-model="formData.dept"></el-input>
					</JkFormItem>
					<JkFormItem label="职位">
						<el-input disabled type="text" clearable v-model="formData.duty"></el-input>
					</JkFormItem>
					<JkFormItem label="入职日期">
						<el-input disabled type="text" clearable v-model="formData.hireDate"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="最高学历">
						<el-input disabled placeholder="" v-model="formData.highestEducation"></el-input>
					</JkFormItem>
					<JkFormItem label="毕业院校">
						<el-input disabled type="text" clearable v-model="formData.graduateSchool"></el-input>
					</JkFormItem>
					<JkFormItem label="职称">
						<el-input disabled type="text" clearable v-model="formData.titleLever"></el-input>
					</JkFormItem>
					<JkFormItem label="注册证书">
						<el-input disabled type="text" clearable v-model="formData.certType"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="离职原因" colspan="7">
						<el-input type="textarea" rows="4" placeholder="" v-model="formData.directWorkOpinion"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="申请附件" colspan="7">
						<XnNewUpload
							v-model="formData.attachments"
							ref="Upload"
							placeholder="请上传本人签字的离职申请"
							:disabled="isDisabled"
						></XnNewUpload>
					</JkFormItem>
				</tr>
			</JkForm>
			<h4>操作类型 Approval Type</h4>
			<JkForm>
				<tr>
					<Jk-form-item label="部门负责人" colspan="7" required>
						<JkUserSelect v-model="formData.auditor"></JkUserSelect>
					</Jk-form-item>
				</tr>
				<tr>
					<JkFormItem label="员工类型" colspan="7" required>
						<el-radio-group v-model="formData.personType" size="small" style="margin-left: 2px">
							<el-radio label="职员" value="职员"> </el-radio>
							<el-radio label="部门负责人" value="部门负责人"> </el-radio>
						</el-radio-group>
					</JkFormItem>
				</tr>
			</JkForm>
			<h4>结果反馈 Result information</h4>
			<el-form :disabled="isDisabledObj.approve" size="large">
				<jk-form>
					<tr>
						<jk-form-item label="确认离职时间" colspan="7">
							<el-date-picker
								class="time-picker"
								type="date"
								v-model="formData.leaveDate"
								placeholder="选择日期"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>
				</jk-form>
			</el-form>
		</JkFormArea>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import personnelApi from '@/api/hr/personnelApi'
	import fileMovesApi from '@/api/hr/fileMovesApi'
	import { moveType, processStatus } from '@/utils/constants'
	import processApi from '@/api/flw/processApi'
	import { processCopy } from '@/utils/index'
	
	const formData = ref({})
	const userInfo = ref(tool.data.get('USER_INFO'))
	const isHrAdmin = computed(() => {
		return userInfo.value.roleCodeList.includes('e6tm7oauvi')
	})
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
	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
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
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = { ...newVal }

					formData.value.auditor = formData.value.auditor ? JSON.parse(formData.value.auditor) : []
				})
			}
		},
		{ deep: true, immediate: true }
	)
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	function setPersonItems(item) {
		nextTick(() => {
			getDetail(item.id)
		})
	}
	const personDictionary = ref()
	async function getAllPerson() {
		const ret = await personnelApi.page()
		if (ret.code == 200) {
			personDictionary.value = ret.data.records
		}
	}
	const formDataFmt = ref({})
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			let checkArrary = ['auditor', 'personType']
			tool.checkRequired(checkArrary, formData.value)
			formDataFmt.value = { ...formData.value }
			if (formDataFmt.value.auditor?.length > 0) {
				formDataFmt.value.auditorIds = formData.value.auditor.map((v) => v.id).join(',')
				formDataFmt.value.auditor = JSON.stringify(formData.value.auditor)
			}
			formDataFmt.value.moveType = moveType.LIZHI
			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			delete formDataFmt.value.status
			const ret = isDisabled.value
				? await fileMovesApi.edit(formDataFmt.value)
				: await fileMovesApi.add(formDataFmt.value)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})
	async function getDetail(id) {
		const infoRet = await personnelApi.info({
			id
		})
		if (infoRet.code == 200) {
			formData.value = infoRet.data
			formData.value.origDept = infoRet.data.dept
			formData.value.origDuty = infoRet.data.duty
			formData.value.fileId = infoRet.data.id
		}
	}
	onBeforeMount(() => {
		nextTick(() => {
			getAllPerson()
			if (!formData.value.fileId) {
				getDetail()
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
