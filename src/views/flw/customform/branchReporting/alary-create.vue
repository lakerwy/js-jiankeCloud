<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>人员入职</h2>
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
								<td class="table-cell requiredFixed" style="width: 135px">
									<div class="static-content-item">部门</div>
								</td>
								<td colspan="7">
									<el-select
										v-model="formData.dept"
										placeholder=""
										filterable
										value-key="id"
										@change="setDepartmentItems"
									>
										<el-option v-for="item in parList" :key="item.id" :label="item.name" :value="item"></el-option>
									</el-select>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">大区经理</div>
								</td>
								<td colspan="7">
									<el-select
										value-key=""
										placeholder="请选择"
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
								<td class="table-cell requiredFixed">
									<div class="static-content-item">姓名</div>
								</td>
								<td>
									<el-input placeholder="" v-model="formData.name"></el-input>
								</td>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">联系电话</div>
								</td>
								<td>
									<el-input placeholder="" v-model="formData.phone"></el-input>
								</td>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">入职日期</div>
								</td>
								<td>
									<el-date-picker
										class="time-picker"
										type="date"
										v-model="formData.hireDate"
										placeholder="选择日期"
										style="width: 100%"
										value-format="YYYY-MM-DD"
									></el-date-picker>
								</td>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">职务</div>
								</td>
								<td>
									<el-input placeholder="" v-model="formData.duty"></el-input>
								</td>
							</tr>

							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">民族</div>
								</td>
								<td>
									<el-select v-model="formData.nation" placeholder="" filterable>
										<el-option
											v-for="item in NATION"
											:key="item.value"
											:label="item.label"
											:value="item.value"
										></el-option>
									</el-select>
								</td>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">政治面貌</div>
								</td>
								<td>
									<el-input type="text" clearable v-model="formData.politicsStatus"></el-input>
								</td>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">籍贯</div>
								</td>
								<td>
									<el-input type="text" clearable v-model="formData.origo"></el-input>
								</td>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">身份证有效期</div>
								</td>
								<td>
									<el-input placeholder="" v-model="formData.idInvalid"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">婚姻状况</div>
								</td>
								<td>
									<el-select v-model="formData.maritalStatus" placeholder="" filterable>
										<el-option value="已婚"></el-option>
										<el-option value="未婚"></el-option>
										<el-option value="离异"></el-option>
									</el-select>
								</td>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">生育情况</div>
								</td>
								<td>
									<el-select v-model="formData.fertilityStatus" placeholder="" filterable>
										<el-option value="未育"></el-option>
										<el-option value="已育"></el-option>
										<el-option value="一个子女"></el-option>
										<el-option value="二个子女"></el-option>
										<el-option value="三个及以上子女"></el-option>
									</el-select>
								</td>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">紧急联系人</div>
								</td>
								<td>
									<el-input type="text" clearable v-model="formData.emergency"></el-input>
								</td>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">联系电话</div>
								</td>
								<td>
									<el-input type="text" clearable v-model="formData.contact"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">户籍所在地</div>
								</td>
								<td colspan="3">
									<el-input type="text" clearable v-model="formData.census"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">E-Mail</div>
								</td>
								<td colspan="3">
									<el-input type="text" clearable v-model="formData.email"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item pl-2">首次合同起止时间</div>
								</td>
								<td colspan="3">
									<el-input clearable v-model="formData.firstContractTime"></el-input>
								</td>
								<td class="table-cell requiredFixed">
									<div class="static-content-item pl-2">性别</div>
								</td>
								<td colspan="3">
									<el-radio-group v-model="formData.sex" size="small">
										<el-radio label="男">男</el-radio>
										<el-radio label="女">女 </el-radio>
									</el-radio-group>
								</td>
							</tr>

							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">用工性质</div>
								</td>
								<td colspan="7">
									<el-radio-group v-model="formData.employNature" size="small">
										<el-radio label="正式">正式</el-radio>
										<el-radio label="试用">试用 </el-radio>
										<el-radio label="劳务">劳务</el-radio>
										<el-radio label="返聘">返聘</el-radio>
									</el-radio-group>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">身份证号</div>
								</td>
								<td colspan="3">
									<el-input clearable v-model="formData.idNumber"></el-input>
								</td>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">最高学历</div>
								</td>
								<td colspan="3">
									<el-input clearable v-model="formData.highestEducation"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">毕业学校</div>
								</td>
								<td colspan="3">
									<el-input clearable v-model="formData.graduateSchool"></el-input>
								</td>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">专业</div>
								</td>
								<td colspan="3">
									<el-input clearable v-model="formData.major"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">社保缴纳时间</div>
								</td>
								<td colspan="7">
									<el-input clearable v-model="formData.securityTime"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">社保所在地</div>
								</td>
								<td colspan="7">
									<el-select v-model="formData.insUnit" placeholder="请选择" clearable>
										<el-option
											v-for="item in insUnitOptions"
											:label="item.value"
											:value="item.value"
											:key="item.value"
										></el-option>
									</el-select>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>职称证书信息 Professional information</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<JkFormItem label="职称级别" required>
									<el-select v-model="formData.highTitleLever" placeholder="请选择" clearable>
										<el-option
											v-for="item in highTitleLeverOptions"
											:label="item.value"
											:value="item.value"
											:key="item.value"
										></el-option>
									</el-select>
								</JkFormItem>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">职称专业</div>
								</td>
								<td colspan="7">
									<el-input clearable v-model="formData.highTitleProfession"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item pl-3">执业资格证/注册证</div>
								</td>
								<td colspan="7">
									<el-input clearable v-model="formData.highTitleNo"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">备注</div>
								</td>
								<td colspan="7">
									<el-input type="textarea" :autosize="{ minRows: 3 }" clearable v-model="formData.memo"></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>薪酬信息 Salary information</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<JkFormItem label="薪酬标准">
									<el-input clearable v-model="formData.salaryStandards"></el-input>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="工资发放时间">
									<el-input clearable v-model="formData.paymentTime"></el-input>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="工资发放单位">
									<el-input placeholder="请输入分公司名称或总部" clearable v-model="formData.paymentUnit"></el-input>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="附件">
									<XnNewUpload v-model="formData.attachments"></XnNewUpload>
								</JkFormItem>
							</tr>
						</tbody>
					</table>
				</div>
				<h3 class="mt-1 mb-1 text-red-500">
					*上传附件：<br />
					1、个人简历、身份证（正反面）、学历证明（毕业证、学位证）、职称证、注册证书，以上需扫描件<br />
					2、劳动合同、薪酬确认单（员工签字扫描件）
				</h3>
			</el-form>
		</div>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import subPersonnelApi from '@/api/hr/subPersonnelApi'
	import { ElMessageBox, ElMessage } from 'element-plus'
	import processApi from '@/api/flw/processApi'
	import { Swall } from '@/utils/common'
	import partnerApi from '@/api/info/partnerApi'
	import { insUnitOptions, highTitleLeverOptions } from '@/views/hr/personnelManage/constant'
	import { indexPersonnelEntry } from './index'

	import { processCopy } from '@/utils/index'
	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	const NATION = tool.dictList('NATION')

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
	function setDepartmentItems(item) {
		nextTick(() => {
			formData.value.dept = item.name
			formData.value.deptId = item.orgId
			formData.value.regionalManager = item.regionalManager
			formData.value.regionalManagerName = regionalManagerOptions.find((i) => i.value == item.regionalManager).label
		})
	}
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

	//增加或者修改业务表:新增时为isDisabled：false，修改时isDisabled：true
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			try {
				let params = { ...formData.value }
				params.processInstanceId = value
				const ret = isDisabled.value ? await subPersonnelApi.edit(params) : await subPersonnelApi.add(params)
				if (ret.code == 200) {
					resolve(ret)
				} else {
					// await processApi.processEnd([{ id: value }])
					await processCopy(isDisabled.value, value)
				}
			} catch (error) {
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
	const phoneRegex = /^1[3456789]\d{9}$/
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			// 这里调用自己的api接口，完了成功后记得resolve()
			// 实际情况下这里会被统一网络请求给过滤，能到这肯定是能行的
			let checkArrary = [
				'deptId',
				'name',
				'sex',
				'phone',
				'hireDate',
				'duty',
				'firstContractTime',
				'employNature',
				'idNumber',
				'highestEducation',
				'graduateSchool',
				'securityTime',
				'highTitleProfession',
				'insUnit',
				'highTitleNo',
				'highTitleLever',
				'nation',
				'politicsStatus',
				'origo',
				'idInvalid',
				'maritalStatus',
				'fertilityStatus',
				'emergency',
				'contact',
				'census',
				'major'
			]
			tool.checkRequired(checkArrary, formData.value)
			if (!phoneRegex.test(formData.value.phone) && tool.checkIsFlowSubmit()) {
				Swall('error', '请输入正确手机号')
				return
			}
			resolve(formData.value)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}
	const parList = ref([])
	const regionalManagerOptions = tool.dictList('REGIONALLEADER')
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records.filter((v) => v.partnerType == '分公司（注册）' || v.partnerType == '分公司')
		}
	}
	onBeforeMount(() => {
		nextTick(async () => {
			formData.value.indexDetailOption = indexPersonnelEntry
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
