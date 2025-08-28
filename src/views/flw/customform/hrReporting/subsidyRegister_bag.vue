<template>
	<div>
		<JkFormArea type="flow" title="注册补贴申请" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息 Basic Information</h4>
			<JkForm>
				<tr>
					<JkFormItem label="申请人">
						<el-select
							v-if="isHrAdmin"
							clearable
							v-model="formData.userName"
							placeholder=""
							filterable
							value-key="id"
							@change="setPersonItems"
						>
							<el-option
								v-for="item in allPersonList"
								:key="item.id"
								:label="item.userName + '-' + item.orgName"
								:value="item"
							></el-option>
						</el-select>
						<el-input v-else disabled placeholder="" v-model="formData.userName"></el-input>
					</JkFormItem>

					<JkFormItem label="职位">
						<el-input disabled type="text" clearable v-model="formData.position"></el-input>
					</JkFormItem>

					<JkFormItem label="身份证号">
						<el-input disabled type="text" clearable v-model="formData.idCardNumber"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="一级部门">
						<el-input disabled type="text" clearable v-model="formData.firstOrgName"></el-input>
					</JkFormItem>
					<JkFormItem label="二级部门">
						<el-input disabled type="text" clearable v-model="formData.orgName"></el-input>
					</JkFormItem>
					<JkFormItem label="入职时间">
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
					<JkFormItem label="专业">
						<el-input disabled type="text" clearable v-model="formData.major"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="毕业时间">
						<el-input disabled type="text" clearable v-model="formData.graduateDate"></el-input>
					</JkFormItem>
					<JkFormItem label="职称等级">
						<el-input disabled type="text" clearable v-model="formData.titleLever"></el-input>
					</JkFormItem>
					<JkFormItem label="职称专业">
						<el-input disabled type="text" clearable v-model="formData.titleProfession"></el-input>
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>已有证书</h4>

			<el-table :data="formData.certManages" border size="small" :headerCellStyle="{ backgroundColor: '#f6f6f6' }">
				<el-table-column fixed label="序号" width="50">
					<template #default="scope">{{ scope.$index + 1 }}</template>
				</el-table-column>
				<el-table-column label="注册等级" prop="level" width="250"> </el-table-column>
				<el-table-column label="注册类别" prop="certType"> </el-table-column>
				<el-table-column label="注册专业" prop="major"> </el-table-column>
				<el-table-column label="身份证号" prop="idNumber"> </el-table-column>
			</el-table>

			<h4 style="margin-top: 0.5em">本次申请</h4>
			<el-form :disabled="isBoth" size="large">
				<!-- <JkForm>
					<tr>
						<JkFormItem label="审批人">
							<el-select clearable v-model="formData.auditor" placeholder="" filterable value-key="id">
								<el-option
									v-for="item in auditorList"
									:key="item.id"
									:label="item.name + '-' + item.firstOrgName"
									:value="item.id"
								></el-option>
							</el-select>
						</JkFormItem>
					</tr>
				</JkForm> -->

				<JkDynamicTable v-model="formData.applyRegCertAlwVoList" :idFlag="false">
					<el-table-column label="注册等级" prop="registerLever" width="100">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.registerLever" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="注册类别" prop="registerType" width="100">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.registerType" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="注册专业" prop="registerSubject" width="200">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.registerSubject" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="申请事项" prop="aplyItem" width="100">
						<template #default="scope">
							<el-select v-model="scope.row.aplyItem" clearable placeholder="请选择" size="small">
								<el-option label="注册成功" value="注册成功" />
								<el-option label="参与项目" value="参与项目" />
							</el-select>
						</template>
					</el-table-column>
					<el-table-column label="注册状态" prop="isFlag" labelClassName="labelRequired">
						<template #default="scope">
							<el-select v-model="scope.row.isFlag" clearable placeholder="请选择" size="small">
								<el-option label="已注册" value="已注册" />
								<el-option label="未注册" value="未注册" />
							</el-select>
						</template>
					</el-table-column>
					<el-table-column label="注册成功日期" prop="registerSucDate" width="120" labelClassName="labelRequired">
						<template #default="scope">
							<el-date-picker
								type="date"
								class="time-picker"
								v-model="scope.row.registerSucDate"
								placeholder="选择日期"
								style="width: 100%"
								size="small"
								format="YYYY-MM-DD"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</template>
					</el-table-column>
					<el-table-column label="参与项目名称" prop="joinPrjName" width="200" labelClassName="labelRequired">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.joinPrjName" size="small"></el-input>
						</template>
					</el-table-column>

					<el-table-column label="参与项目日期" prop="joinPrjDate" width="120" labelClassName="labelRequired">
						<template #default="scope">
							<el-date-picker
								type="date"
								class="time-picker"
								v-model="scope.row.joinPrjDate"
								placeholder="选择日期"
								style="width: 100%"
								size="small"
								format="YYYY-MM-DD"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</template>
					</el-table-column>

					<el-table-column label="备注" prop="memo" width="200">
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
				</JkDynamicTable>
			</el-form>

			<h4>结果反馈</h4>
			<el-form :disabled="isApproval" size="large">
				<JkDynamicTable
					v-model="formData.regCertStatusDataList"
					:idFlag="false"
					show-summary
					:summary-method="
						(v) => {
							return tool.getSummaries(v, ['certAlwAmount'])
						}
					"
				>
					<el-table-column label="注册等级" prop="certLever" width="100">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.certLever" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="注册类别" prop="certType" width="100">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.certType" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="注册专业" prop="certSubject" width="200">
						<template #default="scope">
							<el-input placeholder="" v-model="scope.row.certSubject" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="是否参与项目" prop="isJoinPrj" width="100">
						<template #default="scope">
							<el-select v-model="scope.row.isJoinPrj" clearable placeholder="请选择" size="small">
								<el-option label="是" value="是" />
								<el-option label="否" value="否" />
							</el-select>
						</template>
					</el-table-column>
					<el-table-column label="补贴标准" prop="certAlwStd" width="80">
						<template #default="scope">
							<el-input-number
								v-model="scope.row.certAlwStd"
								:controls="false"
								style="width: 100%"
								size="small"
							></el-input-number>
						</template>
					</el-table-column>
					<el-table-column label="系数" prop="certRate" width="80">
						<template #default="scope">
							<el-input-number
								v-model="scope.row.certRate"
								:controls="false"
								style="width: 100%"
								size="small"
							></el-input-number>
						</template>
					</el-table-column>
					<el-table-column label="补贴金额" prop="certAlwAmount" :controls="false" width="80">
						<template #default="scope">
							<el-input-number
								v-model="scope.row.certAlwAmount"
								:controls="false"
								style="width: 100%"
								size="small"
							></el-input-number>
						</template>
					</el-table-column>

					<el-table-column label="是否通过审核" width="100" prop="isPass">
						<template #default="scope">
							<el-select v-model="scope.row.isPass" clearable placeholder="请选择" size="small">
								<el-option label="是" value="1" />
								<el-option label="否" value="0" />
							</el-select>
						</template>
					</el-table-column>

					<el-table-column label="备注" prop="certMemo" width="200">
						<template #default="scope">
							<el-input
								type="textarea"
								:autosize="{ minRows: 2 }"
								placeholder=""
								v-model="scope.row.certMemo"
								size="small"
							></el-input>
						</template>
					</el-table-column>
				</JkDynamicTable>
			</el-form>
		</JkFormArea>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import standardApi from '@/api/hr/salary/standardApi'
	import regCertApi from '@/api/hr/regCertApi'
	import { Swall } from '@/utils/common'
	import moment from 'moment'

	const userType = ref('总部')
	const formData = ref({})

	const userInfo = ref(tool.data.get('USER_INFO'))
	const isHrAdmin = computed(() => {
		return userInfo.value.roleCodeList.includes('e6tm7oauvi')
	})

	// 选择人员
	const allPersonList = ref([])

	// 审批人
	const auditorList = tool.data.get('allUserList').filter((item) => ['李文波', '刘剑锋', '王利民'].includes(item.name))

	const rightPersonList = ref([])
	async function getAllPerson() {
		const ret = await standardApi.personnelList()
		if (ret.code == 200) {
			allPersonList.value = ret.data.filter((item) => {
				return item.userType == '总部'
			})
		}
	}

	async function changePersonOption() {
		nextTick(() => {
			formData.value = {
				userType: userType.value,
				certManages: [],
				applyRegCertAlwVoList: [], // 本次申请
				regCertStatusDataList: [] // 注册执业资格证书
			}

			rightPersonList.value = allPersonList.value.filter((item) => {
				return item.userType == userType
			})
		})
	}
	function fetchSuggestions(queryString, callback) {
		let filteredList =
			rightPersonList.value.length > 0
				? rightPersonList.value.filter((item) => {
						return item['userName'].toLowerCase().indexOf(queryString.toLowerCase()) > -1
				  })
				: []
		callback(filteredList)
	}
	function setPersonItems(item) {
		nextTick(() => {
			alwAndCertData(item.userName, item.userType)
		})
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
			let checkArrary = []
			tool.checkRequired(checkArrary, formData.value)
			formDataFmt.value = { ...formData.value }
			if (formDataFmt.value.applyRegCertAlwVoList && formDataFmt.value.applyRegCertAlwVoList.length) {
				for (let item of formDataFmt.value.applyRegCertAlwVoList) {
					console.log('item', item)
					tool.checkRequired(['registerLever', 'registerType', 'registerSubject'], item)
				}
			} else {
				Swall('error', '请添加注册补贴信息')
				return
			}

			// 注册补贴-基本信息
			formDataFmt.value.regAlwUserVo = {
				name: formData.value.userName,
				position: formData.value.position,
				firstOrgId: formData.value.orgId,
				secOrgId: '',
				hireDate: formData.value.hireDate,
				education: formData.value.highestEducation,
				college: formData.value.graduateSchool,
				subject: formData.value.major,
				gradTime: '',
				titleLever: formData.value.titleLever,
				titleProfession: formData.value.titleProfession
			}

			formDataFmt.value.certManages =
				formDataFmt.value.certManages && formDataFmt.value.certManages.length ? formDataFmt.value.certManages : null

			formDataFmt.value.applyRegCertAlwVoList =
				formDataFmt.value.applyRegCertAlwVoList && formDataFmt.value.applyRegCertAlwVoList.length
					? formDataFmt.value.applyRegCertAlwVoList
					: null

			// 注册执业资格证书
			formDataFmt.value.regCertStatusDataList =
				formDataFmt.value.regCertStatusDataList && formDataFmt.value.regCertStatusDataList.length
					? formDataFmt.value.regCertStatusDataList
					: null

			// 注册补贴-已有证书
			formDataFmt.value.regCertDataList = formDataFmt.value.certManages
				? formData.value.certManages.map((item) => {
						item.registerLever = item.level
						item.registerType = item.certType
						item.registerSubject = item.major
						return item
				  })
				: null

			console.log('formDataFmt.value', formDataFmt.value)
			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			delete formDataFmt.value.status
			const ret = isDisabled.value
				? await regCertApi.edit(formDataFmt.value)
				: await regCertApi.start(formDataFmt.value)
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

	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)

	const isBoth = ref()
	isBoth.value = tool.getIsApprovelAndSave(props.buttonInfo)

	async function alwAndCertData(userName, userType) {
		const ret = await regCertApi.alwAndCertData({
			userName,
			userType
		})
		if (ret.code == 200) {
			formData.value = ret.data[0] || {}

			let personnelTitle = ret.data[0]?.personnelTitleVoList ? ret.data[0].personnelTitleVoList[0] : {}

			formData.value.titleLever = personnelTitle.titleLever
			formData.value.titleProfession = personnelTitle.titleProfession

			formData.value.graduateDate = formData.value.graduateDate
				? moment(formData.value.graduateDate).format('YYYY-MM-DD')
				: ''
			formData.value.certManages = formData.value.certManages || [] // 已有证书
			formData.value.applyRegCertAlwVoList = [] // 本次申请
			formData.value.regCertStatusDataList = [] // 注册执业资格证书
		}
	}
	onBeforeMount(() => {
		nextTick(() => {
			getAllPerson()
			if (!formData.value.userType) {
				alwAndCertData(userInfo.value.name, '总部')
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
