<template>
	<div>
		<JkFormArea type="flow" title="业主方入库" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息</h4>
			<jk-form>
				<tr>
					<jk-form-item label="申请人单位" required>
						<el-radio-group v-model="formData.applyUnit" size="small">
							<el-radio label="总部"> </el-radio>
							<el-radio label="分公司"> </el-radio>
						</el-radio-group>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>本次操作类型 ActionType</h4>
			<jk-form>
				<tr>
					<jk-form-item label="业主单位名称" required>
						<el-input v-model="formData.ownerName" placeholder="" clearable></el-input>
					</jk-form-item>
					<jk-form-item label="业主方性质" required>
						<el-select v-model="formData.ownerNature" value-key="" placeholder="" clearable filterable @change="">
							<el-option v-for="item in ownerNatureOptions" :value="item.value"> </el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="成立时间" required>
						<el-date-picker
							type="date"
							v-model="formData.startDate"
							placeholder="选择日期"
							style="width: 100%"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="注册资本（万元）" required>
						<el-input v-model="formData.capital" placeholder="" clearable></el-input>
					</jk-form-item>
					<jk-form-item label="法定代表人" required>
						<el-input v-model="formData.legalRepresentative" placeholder="" clearable></el-input>
					</jk-form-item>
					<jk-form-item label="法人身份证号">
						<el-input v-model="formData.legalId" placeholder="" clearable></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="实缴资本（万元）" required>
						<el-input v-model="formData.paidCapital" placeholder="" clearable></el-input>
					</jk-form-item>
					<jk-form-item label="统一社会信用代码" required>
						<el-input v-model="formData.creditCode" placeholder="" clearable></el-input>
					</jk-form-item>
					<jk-form-item label="公司邮箱">
						<el-input v-model="formData.email" placeholder="" clearable></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="办公地址">
						<el-input v-model="formData.address" placeholder="" clearable></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="经营范围" required>
						<el-input v-model="formData.businessScope" placeholder="" clearable></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="营业执照扫描件">
						<XnNewUpload v-model="formData.businessLicense"></XnNewUpload>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="经营资质" required>
						<XnNewUpload v-model="formData.businessCertificate"></XnNewUpload>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="身份证扫描件" required>
						<XnNewUpload v-model="formData.legalIdScan" placeholder="法人或授权委托人"></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>银行开户信息</h4>
			<jk-form>
				<tr>
					<jk-form-item label="账户名称">
						<el-input v-model="formData.bankAccountName" placeholder="" clearable></el-input>
					</jk-form-item>
					<jk-form-item label="银行账号">
						<el-input v-model="formData.bankAccount" placeholder="" clearable></el-input>
					</jk-form-item>
					<jk-form-item label="开户行名称">
						<el-input v-model="formData.bankName" placeholder="" clearable></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="开户行地址">
						<el-input v-model="formData.bankAddress" placeholder="" clearable></el-input>
					</jk-form-item>
					<jk-form-item label="联行号">
						<el-input v-model="formData.bankCode" placeholder="" clearable></el-input>
					</jk-form-item>
					<jk-form-item label="开户许可证扫描件">
						<XnNewUpload v-model="formData.bankLicense"></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>股东信息</h4>
			<JkDynamicTable v-model="formData.shareholderList" :maxLength="6" style="margin-bottom: 0">
				<el-table-column label="股东名称" prop="name" labelClassName="labelRequired">
					<template #default="scope">
						<el-input v-model="scope.row.name" placeholder="请填写"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="股东性质" prop="ownerNature" labelClassName="labelRequired">
					<template #default="scope">
						<el-select v-model="scope.row.ownerNature" placeholder="请选择" clearable>
							<el-option value="私人"> </el-option>
							<el-option value="国企"> </el-option>
						</el-select>
					</template>
				</el-table-column>
				<el-table-column label="持股比例" prop="ratio" labelClassName="labelRequired">
					<template #default="scope"> <el-input v-model="scope.row.ratio" placeholder=""></el-input></template>
				</el-table-column>
				<el-table-column label="经营范围" prop="range" labelClassName="labelRequired">
					<template #default="scope"> <el-input v-model="scope.row.range" placeholder=""></el-input></template>
				</el-table-column>
				<el-table-column label="法定代表人" prop="person" labelClassName="labelRequired">
					<template #default="scope"> <el-input v-model="scope.row.person" placeholder=""></el-input> </template>
				</el-table-column>
				<el-table-column label="是否被列入失信被执行人名单" prop="isExecuted" labelClassName="labelRequired">
					<template #default="scope">
						<el-select v-model="scope.row.isExecuted" placeholder="请选择" clearable>
							<el-option value="是"> </el-option>
							<el-option value="否"> </el-option>
						</el-select>
					</template>
				</el-table-column>
				<el-table-column label="股东是否被列为重大税收违法失信主体" prop="isTax" labelClassName="labelRequired">
					<template #default="scope">
						<el-select v-model="scope.row.isTax" placeholder="请选择" clearable>
							<el-option value="是"> </el-option>
							<el-option value="否"> </el-option>
						</el-select>
					</template>
				</el-table-column>
				<el-table-column label="股东是否存在司法清算" prop="isClear" labelClassName="labelRequired">
					<template #default="scope">
						<el-select v-model="scope.row.isClear" placeholder="请选择" clearable>
							<el-option value="是"> </el-option>
							<el-option value="否"> </el-option>
						</el-select>
					</template>
				</el-table-column>
			</JkDynamicTable>
			<JkForm style="border-top: 0">
				<tr>
					<JkFormItem label="近三年股东变更情况" required>
						<XnNewUpload v-model="formData.changeInfo"></XnNewUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="其他附件">
						<XnNewUpload v-model="formData.otherAttach"></XnNewUpload>
					</JkFormItem>
				</tr>
			</JkForm>
			<h4>高管信息</h4>
			<jk-form>
				<JkDynamicTable v-model="formData.executiveList" :maxLength="6" style="margin-bottom: 0">
					<el-table-column label="职位" prop="designation" labelClassName="labelRequired">
						<template #default="scope">
							<el-input v-model="scope.row.designation"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="姓名" prop="name" width="220" labelClassName="labelRequired">
						<template #default="scope">
							<el-input v-model="scope.row.name"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="电话/邮箱" prop="email" labelClassName="labelRequired">
						<template #default="scope">
							<el-input v-model="scope.row.email"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="住址" prop="address">
						<template #default="scope">
							<el-input v-model="scope.row.address"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="持股比例情况" prop="ratio" labelClassName="labelRequired">
						<template #default="scope"> <el-input v-model="scope.row.ratio"></el-input></template>
					</el-table-column>
					<el-table-column label="是否被列入失信被执行人名单" prop="isTax" labelClassName="labelRequired">
						<template #default="scope">
							<el-select v-model="scope.row.isTax" placeholder="请选择" clearable>
								<el-option value="是"> </el-option>
								<el-option value="否"> </el-option>
							</el-select>
						</template>
					</el-table-column>
				</JkDynamicTable>
				<JkForm style="border-top: 0">
					<tr>
						<JkFormItem label="附件">
							<XnNewUpload v-model="formData.seniorAttach"></XnNewUpload>
						</JkFormItem>
					</tr>
				</JkForm>
			</jk-form>
			<h4>业主方入库资信综合评价</h4>
			<JkDynamicTable v-model="formData.evaluateList" :maxLength="6" style="margin-bottom: 0" :isAction="false">
				<el-table-column label="评价事项" prop="info">
					<template #default="scope">
						{{ scope.row.info }}
					</template>
				</el-table-column>
				<el-table-column label="结论" prop="result" width="100" labelClassName="labelRequired">
					<template #default="scope">
						<el-select v-model="scope.row.result" clearable>
							<el-option value="是"> </el-option>
							<el-option value="否"> </el-option>
						</el-select>
					</template>
				</el-table-column>
				<el-table-column label="具体内容或说明" prop="description">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.description"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="附件" prop="ownerAttach">
					<template #default="scope"> <XnNewUpload v-model="scope.row.ownerAttach"></XnNewUpload> </template>
				</el-table-column>
			</JkDynamicTable>
			<JkForm style="border-top: 0">
				<tr>
					<JkFormItem label="自评意见" required>
						<el-input
							type="textarea"
							:autosize="{ minRows: 4, maxRows: 6 }"
							placeholder=""
							v-model="formData.selfOpinion"
						></el-input>
					</JkFormItem>
				</tr>
			</JkForm>
			<h4>风险提示</h4>
			<JkDynamicTable v-model="formData.riskList" :maxLength="6" style="margin-bottom: 0">
				<el-table-column label="审批人" prop="approver" labelClassName="labelRequired">
					<template #default="scope">
						<el-select v-model="scope.row.approver" clearable>
							<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item.id"> </el-option>
						</el-select>
					</template>
				</el-table-column>
				<el-table-column label="风险提示" prop="risk" width="220" labelClassName="labelRequired">
					<template #default="scope">
						<el-input v-model="scope.row.risk"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="建议" prop=" suggestion" labelClassName="labelRequired">
					<template #default="scope"> <el-input v-model="scope.row.suggestion"></el-input></template>
				</el-table-column>
				<el-table-column label="审批意见" prop=" opinion" labelClassName="labelRequired">
					<template #default="scope">
						<el-input type="textarea" :autosize="{ minRows: 4, maxRows: 6 }" v-model="scope.row.opinion"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="是否允许备案" prop="isRecord" labelClassName="labelRequired">
					<template #default="scope">
						<el-select v-model="scope.row.isRecord" clearable>
							<el-option value="是"> </el-option>
							<el-option value="否"> </el-option>
						</el-select>
					</template>
				</el-table-column>
			</JkDynamicTable>
		</JkFormArea>
	</div>
</template>

<script setup>
	import processApi from '@/api/flw/processApi'
	import ownerApi from '@/api/node/ownerApi'
	import tool from '@/utils/tool'
	import SnowflakeId from 'snowflake-id'
	import {
		ownerNatureOptions,
		ownerCheckOptions,
		ownerChenckShareholderList,
		ownerChenckExecutiveList,
		ownerChenckEvaluateList,
		ownerChenckRiskList
	} from './contract'
	import { Swall } from '@/utils/common'
	import { processCopy } from '@/utils/index'

	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})
	const formData = ref({})
	const allUserList = tool.data.get('allUserList')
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
			nextTick(() => {
				formData.value = { ...newVal }
			})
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
			tool.checkRequired(ownerCheckOptions, formData.value)
			const ret = await ownerApi.check({
				ownerName: formData.value.ownerName
			})
			if (ret.code == 200 && ret.data) {
				// 验证通过
				Swall('error', '业主方单位已存在')
				return
			}
			for (const item of formData.value.shareholderList || []) {
				tool.checkRequired(ownerChenckShareholderList, item)
			}
			for (const item of formData.value.executiveList || []) {
				tool.checkRequired(ownerChenckExecutiveList, item)
			}
			for (const item of formData.value.evaluateList || []) {
				tool.checkRequired(ownerChenckEvaluateList, item)
			}
			for (const item of formData.value.riskList || []) {
				tool.checkRequired(ownerChenckRiskList, item)
			}
			formDataFmt.value = { ...formData.value }

			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let params = tool.serializeOrDeserialize({
				...formData.value
			})
			const ret = isDisabled.value ? await ownerApi.edit(params) : await ownerApi.add(params)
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

	onBeforeMount(async () => {
		nextTick(() => {
			if (!formData.value.evaluateList) {
				formData.value.evaluateList = [
					{
						info: '签约相对方是否具有独立的民事行为能力',
						filed: 'isIndependent'
					},
					{
						info: '签约相对方是否具备合同签订主体资格',
						filed: 'isQualification'
					},
					{
						info: '业主及实际控制人是否被纳入国家失信被执行人名录',
						filed: 'isEnforcement'
					},
					{
						info: '业主及实际控制人是否存在涉诉案件',
						filed: 'isController'
					},
					{
						info: '是否被列为重大税收违法失信主体',
						filed: 'isDishonesty'
					},
					{
						info: '业主及实际控制人是否存在重大债务违约情况或正在破产重整',
						filed: 'isReorganization'
					}
				]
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
