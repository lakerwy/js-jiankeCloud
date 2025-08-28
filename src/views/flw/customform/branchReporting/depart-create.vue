<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>人员离职</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">发起人: {{ formData.applyUser || '--' }}</div>
						<div class="top-area">发起日期: {{ formData.applyTime || '--' }}</div>
						<div class="top-area">流水号:{{ formData.sn || '--' }}</div>
					</div>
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
								<td class="table-cell requiredFixed">
									<div class="static-content-item">姓名</div>
								</td>
								<td colspan="7">
									<el-select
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
											:label="item.name"
											:value="item"
										></el-option>
									</el-select>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed" style="width: 140px">
									<div class="static-content-item">部门</div>
								</td>
								<td colspan="7">
									<el-select
										v-model="formData.dept"
										placeholder="请选择"
										filterable
										value-key="id"
										clearable
										@change="setDepartmentItems"
									>
										<el-option v-for="item in parList" :key="item.id" :label="item.name" :value="item"></el-option>
									</el-select>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">大区经理</div>
								</td>
								<td colspan="7">
									<el-select
										ref="regionalManagerRef"
										disabled
										placeholder="选择部门后自动带出"
										clearable
										filterable
										v-model="formData.regionalManager"
										style="width: 100%"
									>
										<el-option
											v-for="(item, index) in regionalManagerOptions"
											:key="index"
											:label="item.label"
											:value="item.value"
										></el-option>
									</el-select>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">联系电话</div>
								</td>
								<td>
									<el-input disabled placeholder="自动带出" v-model="formData.phone"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">入职日期</div>
								</td>
								<td>
									<el-date-picker
										disabled
										class="time-picker"
										type="date"
										v-model="formData.hireDate"
										placeholder="自动带出"
										style="width: 100%"
										value-format="YYYY-MM-DD"
									></el-date-picker>
								</td>
								<td class="table-cell">
									<div class="static-content-item">职务</div>
								</td>
								<td>
									<el-input disabled placeholder="自动带出" v-model="formData.duty"></el-input>
								</td>
							</tr>

							<tr>
								<td class="table-cell">
									<div class="static-content-item">身份证号</div>
								</td>
								<td colspan="3">
									<el-input placeholder="自动带出" disabled clearable v-model="formData.idNumber"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">最高学历</div>
								</td>
								<td colspan="3">
									<el-input disabled placeholder="自动带出" clearable v-model="formData.highestEducation"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">毕业学校</div>
								</td>
								<td colspan="3">
									<el-input placeholder="自动带出" disabled clearable v-model="formData.graduateSchool"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">专业</div>
								</td>
								<td colspan="3">
									<el-input placeholder="自动带出" disabled clearable v-model="formData.major"></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>职称信息 Professional information</h4>
				<div class="table-container">
					<table class="table-layout">
						<tr>
							<JkFormItem label="职称级别">
								<el-input disabled clearable v-model="formData.highTitleLever"></el-input>
							</JkFormItem>
						</tr>
						<tr>
							<td class="table-cell">
								<div class="static-content-item">职称专业</div>
							</td>
							<td colspan="7">
								<el-input disabled clearable v-model="formData.highTitleProfession"></el-input>
							</td>
						</tr>
						<tr>
							<td class="table-cell">
								<div class="static-content-item pl-3">执业资格证/注册证</div>
							</td>
							<td colspan="7">
								<el-input disabled clearable v-model="formData.highTitleNo"></el-input>
							</td>
						</tr>
					</table>
				</div>
				<h4>离职信息 Depart information</h4>
				<div class="table-container">
					<table class="table-layout">
						<tr>
							<JkFormItem label="离职时间" required>
								<el-date-picker
									class="time-picker"
									type="date"
									placeholder="请选择离职时间"
									v-model="formData.resignationTime"
									style="width: 100%"
									value-format="YYYY-MM-DD"
								></el-date-picker>
							</JkFormItem>
						</tr>
						<tr>
							<JkFormItem label="离职原因" required>
								<el-input type="textarea" clearable v-model="formData.resignationReason"></el-input>
							</JkFormItem>
						</tr>
						<tr>
							<JkFormItem label="社保停缴" required>
								<el-date-picker
									class="time-picker"
									type="date"
									v-model="formData.socialStopTime"
									placeholder="请选择社保最后缴纳年月"
									style="width: 100%"
									value-format="YYYY-MM-DD"
								></el-date-picker>
							</JkFormItem>
						</tr>
						<tr>
							<JkFormItem label="公积金停缴" required>
								<el-date-picker
									class="time-picker"
									type="date"
									v-model="formData.fundStopTime"
									placeholder="请选择公积金最后缴纳年月"
									style="width: 100%"
									value-format="YYYY-MM-DD"
								></el-date-picker>
							</JkFormItem>
						</tr>
						<tr>
							<JkFormItem label="工资发放截止日期" required>
								<el-input clearable v-model="formData.wagesStopTime"></el-input>
							</JkFormItem>
						</tr>
						<tr>
							<JkFormItem label="离职申请">
								<XnNewUpload v-model="formData.attachments"></XnNewUpload>
							</JkFormItem>
						</tr>
					</table>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import subPersonnelApi from '@/api/hr/subPersonnelApi'
	import { processStatus } from '@/utils/constants'
	import partnerApi from '@/api/info/partnerApi'
	import { indexPersonnelDimission } from './index'
	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	const regionalManagerOptions = tool.dictList('REGIONALLEADER')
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

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const Upload = ref()
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				formData.value = { ...newVal }
			}
		},
		{ immediate: true }
	)
	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
	}
	const personDictionary = ref()
	async function getAllPerson() {
		const ret = await subPersonnelApi.page()
		if (ret.code == 200) {
			personDictionary.value = ret.data.records.filter(
				(v) => v.status == processStatus.COMPLETED && v.hrStatus == processStatus.ACTIVE
			)
		}
	}
	function setPersonItems(item) {
		nextTick(() => {
			formData.value.subPersonnelId = item.id
			formData.value.name = item.name
			formData.value.phone = item.phone
			formData.value.hireDate = item.hireDate
			formData.value.duty = item.duty
			formData.value.idNumber = item.idNumber
			formData.value.graduateSchool = item.graduateSchool
			formData.value.highestEducation = item.highestEducation
			formData.value.major = item.major
			formData.value.highTitleNo = item.highTitleNo
			formData.value.highTitleProfession = item.highTitleProfession
			formData.value.highTitleLever = item.highTitleLever
		})
	}
	function setDepartmentItems(item) {
		nextTick(() => {
			formData.value.deptId = item.orgId
			formData.value.dept = item.name
			formData.value.regionalManager = item.regionalManager
			formData.value.regionalManagerName = regionalManagerOptions.find((i) => i.value == item.regionalManager).label
		})
	}
	//增加或者修改业务表:新增时为isDisabled：false，修改时isDisabled：true
	async function handelBusiness(value) {}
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
			let checkArrary = [
				'name',
				'dept',
				'resignationTime',
				'resignationReason',
				'socialStopTime',
				'fundStopTime',
				'wagesStopTime'
			]
			tool.checkRequired(checkArrary, formData.value)
			formData.value.material = JSON.stringify(formData.value.materialList)
			formData.value.moveType = 1 //离职
			resolve(formData.value)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}
	const parList = ref([])
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records.filter((v) => v.partnerType == '分公司（注册）' || v.partnerType == '分公司')
		}
	}
	onBeforeMount(() => {
		nextTick(async () => {
			formData.value.indexDetailOption = indexPersonnelDimission
			await getAllPerson()
			await getPartnerList()
		})
	})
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
	.top-area {
		margin-right: 100px;
		margin-top: 20px;
	}
	.delIcon {
		margin: 1% 0 0 0.5%;
		position: absolute;
		cursor: pointer;
	}
</style>
