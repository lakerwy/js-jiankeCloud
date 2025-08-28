<template>
	<JkFormArea type="flow" title="出图登记单" :formData="formData">
		<h4>基本信息 Basic Information</h4>
		<el-form :disabled="isApproval && isDisabled">
			<JkForm>
				<tr>
					<JkFormItem label="直接出图" required>
						<el-radio-group v-model="formData.isPost" size="small">
							<el-radio label="是"> </el-radio>
							<el-radio label="否"> </el-radio>
						</el-radio-group>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="项目名称" colspan="5">
						<el-input disabled type="text" clearable v-model="formData.projectName"></el-input>
					</JkFormItem>
					<JkFormItem label="项目/合同编号">
						<el-input disabled type="text" clearable v-model="formData.projectNo"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="项目来源" colspan="5" required>
						<el-input disabled type="text" clearable v-model="formData.companyOrDepartment"></el-input>
					</JkFormItem>
					<JkFormItem label="图审受理单号">
						<el-input disabled type="text" clearable v-model="formData.crno"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="设计阶段">
						<el-input disabled type="text" clearable v-model="formData.designStage"></el-input>
					</JkFormItem>
					<JkFormItem label="出图盖章时间">
						<el-date-picker
							class="time-picker"
							type="date"
							v-model="formData.sealDate"
							placeholder="选择日期"
							format="YYYY-MM-DD"
							style="width: 100%"
							size="default"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</JkFormItem>
					<JkFormItem label="出图份数">
						<el-input type="text" clearable v-model="formData.mapCopies"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="用印类型">
						<el-checkbox-group v-model="formData.useType" size="small">
							<el-checkbox label="实体章"> </el-checkbox>
							<el-checkbox label="电子章"> </el-checkbox>
						</el-checkbox-group>
					</JkFormItem>
					<JkFormItem label="印章名称">
						<el-input type="text" clearable v-model="formData.sealName"></el-input>
					</JkFormItem>
					<JkFormItem label="是否留档">
						<el-select v-model="formData.isFile" placeholder="">
							<el-option label="是" value="是"></el-option>
							<el-option label="否" value="否"></el-option>
						</el-select>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="审定图">
						<XnNewUpload v-model="formData.validatedAttachments"></XnNewUpload>
					</JkFormItem>
				</tr>
			</JkForm>
			<h4>物流信息 Logistics Information</h4>
			<JkForm>
				<tr>
					<JkFormItem label="是否物流">
						<el-select v-model="formData.isLogistics" placeholder="">
							<el-option label="是" value="是"></el-option>
							<el-option label="否" value="否"></el-option>
						</el-select>
					</JkFormItem>
					<JkFormItem label="寄件人">
						<el-input type="text" clearable v-model="formData.receiver"></el-input>
					</JkFormItem>
					<JkFormItem label="联系方式">
						<el-input type="text" clearable v-model="formData.contact"></el-input>
					</JkFormItem>
					<JkFormItem label="物流单号">
						<el-input type="text" clearable v-model="formData.logisticsNo"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="收件人信息">
						<el-input type="text" clearable v-model="formData.receiveinformation"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="备注">
						<el-input rows="3" type="textarea" clearable v-model="formData.logisticsMemo"></el-input>
					</JkFormItem>
				</tr>
			</JkForm>
			<h4>其他信息 Other Information</h4>
			<JkForm>
				<tr>
					<JkFormItem label="用印审批单">
						<XnNewUpload v-model="formData.printApprovalAttachments"></XnNewUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="图审合格证">
						<XnNewUpload v-model="formData.reviewQualifiedAttachments"></XnNewUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="盖章样本">
						<XnNewUpload v-model="formData.stampAttachments"></XnNewUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="备注信息">
						<el-input type="textarea" clearable v-model="formData.note" rows="3"></el-input>
					</JkFormItem>
				</tr>
			</JkForm>
		</el-form>
	</JkFormArea>
</template>

<script setup name="levelStartTaskForm">
	import drawingApi from '@/api/info/drawingApi'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import mapRegisterApi from '@/api/info/mapRegisterApi'
	import processApi from '@/api/flw/processApi'
	import { indexDetailOption } from './index'
	import { processCopy } from '@/utils/index'

	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({
		sn: ''
	})
	let formDataFmt = ref({})

	async function getDrawingDetail(id) {
		const ret = await drawingApi.detail({
			id
		})
		if (ret.code == 200) {
			console.log('ret.data', ret.data)
			formData.value.note = ret.data.remark
			formData.value.projectName = ret.data.projectName
			formData.value.projectNo = ret.data.projectNo
			formData.value.companyOrDepartment = ret.data.companyOrDepartment
			formData.value.crno = ret.data.sn
			formData.value.designer = ret.data.designer
			formData.value.designStage = ret.data.designStage
			formData.value.reviewId = ret.data.id
			formData.value.validatedAttachments = ret.data.validatedAttachments
			formData.value.printApprovalAttachments = ret.data.printApprovalAttachments
			formData.value.reviewQualifiedAttachments = ret.data.reviewQualifiedAttachments
			formData.value.stampAttachments = ret.data.stampAttachments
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
		}
	})

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				formData.value = { ...newVal }
				nextTick(() => {
					// 用印类型
					formData.value.useType =
						formData.value.useType && formData.value.useType.length > 0 ? formData.value.useType.split(',') : []
				})
			}
		},
		{ deep: true, immediate: true }
	)
	//增加或者修改业务表:新增时为isDisabled：false，修改时isDisabled：true
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value

			const ret = isDisabled.value
				? await mapRegisterApi.edit(formDataFmt.value)
				: await mapRegisterApi.add(formDataFmt.value)
			if (ret.code == 200) {
				resolve(ret)
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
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
				if (!formData.value.isPost) {
					Swall('error', '请补全必填信息')
					return
				}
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

			// formData.value.type = formData.value.type && formData.value.type.join(',')
			// 实际情况下这里会被统一网络请求给过滤，能到这肯定是能行的
			formDataFmt.value = { ...formData.value }
			formDataFmt.value.useType = formData.value?.useType?.length > 0 ? formData.value.useType.join(',') : null

			resolve(formDataFmt.value)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}
	// onMounted(() => {

	// })
	onBeforeMount(() => {
		nextTick(() => {
			formData.value.indexDetailOption = indexDetailOption
			props.rowData && props.rowData.id && getDrawingDetail(props.rowData.id)
		})
	})
	const emit = defineEmits(['getData'])
	defineExpose({
		initData,
		getData,
		resetForm,
		isDisabled,
		handelBusiness
	})
	// ------------------------------------------------------流程固定模板结束-------------------------------------------------------
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
