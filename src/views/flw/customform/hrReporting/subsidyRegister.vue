<template>
	<div>
		<JkFormArea type="flow" title="注册补贴申请" :sn="formData.sn">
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
								v-for="item in allPersonList"
								:key="item.id"
								:label="item.name + '-' + item.orgName"
								:value="item"
							></el-option>
						</el-select>
						<el-input v-else disabled placeholder="" v-model="formData.name"></el-input>
					</JkFormItem>
					<JkFormItem label="职位">
						<el-input :disabled="!isAudiorXch" type="text" clearable v-model="formData.position"></el-input>
					</JkFormItem>
					<JkFormItem label="身份证号">
						<el-input disabled type="text" clearable v-model="formData.idCardNumber"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="一级部门">
						<el-input :disabled="!isAudiorXch" type="text" clearable v-model="formData.firstOrgName"></el-input>
					</JkFormItem>
					<JkFormItem label="二级部门">
						<el-input :disabled="!isAudiorXch" type="text" clearable v-model="formData.orgName"></el-input>
					</JkFormItem>
					<JkFormItem label="入职时间">
						<el-date-picker
							:disabled="!isAudiorXch"
							type="date"
							class="time-picker"
							v-model="formData.hireDate"
							placeholder="选择日期"
							style="width: 100%"
							size="small"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="最高学历">
						<el-input :disabled="!isAudiorXch" placeholder="" v-model="formData.education"></el-input>
					</JkFormItem>
					<JkFormItem label="毕业院校">
						<el-input :disabled="!isAudiorXch" type="text" clearable v-model="formData.college"></el-input>
					</JkFormItem>
					<JkFormItem label="专业">
						<el-input :disabled="!isAudiorXch" type="text" clearable v-model="formData.major"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="毕业时间">
						<el-date-picker
							:disabled="!isAudiorXch"
							type="date"
							class="time-picker"
							v-model="formData.gradTime"
							placeholder="选择日期"
							style="width: 100%"
							size="small"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</JkFormItem>
					<JkFormItem label="职称等级">
						<el-form :disabled="!isAudiorXch && isDisabled">
							<el-input type="text" clearable v-model="formData.certLevel"></el-input>
						</el-form>
					</JkFormItem>
					<JkFormItem label="职称专业">
						<el-form :disabled="!isAudiorXch && isDisabled">
							<el-input type="text" clearable v-model="formData.certMajor"></el-input>
						</el-form>
					</JkFormItem>
				</tr>
			</JkForm>
			<h4>已有证书</h4>
			<el-form :disabled="!isAudiorXch">
				<el-table :data="formData.haveJson" border size="small" :headerCellStyle="{ backgroundColor: '#f6f6f6' }">
					<el-table-column fixed label="序号" width="50">
						<template #default="scope">{{ scope.$index + 1 }}</template>
					</el-table-column>
					<el-table-column label="注册等级" prop="level" width="250">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.level" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="注册类别" prop="type">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.type" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="注册专业" prop="major">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.major" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="补贴金额" prop="amount">
						<template #default="scope">
							<el-input-number
								v-model="scope.row.amount"
								:controls="false"
								style="width: 100%"
								size="small"
							></el-input-number>
						</template>
					</el-table-column>
					<el-table-column label="身份证号" prop="idCardNumber">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.idCardNumber" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="注册成功日期" prop="regDate">
						<template #default="scope">
							<el-form :disabled="!isAudiorZz && !isAudiorXch">
								<el-date-picker
									type="date"
									class="time-picker"
									v-model="scope.row.regDate"
									placeholder="选择日期"
									style="width: 100%"
									size="small"
									value-format="YYYY-MM-DD"
								></el-date-picker>
							</el-form>
						</template>
					</el-table-column>
				</el-table>
			</el-form>
			<h4 style="margin-top: 0.5em">本次申请</h4>
			<el-form :disabled="isDisabled && !isAudiorXch">
				<JkDynamicTable v-model="formData.applyJson" :idFlag="false">
					<el-table-column label="注册等级" prop="level" width="150" labelClassName="labelRequired">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.level" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="注册类别" prop="type" width="150" labelClassName="labelRequired">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.type" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="注册专业" prop="major" labelClassName="labelRequired">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.major" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="注册成功日期" prop="regDate">
						<template #default="scope">
							<el-form :disabled="!isAudiorZz && isDisabled && !isAudiorXch">
								<el-date-picker
									type="date"
									class="time-picker"
									v-model="scope.row.regDate"
									placeholder="选择日期"
									style="width: 100%"
									size="small"
									value-format="YYYY-MM-DD"
								></el-date-picker>
							</el-form>
						</template>
					</el-table-column>
				</JkDynamicTable>
			</el-form>
			<h4>
				上传承诺书扫描件
				<el-text
					class="ml-6 text-[14px] cursor-pointer"
					type="primary"
					@click="tool.downloadFileById('1881227061855039489')"
					>下载承诺书电子档</el-text
				>
			</h4>
			<el-form :disabled="isDisabled">
				<JkForm>
					<tr>
						<JkFormItem label="注册补贴证书扫描件" required>
							<XnNewUpload v-model="formData.memo"></XnNewUpload>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="上传承诺书扫描件" required>
							<XnNewUpload
								v-model="formData.attach"
								placeholder="请下载承诺书电子档，线下签字后上传扫描件用于审核"
							></XnNewUpload>
						</JkFormItem>
					</tr>
				</JkForm>
			</el-form>
			<h4>结果反馈</h4>
			<el-form :disabled="!(isAudiorLsh || isAudiorXch)" size="large">
				<el-table :data="formData.resultJson" border size="small" :headerCellStyle="{ backgroundColor: '#f6f6f6' }">
					<el-table-column label="序号" width="50" type="index"></el-table-column>
					<el-table-column label="注册等级" prop="level" labelClassName="labelRequired">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.level" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="注册类别" prop="type" labelClassName="labelRequired">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.type" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="注册专业" prop="major" labelClassName="labelRequired">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.major" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="补贴标准" prop="standard" labelClassName="labelRequired">
						<template #default="scope">
							<el-input-number
								v-model="scope.row.standard"
								:controls="false"
								style="width: 100%"
								size="small"
							></el-input-number>
						</template>
					</el-table-column>
					<el-table-column label="系数" prop="rate" width="80" labelClassName="labelRequired">
						<template #default="scope">
							<el-input-number
								v-model="scope.row.rate"
								:controls="false"
								style="width: 100%"
								size="small"
							></el-input-number>
						</template>
					</el-table-column>
					<el-table-column label="补贴金额" prop="amount" width="80">
						<template #default="scope">
							{{ computedAmount(scope.row) }}
						</template>
					</el-table-column>
					<el-table-column label="费用类型" prop="feeType" width="80" labelClassName="labelRequired">
						<template #default="scope">
							<el-select v-model="scope.row.feeType" @change="(val) => typeChange(val, scope.$index)">
								<el-option value="集团" />
								<el-option value="部门" />
							</el-select>
						</template>
					</el-table-column>
					<el-table-column label="费用归属部门" prop="belongType" width="130" labelClassName="labelRequired">
						<template #default="scope">
							<template v-if="scope.row.feeType == '部门'">
								<el-select placeholder="" clearable filterable v-model="scope.row.belongType">
									<el-option
										v-for="item in deptOptions"
										:key="item.id"
										:label="item.name"
										:value="item.name"
									></el-option>
								</el-select>
							</template>
							<template v-else>
								{{ scope.row.belongType }}
							</template>
						</template>
					</el-table-column>
					<el-table-column label="是否通过审核" width="100" prop="isPass" labelClassName="labelRequired">
						<template #default="scope">
							<el-select v-model="scope.row.isPass" clearable placeholder="请选择" size="small">
								<el-option value="是" />
								<el-option value="否" />
							</el-select>
						</template>
					</el-table-column>
					<el-table-column label="备注" prop="memo">
						<template #default="scope">
							<el-input
								type="textarea"
								:autosize="{ minRows: 2 }"
								placeholder=""
								v-model="scope.row.memo"
								size="small"
							></el-input>
						</template>
					</el-table-column>
				</el-table>
				<div class="table-container resultTotal">
					<table class="table-layout">
						<tbody>
							<tr>
								<JkFormItem label="归属集团金额合计">
									<el-input readonly style="text-align: center" placeholder="" v-model="formData.jtTotal"></el-input>
								</JkFormItem>
							</tr>
							<template v-if="computedDeptList && computedDeptList.length">
								<tr class="depSum" v-for="(item, index) in computedDeptList" :key="index">
									<td v-if="index == 0" :rowspan="computedDeptList.length" class="label">归属部门金额合计</td>
									<td class="label">{{ item }}</td>
									<td>{{ formData.deptJson && formData.deptJson[item] ? formData.deptJson[item] : '' }}</td>
									<td v-if="index == 0" :rowspan="computedDeptList.length">{{ formData.deptTotal }}</td>
								</tr>
							</template>
							<tr>
								<JkFormItem label="小计">
									<el-input readonly placeholder="" v-model="formData.sumTotal"></el-input>
								</JkFormItem>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>
		</JkFormArea>
	</div>
</template>

<script setup>
	import resultFeedApi from '@/api/hr/resultFeedApi'
	import subsidyRegisterApi from '@/api/hr/subsidyRegisterApi'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import _ from 'lodash'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { applyRules, resultRules1, resultRules2, indexSubsidyReg } from './appraisal'

	const userType = ref('总部')
	const formData = ref({})

	const deptOptions = ref(tool.data.get('alldeptDictionary')) // 部门
	const userInfo = ref(tool.data.get('USER_INFO'))
	const isHrAdmin = computed(() => {
		return userInfo.value.orgName == '人力资源' || userInfo.value.firstOrgName == '人力行政中心'
	})
	console.log(userInfo.value, 'userInfo.value')
	// 选择人员
	const allPersonList = ref([])
	const rightPersonList = ref([])
	async function getAllPerson() {
		const ret = await subsidyRegisterApi.personnelList({ userType: '总部' })
		if (ret.code == 200) {
			allPersonList.value = ret.data
			if (!isDisabled.value && !isHrAdmin.value) {
				let temp = allPersonList.value.filter((item) => item.name == userInfo.value.name)
				if (temp.length) {
					setPersonItems(temp[0])
				}
			}
		}
	}
	function setPersonItems(item) {
		nextTick(() => {
			formData.value = {
				...item,
				gradTime: moment(item.gradTime).format('YYYY-MM-DD'),
				secondOrgName: item.orgName,
				personnelId: item.id
			}
			alwAndCertData(item)
		})
	}
	// 已有正式
	async function alwAndCertData(item) {
		const ret = await resultFeedApi.listById({ personnelId: item.id })
		if (ret.code == 200) {
			formData.value.haveJson = _.cloneDeep(ret.data)
		}
		const res = await subsidyRegisterApi.certList({ personnelId: item.id })
		if (res.code == 200) {
			formData.value.applyJson = _.cloneDeep(res.data) // 证书
		}
	}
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
	const { snowflake, initData, getData, formRef, resetForm } = useFlwCreate(props, submitApi)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) formData.value = _.cloneDeep(newVal)
			nextTick(() => {
				setIsDisabled()
			})
		},
		{ deep: true, immediate: true }
	)
	watch(
		() => formData.value.applyJson,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					let haveJson = formData.value.haveJson?.length ? formData.value.haveJson : []
					let temp = haveJson.concat(formData.value.applyJson)
					formData.value.resultJson = temp.map((item) => {
						return {
							level: item.level || '',
							type: item.type || '',
							major: item.major || '',
							standard: Number(item.standard) || null,
							rate: Number(item.rate) || null,
							feeType: item.feeType || '',
							belongType: item.belongType || '',
							isPass: item.isPass || '',
							memo: item.memo || '',
							regDate: item.regDate || null
						}
					})
				})
			}
		},
		{ deep: true }
	)
	watch(
		() => formData.value.resultJson,
		(newVal, oldVal) => {
			if (newVal && newVal.length) {
				nextTick(() => {
					let jtTotal = 0,
						deptTotal = 0,
						sumTotal = 0
					let deptObj = {}
					formData.value.resultJson.forEach((item) => {
						let amount = Number(computedAmount(item))
						if (item.standard && item.rate) item.amount = amount
						if (item.feeType == '集团') {
							jtTotal += amount
						}
						if (item.feeType == '部门') {
							deptTotal += amount
						}
						if (item.belongType) {
							if (deptObj[item.belongType]) {
								deptObj[item.belongType] += amount
							} else {
								deptObj[item.belongType] = amount
							}
						}
					})
					sumTotal = formatNumber(jtTotal + deptTotal)
					formData.value.jtTotal = formatNumber(jtTotal) || ''
					formData.value.deptTotal = formatNumber(deptTotal) || ''
					formData.value.sumTotal = formatNumber(sumTotal) || ''
					formData.value.deptJson = {
						...deptObj
					}
				})
			}
		},
		{ deep: true }
	)
	const computedDeptList = computed(() => {
		if (!formData.value.resultJson?.length) return []
		let temp = []
		formData.value.resultJson.forEach((item) => {
			if (item.feeType && item.feeType == '部门') {
				if (item.belongType && !temp.includes(item.belongType)) {
					temp.push(item.belongType)
				}
			}
		})
		return temp
	})
	const computedAmount = (row) => {
		return row.standard && row.rate ? formatNumber(row.standard * row.rate) : ''
	}
	/*-------------流程代码开始-------------*/
	const formDataFmt = ref({})
	let checkArrary = [
		{ label: '申请人', prop: 'name' },
		{ label: '注册补贴证书扫描件', prop: 'memo' },
		{ label: '上传承诺书扫描件', prop: 'attach' }
	]
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			tool.checkRequired(checkArrary, formData.value)
			for (const item of formData.value.applyJson) {
				tool.checkRequired(applyRules, item)
			}
			if (!isDisabled.value) {
				const ret = await subsidyRegisterApi.check({
					personnelId: formData.value.personnelId
				})
				if (ret.code == 200 && ret.data) {
					// 验证通过
					Swall('error', '请注意！您还有未审批完成的注册补贴申请，\n' + '审批完成后，才能发起新的注册补贴申请')
					return
				}
			}
			if (isAudiorLsh.value) {
				for (const item of formData.value.resultJson) {
					tool.checkRequired(resultRules1, item)
				}
			}
			if (isAudiorXch.value) {
				for (const item of formData.value.resultJson) {
					tool.checkRequired(resultRules2, item)
				}
			}
			formDataFmt.value = { ...formData.value }
			if (formDataFmt.value.deptJson && Object.entries(formDataFmt.value.deptJson).length === 0) {
				delete formDataFmt.value.deptJson
			}
			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			delete formDataFmt.value.status
			let formTemp = tool.serializeOrDeserialize({
				...formDataFmt.value,
				haveJson: JSON.stringify(formDataFmt.value.haveJson),
				applyJson: JSON.stringify(formDataFmt.value.applyJson),
				resultJson: JSON.stringify(formDataFmt.value.resultJson),
				deptJson: JSON.stringify(formDataFmt.value.deptJson)
			})
			const ret = isDisabled.value ? await subsidyRegisterApi.edit(formTemp) : await subsidyRegisterApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				reject()
			}
		})
	}
	/*-------------流程代码结束-------------*/
	function formatNumber(value) {
		return value ? Number(parseFloat(value).toFixed(2)) : value
	}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)
	// 结果反馈：仅人资雷世华、谢春华编辑：
	const isAudiorZz = ref(false)
	const isAudiorLsh = ref(false)
	const isAudiorXch = ref(false)
	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	function setIsDisabled() {
		try {
			isAudiorZz.value = isCurrentActivityName('资质审批')
			isAudiorLsh.value = isCurrentActivityName('招聘经理')
			isAudiorXch.value = isCurrentActivityName('人力行政')
		} catch (error) {
			console.log(error)
		}
	}
	function typeChange(val, index) {
		formData.value.resultJson[index].belongType = val == '集团' ? '集团' : ''
	}
	onBeforeMount(() => {
		nextTick(() => {
			formData.value.indexDetailOption = indexSubsidyReg
			getAllPerson()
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
	.resultTotal {
		:deep(input) {
			text-align: center;
		}
	}
	.depSum {
		td {
			width: 200px;
			height: 40px;
			text-align: center;
		}
		.label {
			background: #f6f6f6;
			padding: 0 4px 0 4px;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}
	}
</style>
