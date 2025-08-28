<template>
	<JkFormArea type="flow" title="生产院及子公司项目拨付" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息 Basic Information</h4>
		<JkForm>
			<tr>
				<JkFormItem label="申请部门" required>
					<el-select placeholder="" clearable filterable v-model="formData.dept" value-key="id" @change="setItems">
						<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="项目负责人" required popTitle="招投标文件约定的项目责任人">
					<el-input type="text" clearable v-model="formData.prjManager"></el-input>
				</JkFormItem>
				<JkFormItem label="项目责任人" required popTitle="建科内部实际负责该项目的管理人员">
					<el-input type="text" clearable v-model="formData.prjOwner"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="项目性质" required>
					<el-select clearable v-model="formData.prjNature">
						<el-option value="自营"></el-option>
						<el-option value="合作"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="是否我方牵头" required>
					<el-select clearable v-model="formData.isHead">
						<el-option value="是，我方设计"></el-option>
						<el-option value="是，我方施工"></el-option>
						<el-option value="否"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="牵头方单位" required>
					<el-input type="text" clearable v-model="formData.headUnit"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="申请日期" required colspan="2">
					<el-date-picker
						type="date"
						v-model="formData.applyDate"
						placeholder="选择日期"
						class="time-picker"
						style="width: 100%"
						value-format="YYYY-MM-DD"
					></el-date-picker>
				</JkFormItem>
				<JkFormItem label="备注" colspan="5">
					<el-input type="text" clearable v-model="formData.infoMemo"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="部门审核人" required>
					<JkUserSelect v-model="formData.auditor"></JkUserSelect>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>项目合同基本信息（A）</h4>
		<JkForm>
			<tr>
				<JkFormItem label="项目合同名称" required>
					<el-select
						value-key="id"
						placeholder=""
						clearable
						filterable
						remote
						:remote-method="fetchHeTong"
						v-model="formData.htProjectName"
						@change="setContractItems"
					>
						<el-option
							v-for="(item, index) in htOptions"
							:key="index"
							:label="item.projectName"
							:value="item"
						></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="项目合同编号">
					<el-input type="text" clearable v-model="formData.htContractNo" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="项目合同金额">
					<a-input-number
						v-model:value="formData.htContractAmount"
						:formatter="formatNumber"
						:parser="(value) => value.replace(/$s?|(,*)/g, '')"
						:bordered="false"
						:controls="false"
						:disabled="!isFinance || isHtDisable"
						style="min-width: 140px"
					/>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="项目合同盖章日期">
					<el-date-picker
						class="time-picker"
						format="YYYY-MM-DD"
						value-format="YYYY-MM-DD"
						v-model="formData.htSealDate"
						type="date"
						style="width: 100%"
						placeholder="请选择日期"
						disabled
					/>
				</JkFormItem>
				<JkFormItem label="项目合同归档日期" required>
					<el-date-picker
						class="time-picker"
						format="YYYY-MM-DD"
						value-format="YYYY-MM-DD"
						v-model="formData.filingDate"
						type="date"
						style="width: 100%"
						placeholder=""
						disabled
					/>
				</JkFormItem>
				<JkFormItem label="投标保证金（元）" required>
					<a-input-number
						v-model:value="formData.bidBondAmount"
						:formatter="formatNumber"
						:parser="(value) => value.replace(/$s?|(,*)/g, '')"
						:bordered="false"
						:controls="false"
						:disabled="isDisabled"
					/>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="履约保证金（元）" required>
					<a-input-number
						v-model:value="formData.perBondAmount"
						:formatter="formatNumber"
						:parser="(value) => value.replace(/$s?|(,*)/g, '')"
						:bordered="false"
						:controls="false"
						:disabled="isDisabled"
					/>
				</JkFormItem>
				<JkFormItem label="质保金比例" required>
					<a-input-number
						v-model:value="formData.warrantyRate"
						:bordered="false"
						:controls="false"
						addon-after=" %"
						size="large"
						:disabled="isDisabled"
					/>
				</JkFormItem>
				<JkFormItem label="质保金额（元）" required>
					<a-input-number
						v-model:value="formData.warrantyAmount"
						:formatter="formatNumber"
						:parser="(value) => value.replace(/$s?|(,*)/g, '')"
						:bordered="false"
						:controls="false"
						:disabled="isDisabled"
					/>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="结算金额（元）" colspan="2">
					<a-input-number
						v-model:value="formData.settleAmount"
						:formatter="formatNumber"
						:parser="(value) => value.replace(/$s?|(,*)/g, '')"
						:bordered="false"
						:controls="false"
						:disabled="isDisabled"
					/>
				</JkFormItem>
				<JkFormItem label="结算资料上传" colspan="5">
					<XnNewUpload v-model="formData.settleAttach"></XnNewUpload>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>项目合同乙方信息（B）</h4>
		<JkNewTable
			class="tableArea mb-4"
			size="small"
			v-model="formData.bjson"
			:columns="partyColumnB"
			isAddColumn
			show-summary
			:summary-method="(v) => tool.getThousandSum(v, ['contractMoney'])"
		></JkNewTable>
		<h4>建科所占合同额——产值划分（C）</h4>
		<JkNewTable
			class="tableArea mb-4"
			size="small"
			v-model="formData.cjson"
			:columns="partyColumnC"
			:span-method="objectSpanMethod"
		></JkNewTable>
		<el-dialog
			title="添加/编辑生产单位"
			width="600px"
			v-model="visible"
			@closed="() => ((lonelyObj = {}), (handelType = ''))"
		>
			<a-form
				ref="lonelyRef"
				:labelCol="{ style: { width: '80px' } }"
				:rules="rules"
				:model="lonelyObj"
				name="lonelyRef"
			>
				<a-form-item label="单位类型" name="unitType">
					<a-select v-model:value="lonelyObj.unitType" @change="handleTypeChange" :disabled="handelType == 'edit'">
						<a-select-option
							:value="i"
							:key="index"
							v-for="(i, index) in ['外部合作单位', '内部生产院']"
						></a-select-option>
					</a-select>
				</a-form-item>
				<a-form-item label="单位名称" name="unitName">
					<a-input v-model:value="lonelyObj.unitName"></a-input>
				</a-form-item>
			</a-form>
			<template #footer>
				<div class="dialog-footer">
					<el-button size="default" @click="visible = false">取 消</el-button>
					<el-button size="default" type="primary" @click="saveLonelyObj()">确 定</el-button>
				</div>
			</template>
		</el-dialog>
		<h4>销售发票明细（D）</h4>
		<JkNewTable
			class="tableArea mb-4"
			size="small"
			v-model="formData.djson"
			:columns="partyColumnD"
			isAddColumn
			show-summary
			:summary-method="(v) => tool.getThousandSum(v, ['invoiceMoney'])"
		></JkNewTable>
		<h4>项目收款明细（E）</h4>
		<!--		<p class="text-red-500">1.前期已填写，将自动带出，不可修改</p>-->
		<JkNewTable
			class="tableArea mb-4"
			size="small"
			v-model="formData.ejson"
			:columns="partyColumnE"
			isAddColumn
			show-summary
			:summary-method="(v) => tool.getThousandSum(v, ['collectionMoney'])"
		></JkNewTable>
		<div v-show="formData.isFirstFill">
			<h4>项目前期拨付情况（F）</h4>
			<!--			<p class="text-red-500">-->
			<!--				1.根据前期已审批的H表对应事项自动填列<br />2.财务原表为保函扣管理费、签字费、税差及其他扣款，此处仅为扣款类型和金额，不能满足一笔付款同时包含几笔扣款的业务-->
			<!--			</p>-->
			<JkNewTable
				class="tableArea"
				size="small"
				v-model="formData.fjson.tableListF"
				:columns="partyColumnF"
			></JkNewTable>
			<JkForm class="tableArea-footer">
				<tr>
					<JkFormItem label="应付金额合计">
						<a-input-number
							v-model:value="formData.fjson.totalPayable"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/$s?|(,*)/g, '')"
							:bordered="false"
							:controls="false"
							disabled
						/>
					</JkFormItem>
					<JkFormItem label="出纳拨付金额合计">
						<a-input-number
							v-model:value="formData.fjson.totalPayCashier"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/$s?|(,*)/g, '')"
							:bordered="false"
							:controls="false"
							disabled
						/>
					</JkFormItem>
				</tr>
			</JkForm>
		</div>
		<JKDynamicArea
			v-model="formData.gjson"
			title="申请付款信息（G）"
			:idFlag="false"
			:defaultObject="computeGobj"
			:disabled="isDisabled"
		>
			<template #default="{ scope, index }">
				<JkNewTable class="tableArea" size="small" v-model="scope.tableListG" :columns="partyColumnG"></JkNewTable>
				<JkForm class="tableArea-footer">
					<tr>
						<JkFormItem label="本次申请付款金额" required>
							<a-input-number
								:disabled="isDisabled"
								v-model:value="scope.thisApplyAmount"
								:formatter="formatNumber"
								:parser="(value) => value.replace(/$s?|(,*)/g, '')"
								:bordered="false"
								:controls="false"
							/>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="领款单位名称" required>
							<el-input type="text" clearable v-model="scope.payee"></el-input>
						</JkFormItem>
						<JkFormItem label="开户行" required>
							<el-input type="text" clearable v-model="scope.bankName"></el-input>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="银行账户" required>
							<el-input type="text" clearable v-model="scope.purchaser"></el-input>
						</JkFormItem>
						<JkFormItem label="付款资料上传" required>
							<XnNewUpload v-model="scope.dutyAttach"></XnNewUpload>
						</JkFormItem>
						<!--						<JkFormItem label="本次申请支付金额（元）" required>-->
						<!--							<el-input-number :controls="false" v-model="scope.paymentApply"></el-input-number>-->
						<!--						</JkFormItem>-->
						<!--						<JkFormItem label="本次计划支付金额合计" required>-->
						<!--							<el-input-number :controls="false" v-model="scope.paymentPlan"></el-input-number>-->
						<!--						</JkFormItem>-->
					</tr>
				</JkForm>
			</template>
		</JKDynamicArea>
		<h4>资产财务中心审定信息（H）</h4>
		<el-form :disabled="!isFinance">
			<!--			<p class="text-red-500">-->
			<!--				1.扣款类型说明：财务原表为保函扣管理费、签字费、差及其他扣款，此处仅为扣款类型和金额，不能满足一笔付款同时包含几笔扣款的业务-->
			<!--			</p>-->
			<JkNewTable
				class="tableArea"
				size="small"
				v-model="formData.hjson.tableListH"
				:columns="partyColumnH"
				hasToExcel
				:headerWidthObj="{ 9: 30 }"
			></JkNewTable>
			<JkForm class="tableArea-footer">
				<tr>
					<JkFormItem label="产值单位本次回款金额合计">
						<a-input-number
							v-model:value="formData.hjson.totalPaymentOutputMoney"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/$s?|(,*)/g, '')"
							:bordered="false"
							:controls="false"
							disabled
						/>
					</JkFormItem>
					<JkFormItem label="本次申请付款金额合计">
						<a-input-number
							v-model:value="formData.hjson.totalApplyAmount"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/$s?|(,*)/g, '')"
							:bordered="false"
							:controls="false"
							disabled
						/>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="审定付款金额合计">
						<a-input-number
							v-model:value="formData.hjson.totalDeduct"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/$s?|(,*)/g, '')"
							:bordered="false"
							:controls="false"
							disabled
						/>
					</JkFormItem>
					<JkFormItem label="出纳拨付金额合计">
						<a-input-number
							v-model:value="formData.hjson.totalPayCashier"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/$s?|(,*)/g, '')"
							:bordered="false"
							:controls="false"
							disabled
						/>
					</JkFormItem>
				</tr>
			</JkForm>
		</el-form>
	</JkFormArea>
</template>

<script setup>
	import saleListApi from '@/api/prjPayment/saleListApi'
	import hetongApi from '@/api/crm/hetongApi'
	import subcontractApi from '@/api/crm/subcontractApi'
	import projectAllocationApi from '@/api/crm/projectAllocationApi.js'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { useProductionColumn } from './useProductionColumn'
	import _ from 'lodash'
	import { required } from '@/utils/formRules'
	import { formatNumber } from '../paymentOrder/fundCom'
	import { basicOption, optionA, optionB, optionC, optionD, optionE, optionFooterG, optionG } from './js/production'
	import { Swall } from '@/utils/common'
	import { indexDetailOption } from './js/index'
	import { processCopy } from '@/utils/index'
	let validatePass = async (_rule, value) => {
		if (!value) {
			return Promise.reject('请选择单位名称')
		} else {
			if (formData.value?.cjson?.length) {
				for (let item of formData.value.cjson) {
					if (item.unitName == value) {
						return Promise.reject('单位名称重复')
						// eslint-disable-next-line no-unreachable
						break
					}
				}
			}
			return Promise.resolve()
		}
	}
	const rules = reactive({
		unitType: [required('请选择单位类型', 'change')],
		unitName: [
			{
				required: true,
				validator: validatePass,
				trigger: 'blur'
			}
		]
	})
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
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
	const formData = ref({
		isFirstFill: false, //首次发起隐藏F表
		fjson: { tableListF: [{}, {}] },
		hjson: { tableListH: [{}, {}, {}] }
	})
	const subHtOptions = ref([])
	// 用户字典
	const userInfo = ref(tool.data.get('USER_INFO'))
	const isFinance = userInfo.value.firstOrgName === '资产财务中心'
	// 是否出纳
	const isTeller = userInfo.value.name === '马晓霞'
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	const { partyColumnB, partyColumnC, partyColumnD, partyColumnE, partyColumnF, partyColumnG, partyColumnH } =
		useProductionColumn({
			handleAdd,
			handleDelete,
			formData,
			isDisabled: isDisabled.value,
			isFinance,
			isTeller,
			subHtOptions
		})
	const setinitData = () => {
		return {
			bjson: [],
			cjson: [],
			djson: [],
			ejson: [],
			fjson: { tableListF: [] },
			gjson: [{ tableListG: [{}] }],
			hjson: { tableListH: [] }
		}
	}
	const isHtDisable = ref(true)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) formData.value = _.cloneDeep(newVal)
			if (!formData.value.htContractAmount) isHtDisable.value = false
			if (!formData.value.bjson?.length > 0) formData.value.bjson = []
			if (!formData.value.cjson?.length > 0) formData.value.cjson = []
			if (!formData.value.djson?.length > 0) formData.value.djson = []
			if (!formData.value.ejson?.length > 0) formData.value.ejson = []
			if (!formData.value.fjson?.tableListF?.length > 0) formData.value.fjson = { tableListF: [] }
			if (!formData.value.gjson?.[0]?.tableListG?.length > 0) formData.value.gjson = [{ tableListG: [{}] }]
			if (!formData.value.hjson?.tableListH?.length > 0) formData.value.hjson = { tableListH: [] }
			if (!formData.value.operatorId) formData.value.operatorId = tool.data.get('USER_INFO').id
		},
		{ deep: true, immediate: true }
	)
	// 计算C表里面产值合计
	watch(
		() => formData.value.cjson,
		(newVal, oldVal) => {
			if (formData.value.cjson?.length > 0) {
				let productSumOut = 0,
					productSumIn = 0
				formData.value.cjson.forEach((item) => {
					if (item.unitType == '外部合作单位' && item.productMoney) {
						productSumOut += item.productMoney
					}
					if (item.unitType == '内部生产院' && item.productMoney) {
						productSumIn += item.productMoney
					}
				})
				formData.value.productSumOut = productSumOut ? tool.intlNumberFormat(productSumOut) : ''
				formData.value.productSumIn = productSumIn ? tool.intlNumberFormat(productSumIn) : ''
			}
		},
		{ deep: true }
	)
	// 根据G表计算H表里面各项值
	watch(
		() => formData.value.gjson,
		(newVal, oldVal) => {
			if (formData.value.gjson?.[0]?.tableListG?.length > 0) {
				const tableListH = []
				formData.value.gjson.forEach((i) => {
					if (i.tableListG?.length > 0) {
						i.tableListG.forEach((j) => {
							tableListH.push({
								...j,
								payee: i.payee,
								thisApplyAmount: i.thisApplyAmount
							})
						})
					}
				})
				formData.value.hjson.tableListH = tableListH
			}
		},
		{ deep: true }
	)
	// 计算H表里面各项值
	watch(
		() => formData.value.hjson?.tableListH,
		(newVal, oldVal) => {
			if (formData.value.hjson?.tableListH?.length > 0) {
				let totalPaymentOutputMoney = 0,
					totalPayable = 0,
					totalDeduct = 0,
					totalPayCashier = 0,
					totalApplyAmount = 0
				formData.value.hjson.tableListH.forEach((item) => {
					if (item.paymentOutputMoney) totalPaymentOutputMoney += Number(item.paymentOutputMoney)
					if (item.payable) totalPayable += item.payable
					if (item.thisApplyAmount) totalApplyAmount += Number(item.thisApplyAmount)
					if (item.payable || item.deductFee || item.deductTax || item.deductSignature || item.otherDeduct) {
						let temp =
							(item.payable ?? 0) -
							(item.deductFee ?? 0) -
							(item.deductTax ?? 0) -
							(item.deductSignature ?? 0) -
							(item.otherDeduct ?? 0)
						totalDeduct += Number(temp)
						// totalDeduct +=
						// 	(item.deductFee ?? 0) + (item.deductTax ?? 0) + (item.deductSignature ?? 0) + (item.otherDeduct ?? 0)
					}
					if (item.payCashier) totalPayCashier += Number(item.payCashier)
				})
				formData.value.hjson.totalPaymentOutputMoney = totalPaymentOutputMoney ? totalPaymentOutputMoney : ''
				formData.value.hjson.totalPayable = totalPayable ? totalPayable : ''
				formData.value.hjson.totalApplyAmount = totalApplyAmount ? totalApplyAmount : ''
				formData.value.hjson.totalDeduct = totalDeduct ? totalDeduct : ''
				formData.value.hjson.totalPayCashier = totalPayCashier ? totalPayCashier : ''
			}
			console.log(formData.value, 'formData.value')
		},
		{ deep: true }
	)
	const computeGobj = computed(() => {
		if (formData.value.gjson && formData.value.gjson.length > 0) {
			let tempObj = {}
			tempObj.tableListG = [{}]
			return tempObj
		} else {
			return {}
		}
	})
	/*-------------流程代码开始-------------*/
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise((resolve, reject) => {
			//申请单保存（至草稿）时不需要校验必填
			if (tool.data.get('flowButtonType') !== 'SAVE') {
				tool.checkRequired([...basicOption, ...optionA], formData.value)
				if (!formData.value.bjson?.length > 0) return Swall('error', '请填写项目合同乙方信息（B）')
				for (const item of formData.value.bjson) {
					tool.checkRequired(optionB, item)
				}
				if (!formData.value.cjson?.length > 0) return Swall('error', '请填写建科所占合同额——产值划分（C）')
				for (const item of formData.value.cjson) {
					tool.checkRequired(optionC, item)
				}
				if (!formData.value.djson?.length > 0) return Swall('error', '请填写销售发票明细（D）')
				for (const item of formData.value.djson) {
					tool.checkRequired(optionD, item)
				}
				if (!formData.value.ejson?.length > 0) return Swall('error', '请填写项目收款明细（E）')
				for (const item of formData.value.ejson) {
					tool.checkRequired(optionE, item)
				}
				if (!formData.value.gjson?.[0]?.tableListG?.length > 0) return Swall('error', '请填写申请付款信息（G）')
				for (const item of formData.value.gjson) {
					for (const i of item.tableListG) {
						tool.checkRequired(optionG, i)
					}
					tool.checkRequired(optionFooterG, item)
				}
				// if (isFinance) {
				// 	//财务必填项
				// 	for (const item of formData.value.hjson.tableListH) {
				// 		tool.checkRequired(optionH, item)
				// 	}
				// }
				// if (isTeller) {
				// 	//出纳必填项
				// 	for (const item of formData.value.hjson.tableListH) {
				// 		tool.checkRequired(optionTeller, item)
				// 	}
				// }
			}
			formDataFmt.value = {
				...formData.value
			}
			if (formDataFmt.value.auditor?.length > 0) {
				formDataFmt.value.auditorId = formData.value.auditor.map((v) => v.id).join(',')
			}
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let formTemp = tool.serializeOrDeserialize({
				...formData.value,
				fjson: JSON.stringify(formData.value.fjson),
				hjson: JSON.stringify(formData.value.hjson)
			})
			const ret = isDisabled.value
				? await projectAllocationApi.edit(formTemp)
				: await projectAllocationApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	/*-------------流程代码结束-------------*/
	function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
		//定义需要合并的列字段，有哪些列需要合并，就自定义添加字段即可
		const fields = ['unitType', 'unitName']
		// 判断只合并定义字段的列数据
		if (row[column.property] && fields.includes(column.property)) {
			return tool.calculateRowspan(row, rowIndex, column.property, formData.value.cjson)
		}
		if (column.property == 'productSum') {
			return tool.calculateRowspan(row, rowIndex, 'unitType', formData.value.cjson)
		}
		if (column.property == 'productMoney') {
			return tool.calculateRowspan(row, rowIndex, 'unitName', formData.value.cjson)
		}
		if (column.property == 'control') {
			return tool.calculateRowspan(row, rowIndex, 'unitName', formData.value.cjson)
		}
	}
	const lonelyObj = ref({})
	const visible = ref(false)
	const handelType = ref('')
	const lonelyRef = ref(null)
	function saveLonelyObj() {
		lonelyRef.value.validate().then(() => {
			if (handelType.value === 'add') {
				if (lonelyObj.value.unitType === '外部合作单位') {
					formData.value.cjson.push({ ...lonelyObj.value, costType: '管理费比例' })
					formData.value.cjson.push({ ...lonelyObj.value, costType: '签字费比例或金额', productMoney: 0 })
				} else {
					formData.value.cjson.push({ ...lonelyObj.value, costType: '经营费比例' })
					formData.value.cjson.push({ ...lonelyObj.value, costType: '专业分包金额', productMoney: 0 })
					formData.value.cjson.push({ ...lonelyObj.value, costType: '其他项', productMoney: 0 })
				}
			} else if (handelType.value === 'edit') {
				formData.value.cjson[lonelyObj.value.index] = lonelyObj.value
			}
			formData.value.cjson = _.orderBy(formData.value.cjson, ['weight'], ['asc'])
			lonelyObj.value = {}
			visible.value = false
		})
	}
	function handleTypeChange(value, option) {
		lonelyObj.value.weight = option.key + 1
	}
	function handleAdd() {
		handelType.value = 'add'
		visible.value = true
	}
	function handleEdit(index, row) {
		nextTick(() => {
			handelType.value = 'edit'
			lonelyObj.value = { ...row }
			lonelyObj.value.index = index
			visible.value = true
		})
	}
	function handleDelete(index, row) {
		nextTick(() => {
			let temp = row.unitType == '外部合作单位' ? 2 : 3
			formData.value.cjson.splice(index, temp)
		})
	}
	// 选择部门
	async function setItems(item) {
		formData.value.deptId = item.id
		formData.value.dept = item.name
	}
	//获取合同编号
	const htOptions = ref([])
	async function fetchHeTong(query) {
		const ret = await hetongApi.page({
			searchKey: query || undefined,
			size: 10,
			current: 1,
			status: 1
		})
		htOptions.value = ret.data.records
	}
	// 根据合同id获取上一次合同提交相关信息
	function setContractItems(item) {
		nextTick(async () => {
			formData.value.htId = item.id
			formData.value.htContractNo = item.contractNo
			formData.value.htProjectName = item.projectName
			formData.value.htContractAmount = item.sumAmount
			formData.value.htSealDate = item.sealDate
			formData.value.filingDate = item.filingDate
			formData.value = {
				...formData.value,
				...setinitData()
			}
			await getSaleBill(item.contractNo)
			const res = await projectAllocationApi.getByHtId({
				htId: item.id
			})
			if (res.code == 200 && res.data) {
				formData.value.isFirstFill = true
				const { data } = res
				formData.value.bjson = JSON.parse(data.bjson)
				formData.value.cjson = JSON.parse(data.cjson)
				if (JSON.parse(data.djson)?.length) {
					let tempD = JSON.parse(data.djson).filter((v) => !v.noCanEdit)
					formData.value.djson = formData.value.djson.concat(tempD)
				}
				formData.value.ejson = JSON.parse(data.ejson)
				if (formData.value.ejson?.length > 0) {
					formData.value.ejson = formData.value.ejson.map((j) => {
						return {
							...j
							// noCanEdit: true
						}
					})
				}
				let tempH = JSON.parse(data.hjson)
				formData.value.fjson = {
					tableListF: tempH.tableListH,
					totalPayable: tempH.totalPayable,
					totalPayCashier: tempH.totalPayCashier
				}
			} else {
				formData.value.isFirstFill = false
			}

			if (formData.value.htId) await getSubOptions(formData.value.htId)
		})
	}
	// 根据合同编号从建科云销售发票确认列表中获取D表信息
	function getSaleBill(contractNo) {
		saleListApi.page({ searchKey: contractNo }).then((res) => {
			if (res.code == 200 && res.data.records.length) {
				let temp = res.data.records.map((item) => {
					return {
						invoiceDate: item.kpDate,
						invoiceNumber: item.fpNo,
						buyer: item.purchaser,
						content: item.content,
						invoiceMoney: item.amount,
						memo: item.memo,
						noCanEdit: true
					}
				})
				formData.value.djson = formData.value.djson.concat(temp)
			}
		})
	}
	// 获取分包合同
	async function getSubOptions(htId) {
		const ret = await subcontractApi.page({
			hetongId: htId,
			isNotSettlement: 1
		})
		if (ret.code == 200) {
			subHtOptions.value = ret.data.records.map((item) => {
				return {
					subcontractNumber: item.contractNo,
					subcontractName: item.projectName,
					subcontractPartyB: item.counterparty,
					subcontractMoney: item.contractAmount ? tool.intlNumberFormat(item.contractAmount) : '',
					filingDate: item.filingDate
				}
			})
		}
	}
	onBeforeMount(() => {
		fetchHeTong()
		if (formData.value.htId) getSubOptions(formData.value.htId)
		nextTick(async () => {
			formData.value.indexDetailOption = indexDetailOption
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
	:deep(.ant-input-number) {
		width: 100%;
	}
	:deep(.el-button--large) {
		height: 32px;
	}
</style>
