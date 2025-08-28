<template>
	<div>
		<JkFormArea type="flow" title="工资及社保流转" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息 Basic Information</h4>
			<JkForm>
				<tr>
					<JkFormItem label="部门" required labelWidth="130">
						<el-select
							v-model="formData.applyUnit"
							placeholder=""
							filterable
							value-key="id"
							@change="setDepartmentItems"
						>
							<el-option v-for="item in parList" :key="item.id" :label="item.name" :value="item"></el-option>
						</el-select>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="大区经理" required>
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
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="操作类型" required>
						<el-select
							v-model="formData.type"
							clearable
							placeholder="更改操作类型会修改默认转入单位名称"
							@change="setAuditItems"
						>
							<el-option label="转出总部" value="转出"></el-option>
							<el-option label="转入总部" value="转入"></el-option>
						</el-select>
					</JkFormItem>
				</tr>
				<!-- -----------------转出区域开始------------------- -->
				<template v-if="formData.type === '转出'">
					<tr>
						<JkFormItem label="审批事项" required>
							<el-select v-model="formData.auditItems" placeholder="" multiple>
								<el-option value="停发总部工资"></el-option>
								<el-option value="停缴总部社保"></el-option>
								<el-option value="停缴总部公积金"></el-option>
							</el-select>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="停缴月份" required>
							<el-date-picker
								v-model="formData.stopMonth"
								style="width: 100%"
								type="month"
								value-format="YYYY-MM"
								placeholder="请选择"
							/>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="转出原因" required>
							<el-input rows="3" type="textarea" clearable v-model="formData.transferReason"></el-input>
						</JkFormItem>
					</tr>
				</template>
				<!-- -----------------转出区域结束------------------- -->
				<tr>
					<JkFormItem :label="formData.type === '转出' ? '社保转入单位' : '转入单位'" required>
						<el-input type="text" clearable v-model="formData.transferUnit"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem :label="formData.type === '转出' ? '社保转入月份' : '转入月份'" required>
						<el-date-picker
							v-model="formData.transferMonth"
							style="width: 100%"
							type="month"
							value-format="YYYY-MM"
							placeholder="请选择"
						/>
					</JkFormItem>
				</tr>
				<!-- -----------------转入区域开始------------------- -->

				<!-- -----------------转入区域结束------------------- -->
			</JkForm>
			<h4>人员基本信息 Person Information</h4>
			<JkForm>
				<tr>
					<Jk-form-item label="姓名" colspan="7" required labelWidth="130">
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
								:label="item.name + '-' + item.dept"
								:value="item"
							></el-option>
						</el-select>
					</Jk-form-item>
				</tr>
				<tr>
					<JkFormItem label="联系电话" colspan="">
						<el-input placeholder="自动带出" disabled clearable v-model="formData.phone"></el-input>
					</JkFormItem>
					<JkFormItem label="入职日期" colspan="">
						<el-date-picker
							disabled
							class="time-picker"
							type="date"
							v-model="formData.hireDate"
							placeholder="自动带出"
							style="width: 100%"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</JkFormItem>
					<JkFormItem label="职称专业" colspan="">
						<el-input disabled placeholder="自动带出" v-model="formData.highTitleProfession"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="身份证号" colspan="3">
						<el-input placeholder="自动带出" disabled clearable v-model="formData.idNumber"></el-input>
					</JkFormItem>
					<JkFormItem label="职位" colspan="3">
						<el-input placeholder="自动带出" disabled clearable v-model="formData.duty"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="职称等级" colspan="3">
						<el-input placeholder="自动带出" disabled clearable v-model="formData.highTitleLever"></el-input>
					</JkFormItem>
					<JkFormItem label="执业资格证" colspan="3">
						<el-input placeholder="自动带出" disabled clearable v-model="formData.highTitleNo"></el-input>
					</JkFormItem>
				</tr>
			</JkForm>
			<template v-if="formData.type === '转入'">
				<div flex="main:justify">
					<h4>代缴明细 Payment Information</h4>
					<el-button type="primary" size="default" class="mb-2" @click="tool.downloadFileById('1752228959570935809')"
						>模板下载</el-button
					>
				</div>

				<JkForm>
					<tr>
						<Jk-form-item label="银行卡号" labelWidth="130" colspan="7" required>
							<el-input type="text" clearable v-model="formData.bankNo"></el-input>
						</Jk-form-item>
					</tr>
					<tr>
						<Jk-form-item label="开户行名称" colspan="7" required>
							<el-input
								type="text"
								placeholder="必须为招行卡或在武汉市办理的工行卡"
								clearable
								v-model="formData.bankName"
							></el-input>
						</Jk-form-item>
					</tr>

					<tr>
						<Jk-form-item label="代缴工资" colspan="7" required>
							<el-input type="text" clearable v-model="formData.behalfPay"></el-input>
						</Jk-form-item>
					</tr>
					<tr>
						<Jk-form-item label="社保基数" colspan="7" required>
							<el-input type="text" clearable v-model="formData.behalfInsBase"></el-input>
						</Jk-form-item>
					</tr>
					<tr>
						<Jk-form-item label="是否代缴公积金" colspan="7" required>
							<el-radio-group v-model="formData.isBehalfGjjlue" size="small">
								<el-radio label="是"> </el-radio>
								<el-radio label="否"> </el-radio>
							</el-radio-group>
						</Jk-form-item>
					</tr>
					<tr>
						<Jk-form-item label="公积金基数" colspan="7" required v-if="formData.isBehalfGjjlue == '是'">
							<el-input type="text" clearable v-model="formData.behalfGjjBase"></el-input>
						</Jk-form-item>
					</tr>
					<tr>
						<Jk-form-item label="起止时间" colspan="7" required>
							<div flex="dir:left box:first">
								<el-date-picker
									v-model="formData.behalfStartEnd"
									type="daterange"
									range-separator="至"
									value-format="YYYY-MM-DD"
									start-placeholder="开始时间"
									end-placeholder="结束时间"
								/>
							</div>
						</Jk-form-item>
					</tr>
					<tr>
						<Jk-form-item label="费用结算周期" colspan="7" required>
							<el-select v-model="formData.expenseCycle" placeholder="">
								<el-option value="半年"></el-option>
								<el-option value="一年"></el-option>
							</el-select>
						</Jk-form-item>
					</tr>
					<tr>
						<Jk-form-item label="付款方式" colspan="7" required>
							<el-select v-model="formData.payMethod" placeholder="" clearable>
								<el-option value="公对公转账（合作团队及未注册开户的分公司勿选此项）"></el-option>
								<el-option value="项目及税差扣款"></el-option>
								<el-option value="现金"></el-option>
								<el-option value="其他（请注明）"></el-option>
							</el-select>
						</Jk-form-item>
					</tr>
					<!-- <tr>
						<Jk-form-item label="扣款项目" colspan="7" required>
							<el-input type="text" clearable v-model="formData.actionMonth"></el-input>
						</Jk-form-item>
					</tr> -->
					<tr>
						<Jk-form-item label="备注" colspan="7" required>
							<el-input type="textarea" rows="4" clearable v-model="formData.memo"></el-input>
						</Jk-form-item>
					</tr>
					<tr>
						<Jk-form-item label="相关证件" colspan="7" required>
							<XnNewUpload v-model="formData.attach" placeholder="上传身份证、毕业证及职称证扫描件"></XnNewUpload>
						</Jk-form-item>
					</tr>
					<tr>
						<Jk-form-item label="承诺书" colspan="7" required>
							<XnNewUpload v-model="formData.promiseAttach" placeholder="点击模板下载查看模板"></XnNewUpload>
						</Jk-form-item>
					</tr>
				</JkForm>
				<h4>结果反馈 Result information</h4>
				<el-form :disabled="isDisabledObj.approve" size="large">
					<jk-form>
						<tr>
							<jk-form-item label="费用所属期" colspan="7">
								<el-input type="text" clearable v-model="formData.payTotal"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="代缴工资合计" colspan="7">
								<el-input type="text" clearable v-model="formData.trackingNo"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="代缴社保公积金合计" colspan="7">
								<el-input type="text" clearable v-model="formData.insGjjTotal"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="残保金合计" colspan="7">
								<el-input type="text" clearable v-model="formData.insuTotal"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="总费用" colspan="7">
								<el-input type="text" clearable v-model="formData.total"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="缴费凭证" colspan="7">
								<XnNewUpload
									v-model="formData.payAttach"
									placeholder="上传转账截图、扣款联系函、收据等凭证"
								></XnNewUpload>
							</jk-form-item>
						</tr>
					</jk-form>
				</el-form>
			</template>
		</JkFormArea>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import subSocialApi from '@/api/hr/subSocialApi'
	import { processStatus } from '@/utils/constants'
	import subPersonnelApi from '@/api/hr/subPersonnelApi'
	import partnerApi from '@/api/info/partnerApi'
	import { indexSocialOption } from './index'
	const formData = ref({})
	const regionalManagerOptions = tool.dictList('REGIONALLEADER')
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
					formData.value.behalfStartEnd =
						formData.value.behalfStartEnd && formData.value.behalfStartEnd.length > 0
							? formData.value.behalfStartEnd.split(',')
							: []
					formData.value.auditItems =
						formData.value.auditItems && formData.value.auditItems.length > 0
							? formData.value.auditItems.split(',')
							: []
				})
			}
		},
		{ deep: true, immediate: true }
	)
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	const formDataFmt = ref({})
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			let checkArrary = ['applyUnit', 'regionalManager', 'type', 'transferUnit', 'transferMonth', 'name']
			if (formData.value.type === '转入') {
				checkArrary.push(
					'bankNo',
					'bankName',
					'attach',
					'isBehalfGjjlue',
					'promiseAttach',
					'behalfPay',
					'behalfInsBase',
					'behalfStartEnd',
					'expenseCycle',
					'payMethod',
					'attach',
					'promiseAttach'
				)
			}
			if (formData.value.type === '转出') {
				checkArrary.push('auditItems', 'stopMonth', 'transferReason')
			}
			if (formData.value.isBehalfGjjlue == '是') {
				checkArrary.push('behalfGjjBase')
			}
			tool.checkRequired(checkArrary, formData.value)

			formDataFmt.value = { ...formData.value }
			formDataFmt.value.behalfStartEnd =
				formData.value?.behalfStartEnd?.length > 0 ? formData.value.behalfStartEnd.join(',') : null
			formDataFmt.value.auditItems = formData.value?.auditItems?.length > 0 ? formData.value.auditItems.join(',') : null

			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			delete formDataFmt.value.status
			const ret = isDisabled.value
				? await subSocialApi.edit(formDataFmt.value)
				: await subSocialApi.add(formDataFmt.value)
			if (ret.code == 200) {
				resolve()
			} else {
				reject()
			}
		})
	}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})
	function setDepartmentItems(item) {
		nextTick(() => {
			formData.value.deptId = item.orgId
			formData.value.applyUnit = item.name
			formData.value.regionalManager = item.regionalManager
			formData.value.regionalManagerName = regionalManagerOptions.find((i) => i.value == item.regionalManager).label
		})
	}
	const parList = ref([])
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records.filter((v) => v.partnerType == '分公司（注册）' || v.partnerType == '分公司')
		}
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
			formData.value.highTitleProfession = item.highTitleProfession
			formData.value.highTitleLever = item.highTitleLever
			formData.value.highTitleNo = item.highTitleNo
			formData.value.idNumber = item.idNumber
			formData.value.duty = item.duty
			formData.value.phone = item.phone
		})
	}
	function setAuditItems(item) {
		formData.value.transferUnit = item == '转出' ? '所属分公司' : '建科国际总部'
	}
	onBeforeMount(() => {
		nextTick(async () => {
			formData.value.indexDetailOption = indexSocialOption
			await getAllPerson()
			await getPartnerList()
			formData.value.behalfInsBase = formData.value.behalfInsBase ? formData.value.behalfInsBase : '最低基数'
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
