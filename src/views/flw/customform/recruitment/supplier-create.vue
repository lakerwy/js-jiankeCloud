<template>
	<div>
		<JkFormArea type="flow" title="供应商入库审批单" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息 Basic Information</h4>
			<JkForm>
				<tr>
					<JkFormItem label="公司名称" :labelWidth="140" required>
						<el-input type="text" clearable v-model="formData.companyName" @blur="checkCompanyName"></el-input>
					</JkFormItem>

					<JkFormItem label="成立日期">
						<el-date-picker
							type="date"
							v-model="formData.establishTime"
							placeholder="选择日期"
							size="large"
							class="time-picker"
							style="width: 100%"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</JkFormItem>

					<JkFormItem label="注册资本（元)">
						<a-input-number
							:disabled="isDisabled"
							:controls="false"
							clearable
							:bordered="false"
							v-model:value="formData.registeredCapital"
							style="width: 100%"
						/>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="法定代表人">
						<el-input type="text" clearable v-model="formData.legalRepresentative"></el-input>
					</JkFormItem>
					<JkFormItem label="法人身份证号">
						<el-input type="text" clearable v-model="formData.idNumber"></el-input>
					</JkFormItem>
					<JkFormItem label="企业组织形式">
						<el-input type="text" clearable v-model="formData.companyType"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="统一社会信用代码">
						<el-input type="text" clearable v-model="formData.corpCode"></el-input>
					</JkFormItem>
					<JkFormItem label="公司邮箱">
						<el-input type="text" clearable v-model="formData.mailbox"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="住所">
						<el-cascader
							clearable
							style="width: 100%"
							:options="pcTextArr"
							v-model="formData.home"
							:props="{ expandTrigger: 'hover' }"
						></el-cascader>
					</JkFormItem>

					<JkFormItem label="详细地址">
						<el-input v-model="formData.homeAddress"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="办公地址">
						<el-cascader
							clearable
							style="width: 100%"
							:options="pcTextArr"
							v-model="formData.officeAddress"
							:props="{ expandTrigger: 'hover' }"
						></el-cascader>
					</JkFormItem>
					<JkFormItem label="详细地址">
						<el-input v-model="formData.workAddress"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="服务地区">
						<el-cascader
							clearable
							style="width: 100%"
							:options="pcTextArr"
							:props="{ expandTrigger: 'hover', multiple: true }"
							v-model="formData.serviceAreaCity"
						></el-cascader>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="不涉及服务城区/区县">
						<el-input type="text" clearable v-model="formData.memo"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<!-- :collapse-tags="true"
							:max-collapse-tags="2" -->
					<JkFormItem label="经营范围" required>
						<el-cascader
							style="width: 100%"
							filterable
							collapse-tags-tooltip
							v-model="formData.businessScope"
							:options="formOptions"
							:props="{
								multiple: true,
								// checkStrictly: true,
								expandTrigger: 'hover',
								value: 'id',
								label: 'name'
							}"
							clearable
						>
							<template #default="{ node, data }">
								<span>{{ data.name }}</span>
								<span v-if="!node.isLeaf"> ({{ data.children.length }}) </span>
							</template>
						</el-cascader>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="营业执照扫描件" required>
						<XnImageUpload v-model="formData.businessLicenseImage" isReplace size="small"></XnImageUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="法人身份证扫描件">
						<XnImageUpload v-model="formData.legalPersonImage" isReplace size="small"></XnImageUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="公司LOGO">
						<XnImageUpload v-model="formData.companylogo" isReplace size="small"></XnImageUpload>
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>联系信息</h4>
			<JkForm>
				<tr>
					<JkFormItem label="管理员姓名" :labelWidth="180">
						<el-input type="text" clearable v-model="relationAddParamList.adminName"></el-input>
					</JkFormItem>

					<JkFormItem label="管理员手机号" :labelWidth="160">
						<el-input type="text" clearable v-model="relationAddParamList.adminPhone"></el-input>
					</JkFormItem>

					<JkFormItem label="管理员身份证号" :labelWidth="160">
						<el-input type="text" clearable v-model="relationAddParamList.adminIdentityCard"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="备用管理员姓名">
						<el-input type="text" clearable v-model="relationAddParamList.standbyadminName"></el-input>
					</JkFormItem>

					<JkFormItem label="备用管理员手机号">
						<el-input type="text" clearable v-model="relationAddParamList.standbyadminPhone"></el-input>
					</JkFormItem>

					<JkFormItem label="备用管理员身份证号">
						<el-input type="text" clearable v-model="relationAddParamList.standbyadminIdentityCard"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="印章管理员姓名">
						<el-input type="text" clearable v-model="relationAddParamList.signetadminName"></el-input>
					</JkFormItem>

					<JkFormItem label="印章管理员手机号">
						<el-input type="text" clearable v-model="relationAddParamList.signetadminPhone"></el-input>
					</JkFormItem>
					<JkFormItem label="印章管理员身份证号">
						<el-input type="text" clearable v-model="relationAddParamList.signetadminIdentityCard"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="业务负责人姓名" required>
						<el-input type="text" clearable v-model="relationAddParamList.businessadminName"></el-input>
					</JkFormItem>

					<JkFormItem label="业务负责人手机号" required>
						<el-input
							type="text"
							clearable
							v-model="relationAddParamList.businessadminPhone"
							@blur="checkAdminPhone"
						></el-input>
					</JkFormItem>
					<JkFormItem label="业务负责人微信号">
						<el-input type="text" clearable v-model="relationAddParamList.wechatNumber"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="投标专用手机号">
						<el-input type="text" clearable v-model="relationAddParamList.dedicatedPhone"></el-input>
					</JkFormItem>

					<JkFormItem label="印章管理员邮箱">
						<el-input type="text" clearable v-model="relationAddParamList.signetadminMailbox"></el-input>
					</JkFormItem>
					<JkFormItem label="业务负责人邮箱">
						<el-input type="text" clearable v-model="relationAddParamList.businessadminMailbox"></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<jk-form-item label="管理员照片">
						<XnImageUpload v-model="relationAddParamList.adminImage" isReplace size="small"></XnImageUpload>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="备用管理员照片">
						<XnImageUpload v-model="relationAddParamList.standbyadminImage" isReplace size="small"></XnImageUpload>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="业务负责人身份证扫描件">
						<XnImageUpload v-model="relationAddParamList.businessadminImage" isReplace size="small"></XnImageUpload>
					</jk-form-item>
				</tr>
			</JkForm>

			<JKDynamicArea v-model="formData.bankInformationList" title="银行开户信息" :idFlag="false" :addShow="false">
				<template v-slot="{ scope, index }">
					<jk-form>
						<tr>
							<jk-form-item label="账户名称" :labelWidth="160">
								<el-input placeholder="" v-model="scope.accountName"></el-input>
							</jk-form-item>

							<jk-form-item label="银行账号">
								<el-input placeholder="" v-model="scope.banknumber"></el-input>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="开户行名称">
								<el-input placeholder="" v-model="scope.bankNo"></el-input>
							</jk-form-item>

							<jk-form-item label="联行号">
								<el-input placeholder="" v-model="scope.correspondentNumber"></el-input>
							</jk-form-item>
						</tr>

						<tr>
							<jk-form-item label="开户行地址">
								<el-input placeholder="" v-model="scope.bankAddress"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="开户许可证扫描件" required>
								<XnImageUpload v-model="scope.bankImage" isReplace size="small"></XnImageUpload>
							</jk-form-item>
						</tr>
					</jk-form>
				</template>
			</JKDynamicArea>

			<!-- <h4 style="margin-top: 0.5em">财务信息</h4>
			<JkDynamicTable v-model="formData.bpFinanceList" :idFlag="false">
				<el-table-column label="年度" prop="year">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.year" size="small"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="年度营业额（万元）" prop="annualTurnover">
					<template #default="scope">
						<a-input-number
							:disabled="isDisabled"
							:controls="false"
							clearable
							:bordered="false"
							v-model:value="scope.row.annualTurnover"
							style="width: 100%"
						/>
					</template>
				</el-table-column>

				<el-table-column label="期末资产总额（万元）" prop="endingAssets">
					<template #default="scope">
						<a-input-number
							:disabled="isDisabled"
							:controls="false"
							clearable
							:bordered="false"
							v-model:value="scope.row.endingAssets"
							style="width: 100%"
						/>
					</template>
				</el-table-column>

				<el-table-column label="年度净利润（万元）" prop="annualNetmargin">
					<template #default="scope">
						<a-input-number
							:disabled="isDisabled"
							:controls="false"
							clearable
							:bordered="false"
							v-model:value="scope.row.annualNetmargin"
							style="width: 100%"
						/>
					</template>
				</el-table-column>

				<el-table-column label="期末货币总额（万元）" prop="endingMoney">
					<template #default="scope">
						<a-input-number
							:disabled="isDisabled"
							:controls="false"
							clearable
							:bordered="false"
							v-model:value="scope.row.endingMoney"
							style="width: 100%"
						/>
					</template>
				</el-table-column>
			</JkDynamicTable> -->

			<h4 style="margin-top: 0.5em">资格证明</h4>
			<JkForm>
				<tr>
					<JkFormItem label="合作承诺函" :labelWidth="160">
						<XnImageUpload v-model="formData.commitmentLetter"></XnImageUpload>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="宣读视频">
						<XnNewUpload v-model="formData.video"></XnNewUpload>
					</JkFormItem>
				</tr>
			</JkForm>
		</JkFormArea>
	</div>
</template>

<script setup>
	import dictApi from '@/api/dev/bizDictApi'
	import supplierApi from '@/api/recruitment/supplierApi'
	import supplierRelationApi from '@/api/recruitment/supplierRelationApi'
	import processApi from '@/api/flw/processApi'
	import { pcTextArr, provinceAndCityData } from 'element-china-area-data'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { processCopy } from '@/utils/index'

	const userType = ref('总部')
	const formData = ref({ source: '1', bankInformationList: [{}] })
	const phoneReg = /^[1][3,4,5,6,7,8,9][0-9]{9}$/
	const companyExist = ref(false)
	const phoneExist = ref(false)
	const relationAddParamList = ref({})
	const formOptions = ref()

	const userInfo = ref(tool.data.get('USER_INFO'))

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
					relationAddParamList.value = newVal.relationAddParamList?.length ? newVal.relationAddParamList[0] : {}

					formData.value.bankInformationList = newVal.bankInformationList?.length ? newVal.bankInformationList : [{}]
					formData.value.home = formData.value.home?.length > 0 ? formData.value?.home?.split(',') : null

					formData.value.officeAddress =
						formData.value.officeAddress?.length > 0 ? formData.value?.officeAddress?.split(',') : null

					formData.value.serviceAreaCity =
						formData.value.serviceAreaCity?.length > 0 ? JSON.parse(formData.value?.serviceAreaCity) : []

					formData.value.businessScope =
						formData.value.businessScope?.length > 0 ? JSON.parse(formData.value?.businessScope) : []
				})
			}
		},
		{ deep: true, immediate: true }
	)
	// 验证公司名称和手机号
	async function checkCompanyName() {
		if (formData.value.companyName) {
			const ret = await supplierApi.getCompanyName({ companyName: formData.value.companyName })
			if (ret.data) {
				Swall('error', '公司名称已存在')
			}

			companyExist.value = ret.data
		}
	}

	async function checkAdminPhone() {
		const phoneValid = phoneReg.test(relationAddParamList.value.businessadminPhone)
		if (!phoneValid) {
			phoneExist.value = true
			Swall('error', '请输入正确的手机号')
			return
		}

		if (relationAddParamList.value.businessadminPhone) {
			const ret = await supplierRelationApi.getBusinessAdminPhone({
				businessAdminPhone: relationAddParamList.value.businessadminPhone
			})
			if (ret.data) {
				Swall('error', '手机号已存在')
			}

			phoneExist.value = ret.data
		}
	}
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}

	const formDataFmt = ref({})
	const namedData = ref([])
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			if (companyExist.value || phoneExist.value) {
				Swall('error', '请修改公司名称或手机号')
				return
			}

			let checkArrary = ['companyName', 'businessScope', 'businessLicenseImage']
			tool.checkRequired(checkArrary, formData.value)

			// 联系信息
			let relatoinArray = ['businessadminName', 'businessadminPhone']
			tool.checkRequired(relatoinArray, relationAddParamList.value)

			// 银行开户信息
			let bankArray = ['bankImage']
			formData.value.bankInformationList.forEach((item) => {
				tool.checkRequired(bankArray, item)
			})
			formDataFmt.value = { ...formData.value }

			formDataFmt.value.relationAddParamList = [relationAddParamList.value]
			formDataFmt.value.home = formData.value.home?.length > 0 ? formData.value.home?.join(',') : ''
			formDataFmt.value.officeAddress =
				formData.value.officeAddress?.length > 0 ? formData.value.officeAddress?.join(',') : ''
			formDataFmt.value.serviceAreaCity =
				formData.value.serviceAreaCity?.length > 0 ? JSON.stringify(formData.value.serviceAreaCity) : ''
			formDataFmt.value.businessScope =
				formData.value.businessScope?.length > 0 ? JSON.stringify(formData.value.businessScope) : ''

			// 业务范围
			if (formData.value.businessScope?.length) {
				const keyDict = { 0: 'stairclassifyId', 1: 'accessclassifyId', 2: 'reclassifyId', 3: 'D', 4: 'E', 5: 'F' }
				formData.value.businessScope.forEach((subArray, index) => {
					let temp = {}

					subArray.forEach((item, ii) => {
						temp[keyDict[ii]] = item
					})

					namedData.value.push(temp)
				})

				formDataFmt.value.classifyList = namedData.value

				formDataFmt.value.businessScope = JSON.stringify(formData.value.businessScope)
			} else {
				formDataFmt.value.classifyList = []
				formDataFmt.value.businessScope = ''
			}

			console.log('formDataFmt.value', formDataFmt.value)
			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			delete formDataFmt.value.status
			const ret = isDisabled.value ? '' : await supplierApi.add(formDataFmt.value)

			if (ret?.code != 200) {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			} else {
				resolve()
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

	onBeforeMount(async () => {
		nextTick(async () => {
			const param = {
				category: 'BP'
			}
			dictApi.dictTree(param).then((res) => {
				if (res.code == 200) {
					formOptions.value = res.data
				}
			})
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
