<template>
	<JkFormArea type="flow" title="费用报销单" :sn="formData.sn" :disabled="isDisabled" id="watermark-area">
		<h4>基本信息</h4>
		<JkForm>
			<tr>
				<JkFormItem label="公司" required>
					<el-select clearable v-model="formData.company">
						<el-option v-for="(item, index) in subsidiaryList" :key="index" :value="item.value"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="部门" required>
					<el-input v-model="formData.orgName" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="日期" required>
					<el-date-picker
						type="date"
						v-model="formData.expDate"
						placeholder="选择日期"
						style="width: 100%"
						value-format="YYYY-MM-DD"
						disabled
					></el-date-picker>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="流水号">
					<el-input v-model="formData.sn" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="报销人" required>
					<el-select clearable v-model="formData.expName" placeholder="" filterable value-key="id" @change="setItem">
						<el-option
							v-for="item in allUserList"
							:key="item.id"
							:label="item.name + '-' + item.firstOrgName"
							:value="item"
						></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="冲账类型" required>
					<el-select v-model="formData.offsetType" placeholder="请选择" @change="setOffset">
						<el-option v-for="item in offsetDict" :key="item.value" :label="item.label" :value="item.value"></el-option>
					</el-select>
				</JkFormItem>
			</tr>

			<tr v-show="['借支单', '投标费用'].includes(formData.offsetType)">
				<JkFormItem :label="formData.offsetType + '编码'" required>
					<el-select v-model="formData.cashSn" filterable value-key="id" @change="setCashItem">
						<el-option v-for="item in cashOptions" :key="item.id" :label="item.sn" :value="item"></el-option>
					</el-select>
				</JkFormItem>

				<JkFormItem :label="formData.offsetType + '金额'">
					<el-input
						v-model="formData.initAmount"
						:placeholder="'选择' + formData.offsetType + '编码后显示'"
						disabled
					></el-input>
				</JkFormItem>

				<JkFormItem :label="'本次冲' + formData.offsetType" required>
					<el-input-number :controls="false" v-model="formData.offsetAmount" placeholder="请填写"></el-input-number>
				</JkFormItem>
			</tr>

			<!-- <tr v-if="formData.cashSn && formData.cashSn !== '不使用单据冲账'">
				<JkFormItem label="借支余额">
					<el-input v-model="formData.cashBalance" disabled></el-input>
				</JkFormItem>

			</tr> -->
			<tr>
				<JkFormItem label="分管领导" required>
					<el-select clearable v-model="formData.vpUserId" placeholder="请选择">
						<el-option v-for="item in vpUsers" :key="item.value" :value="item.value" :label="item.label"></el-option>
					</el-select>
				</JkFormItem>

				<JkFormItem label="项目合同编号">
					<el-form :disabled="!isFinance">
						<el-input class="h-[40px]" v-model="formData.contractNo"></el-input>
					</el-form>
				</JkFormItem>
				<JkFormItem label="研发编号">
					<el-form :disabled="!isFinance">
						<el-input v-model="formData.devNo"></el-input>
					</el-form>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>
			报销信息<span style="margin-left: 22px; cursor: pointer" @click="clickSubjects()">
				<el-text type="primary" size="small">明细科目说明</el-text>
			</span>
		</h4>
		<JkNewTable class="tableArea" size="small" v-model="formData.itemList" :columns="ColumnA" isAddColumn></JkNewTable>
		<JkForm class="tableArea-footer">
			<tr>
				<JkFormItem label="申请金额合计">
					<el-input v-model="formData.applyAmountTotal" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="财务核定金额合计">
					<el-input v-model="formData.verifyAmountTotal" disabled></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>核定金额</h4>
		<JkForm>
			<tr>
				<JkFormItem :label="getLabelVerify()" :required="isFinance">
					<el-form :disabled="!isFinance">
						<el-input-number
							:controls="false"
							v-model="formData.verifyOffsetAmount"
							style="height: 40px"
						></el-input-number>
					</el-form>
				</JkFormItem>
				<JkFormItem :label="getLabelSn()" required>
					<el-form :disabled="isDisabledObj.approve && !isFinance">
						<el-select v-model="formData.verifyCashSn" filterable value-key="id" @change="setVerifyCashItem">
							<el-option v-for="item in cashOptions" :key="item.id" :label="item.sn" :value="item"></el-option>
						</el-select>
					</el-form>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="核定付款金额">
					<el-input v-model="formData.verifyPayAmount" disabled placeholder="自动计算"></el-input>
				</JkFormItem>
				<JkFormItem label="出纳支付金额" :required="isTeller">
					<el-form :disabled="!isTeller">
						<el-input-number :controls="false" v-model="formData.cnPayAmount"></el-input-number>
					</el-form>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>成本一览表</h4>
		<JkNewTable class="tableArea" size="small" v-model="formData.costList" :columns="ColumnB" isAddColumn></JkNewTable>
		<JkForm class="tableArea-footer">
			<tr>
				<JkFormItem label="申请金额合计">
					<el-input v-model="formData.costApplyAmountTotal" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="进项税合计">
					<el-input v-model="formData.costTaxAmountTotal" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="财务核定金额合计">
					<el-input v-model="formData.costVerifyAmountTotal" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="附件"
					><el-form :disabled="isBoth"> <XnNewUpload v-model="formData.attach"></XnNewUpload></el-form
				></JkFormItem>
			</tr>
		</JkForm>

		<JkForm>
			<tr v-if="!isDisabled">
				<JkFormItem label="关联商务接待备案">
					<el-select
						value-key="id"
						placeholder="请选择，可以下拉多选"
						style="width: 100%"
						multiple
						filterable
						remote
						:filter-method="getFeteList"
						v-model="formData.feteIds"
						@change="setFete"
					>
						<el-option
							v-for="(item, index) in feteOptions"
							:key="index"
							:label="item.sn + ' - ' + item.optName"
							:value="item.id"
						></el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr v-if="isDisabled">
				<JkFormItem label="关联商务接待备案">
					<div style="min-height: 40px">
						<el-tag
							v-for="item in formData.feteList"
							:key="item.id"
							@click="toFlow(item.processInstanceId)"
							style="margin: 6px 4px; cursor: pointer"
							>{{ item.sn + ' - ' + item.optName }}</el-tag
						>
					</div>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>纸质单据留存</h4>
		<JkForm>
			<tr>
				<JkFormItem label="打印单据电子版">
					<div style="position: relative; min-height: 35px; height: 100%; margin-left: 15px; margin-top: 4px">
						<el-form :disabled="!isDisabled">
							<el-button type="primary" size="default" @click="printNote()">打印</el-button>
						</el-form>
						<div data-v-efd808c5="" class="text-red-500" style="position: absolute; top: 5px; left: 80px">
							请留意钉钉的打印提醒，点击打印，下载打印用电子版单据交至财务报销人员
						</div>
					</div>
				</JkFormItem>
			</tr>
		</JkForm>

		<ProcessDetail ref="processDetailRef" />
	</JkFormArea>
</template>

<script setup lang="jsx">
	import { ElMessageBox } from 'element-plus'
	import { QuestionFilled } from '@element-plus/icons-vue'
	import expenseApi from '@/api/reimburse/expenseApi'
	import processApi from '@/api/flw/processApi'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { errorAlert, indexExpenseOption, subsidiaryList, offsetDict } from './debit.js'
	import debitApi from '@/api/reimburse/debitApi'
	import expApi from '@/api/finance/expApi'
	import hregApi from '@/api/finance/hregApi'
	import { getDictList } from '@/api/webapp'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import _ from 'lodash'
	import moment from 'moment'
	import hetongApi from '@/api/crm/hetongApi'
	import downloadUtil from '@/utils/downloadUtil'
	import { processCopy } from '@/utils/index'

	import useWatermark from '@/utils/hooks/useWatermark'
	useWatermark()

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

	// 分管领导
	const vpUsers = tool.dictList('VP-USERS')
	const alldeptDictionary = tool.data.get('alldeptDictionary')
	const formData = ref({})

	const { snowflake, initData, getData, formRef, resetForm, isDisabled, isDisabledObj, isBoth } = useFlwCreate(
		props,
		submitApi
	)
	const userInfo = ref(tool.data.get('USER_INFO'))
	const isTeller = ref(false)
	const isAccountant = ref(false)
	const isAccountantZG = ref(false)
	const isVerify = ref(false)
	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	function setIsDisabled() {
		try {
			isTeller.value = isCurrentActivityName('出纳')
			isAccountant.value = isCurrentActivityName('会计')
			isAccountantZG.value = isCurrentActivityName('会计主管')
			isVerify.value =
				isCurrentActivityName('会计主管') ||
				isCurrentActivityName('核算经理') ||
				isCurrentActivityName('财务总监') ||
				isCurrentActivityName('会计')
		} catch (error) {
			console.log(error)
		}
	}

	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			if (!formData.value.itemList) formData.value.itemList = []
			if (!formData.value.costList) formData.value.costList = []

			if (!isDisabled.value) {
				getFeteAll()
				formData.value.expDate = moment().format('YYYY-MM-DD')
			}
			setIsDisabled()
		},
		{ immediate: true }
	)
	const isFinance = computed(() => {
		return isAccountant.value || userInfo.value.firstOrgName === '资产财务中心'
	})
	const NumberFormat = (value) => (value ? Number(Number(value).toFixed(2)) : 0)
	watch(
		() => formData.value.itemList,
		(newVal, oldVal) => {
			if (newVal && newVal.length) {
				let applyAmountTotal = 0,
					verifyAmountTotal = 0
				formData.value.itemList.forEach((item) => {
					if (item.applyAmount) applyAmountTotal += Number(item.applyAmount)
					if (item.verifyAmount) verifyAmountTotal += Number(item.verifyAmount)
				})
				formData.value.applyAmountTotal = NumberFormat(applyAmountTotal)
				formData.value.verifyAmountTotal = NumberFormat(verifyAmountTotal)
			}
		},
		{ deep: true }
	)
	watch(
		() => formData.value.costList,
		(newVal, oldVal) => {
			if (newVal && newVal.length) {
				let costApplyAmountTotal = 0,
					costTaxAmountTotal = 0,
					costVerifyAmountTotal = 0
				formData.value.costList.forEach((item) => {
					if (item.applyAmount) costApplyAmountTotal += Number(item.applyAmount)
					if (item.taxAmount) costTaxAmountTotal += Number(item.taxAmount)
					if (item.verifyAmount) costVerifyAmountTotal += Number(item.verifyAmount)
				})
				formData.value.costApplyAmountTotal = NumberFormat(costApplyAmountTotal)
				formData.value.costTaxAmountTotal = NumberFormat(costTaxAmountTotal)
				formData.value.costVerifyAmountTotal = NumberFormat(costVerifyAmountTotal)
			}
		},
		{ deep: true }
	)
	watchEffect(() => {
		if (formData.value.verifyAmountTotal || formData.value.verifyOffsetAmount) {
			formData.value.verifyPayAmount = NumberFormat(
				formData.value.verifyAmountTotal - formData.value.verifyOffsetAmount
			)
		} else {
			formData.value.verifyPayAmount = 0
		}
	})

	const processDetailRef = ref()
	async function toFlow(id) {
		console.log('toflow', id)
		if (id) {
			processDetailRef.value.onOpen({ id: id })
		} else {
			Swall('error', '流程不存在')
		}
	}

	function getLabelVerify() {
		return formData.value.offsetType == '借支单'
			? '核定冲借支金额'
			: formData.value.offsetType == '投标费用'
			? '核定冲投标费用金额'
			: '核定冲账金额'
	}

	function getLabelSn() {
		return formData.value.offsetType == '借支单'
			? '核定借支单编码'
			: formData.value.offsetType == '投标费用'
			? '核定投标费用编码'
			: '核定编码'
	}
	/*-------------流程代码开始-------------*/
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			if (!formData.value.itemList?.length) {
				return Swall('error', '请添加报销信息')
			}

			if (!formData.value.costList?.length) {
				return Swall('error', '请添加成本一览表信息')
			}

			let rules = [
				{ label: '公司', prop: 'company' },
				{ label: '日期', prop: 'expDate' },
				{ label: '报销人', prop: 'expName' },
				{ label: '分管领导', prop: 'vpUserId' }
			]
			if (tool.data.get('flowButtonType') !== 'SAVE') {
				if (formData.value.cashSn) {
					if (!isDisabled.value) {
						let ret = await expenseApi.check({
							offsetType: formData.value.offsetType,
							cashId: formData.value.cashId,
							cashSn: formData.value.cashSn
						})
						if (ret.code == 200 && ret.data) {
							return errorAlert(
								"借支单{'借支单编号'}还存在审核中的费用报销单/差旅报销单，请等待审核完成后再使用借支单{'借支单编号'}，或使用其余借支单"
							)
						} else if (ret.code == 500) {
							return errorAlert(ret.msg)
						}
					}
				}

				tool.checkRequired(rules, formData.value)

				if (isAccountant.value) {
					tool.checkRequired(['verifyOffsetAmount'], formData.value)
				}
				if (isTeller.value) {
					tool.checkRequired(['cnPayAmount'], formData.value)

					if (formData.value.cnPayAmount > formData.value.verifyPayAmount) {
						return errorAlert('出纳支付金额>核定付款/拨付金额，请查验后再提交')
					}
				}
				for (const item of formData.value.itemList) {
					tool.checkRequired(['descMemo', 'applyAmount', 'attach'], item)
					if (isAccountant.value) {
						tool.checkRequired(['verifyAmount'], item)
					}
				}
				for (const item of formData.value.costList) {
					tool.checkRequired(['expItemId', 'descMemo', 'applyAmount', 'taxAmount', 'deptName'], item)
					if (isAccountant.value) {
						tool.checkRequired(['verifyAmount'], item)
					}
				}
			}

			if (!isDisabled.value) {
				tool.checkRequired([{ label: '冲账类型', prop: 'offsetType' }], formData.value)

				if (formData.value.offsetType != '不使用单据冲账') {
					tool.checkRequired(
						[
							{ label: formData.value.offsetType + '编码', prop: 'cashSn' },
							{ label: '本次冲' + formData.value.offsetType, prop: 'offsetAmount' }
						],
						formData.value
					)
				}

				if (formData.value.applyAmountTotal != formData.value.costApplyAmountTotal) {
					return Swall('error', '报销信息和成本一览表中的申请报销金额合计不一致，请确认后再发起！')
				}

				let resDept = await ElMessageBox.confirm(
					`请您检查自选审批人中，是否已包含所有费用承担部门的部门负责人，如有缺少请您补齐自选审批人。`,

					{
						confirmButtonText: '确定',
						type: 'info',
						dangerouslyUseHTMLString: true,
						customStyle: {
							'--el-messagebox-width': '550px'
						}
					}
				)
					.then(() => {
						return true
					})
					.catch(() => {
						return false
					})
				// 验证通过
				if (!resDept) return
			}

			// if (isAccountantZG.value) {
			if (isVerify.value) {
				if (formData.value.verifyAmountTotal != formData.value.costVerifyAmountTotal) {
					return Swall('error', '报销信息和成本一览表中的财务核定金额合计不一致，请确认后再发起！')
				}
			}

			formDataFmt.value = {
				...formData.value
			}
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let formTemp = { ...formData.value }
			let listTemp = ['itemList', 'costList']
			listTemp.forEach((item) => {
				formTemp[item] = formTemp[item].map((ele) => {
					ele.expItemId = JSON.stringify(ele.expItemId)
					return ele
				})
			})
			const ret = isDisabled.value ? await expenseApi.edit(formTemp) : await expenseApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	/*-------------流程代码结束-------------*/
	const ExpenseCascader = ({ scope, onSetKemu }) => {
		return (
			<div style="display: flex">
				<el-cascader
					collapse-tags={true}
					max-collapse-tags={2}
					style="width: 800px"
					filterable
					collapse-tags-tooltip
					v-model={scope.row.expItemId}
					onChange={() => onSetKemu(scope.row)}
					options={subjectList}
					props={{
						multiple: false,
						expandTrigger: 'hover',
						value: 'id',
						label: 'name'
					}}
					placeholder="请选择"
					clearable
					size="small">
					{{
						default: ({ node, data }) => {
							return (
								<>
									<span>{data.name}</span>
									{!node?.isLeaf && <span> ({data.children.length}) </span>}
								</>
							)
						}
					}}
				</el-cascader>
				{scope.row?.expItemId?.[1] && (
					<el-popover
						placement="top-start"
						width={200}
						trigger="hover"
						content={subjectDict.value[scope.row?.expItemId[1]]?.extJson}>
						{{
							reference: () => {
								return (
									<el-icon style="align-self: center">
										<QuestionFilled />
									</el-icon>
								)
							}
						}}
					</el-popover>
				)}
			</div>
		)
	}
	const ColumnA = ref([
		{
			label: '费用报销科目',
			prop: 'expItemId',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ExpenseCascader scope={scope} onSetKemu={(val) => setKemu(val, 'itemList')} />
			}
		},
		{
			label: '摘要',
			prop: 'descMemo',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<ElInput
						v-model={scope.row.descMemo}
						type="textarea"
						autosize={{ minRows: 2 }}
						show-word-limit
						maxlength="200"
						size="small"
					/>
				)
			}
		},
		{
			label: '申请金额',
			labelClassName: 'labelRequired',
			prop: 'applyAmount',
			width: 100,
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.applyAmount} />
			}
		},
		{
			label: '财务核定金额',
			labelClassName: isFinance.value ? 'labelRequired' : '',
			prop: 'verifyAmount',
			width: 120,
			render: (h, scope) => {
				return (
					<el-form disabled={!isFinance.value}>
						<ElInputNumber controls={false} v-model={scope.row.verifyAmount} />
					</el-form>
				)
			}
		},
		{
			label: '附件',
			labelClassName: 'labelRequired',
			prop: 'attach',
			render: (h, scope) => {
				return <XnNewUpload v-model={scope.row.attach}></XnNewUpload>
			}
		}
	])
	const HeTongSelect = ({ scope }) => {
		return (
			<div style="display: flex">
				<el-select
					value-key="id"
					placeholder=""
					clearable
					filterable
					remote
					remote-method={fetchHeTong}
					model-value={scope.row.htName}
					onChange={(val) => setContractItems(val, scope.$index)}>
					{htOptions.value.map((item, index) => {
						return <el-option value={item} key={index} label={item.projectName}></el-option>
					})}
				</el-select>
				{scope.row.htName && (
					<el-popover placement="top-start" width="200" trigger="hover" content={scope.row.htName}>
						{{
							reference: () => {
								return (
									<el-icon style="align-self: center">
										<QuestionFilled />
									</el-icon>
								)
							}
						}}
					</el-popover>
				)}
			</div>
		)
	}
	const ColumnB = ref([
		{
			label: '合同名称',
			prop: 'htName',
			width: '140',
			render: (h, scope) => {
				return (
					<el-form disabled={isDisabled.value}>
						<HeTongSelect scope={scope} />
					</el-form>
				)
			}
		},
		{
			label: '项目合同编号',
			prop: 'htSn',
			width: '140'
		},
		{
			label: '费用类型',
			prop: 'expItemId',
			width: '140',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-form disabled={isBoth.value}>
						<ExpenseCascader scope={scope} onSetKemu={(val) => setKemu(val, 'costList')} />
					</el-form>
				)
			}
		},
		{
			label: '摘要',
			prop: 'descMemo',
			width: '140',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-form disabled={isBoth.value}>
						<ElInput v-model={scope.row.descMemo} type="textarea" autosize={{ minRows: 2 }} size="small" />
					</el-form>
				)
			}
		},
		{
			label: '申请金额（含税）',
			labelClassName: 'labelRequired',
			prop: 'applyAmount',
			render: (h, scope) => {
				return (
					<el-form disabled={isBoth.value}>
						<ElInputNumber controls={false} v-model={scope.row.applyAmount} />
					</el-form>
				)
			}
		},
		{
			label: '财务核定金额',
			labelClassName: isFinance.value ? 'labelRequired' : '',
			prop: 'verifyAmount',
			width: 120,
			render: (h, scope) => {
				return (
					<el-form disabled={!isFinance.value}>
						<ElInputNumber controls={false} v-model={scope.row.verifyAmount} />
					</el-form>
				)
			}
		},
		{
			label: '进项税',
			labelClassName: 'labelRequired',
			prop: 'taxAmount',
			render: (h, scope) => {
				return (
					<el-form disabled={isBoth.value}>
						<ElInputNumber controls={false} v-model={scope.row.taxAmount} />
					</el-form>
				)
			}
		},
		{
			label: '费用承担部门',
			labelClassName: 'labelRequired',
			prop: 'deptName',
			width: 180,
			render: (h, scope) => {
				return (
					<ElSelect v-model={scope.row.deptName} placeholder="请选择或输入搜索" filterable>
						{alldeptDictionary.map((item, index) => (
							<ElOption key={index} label={item?.name} value={item?.name} />
						))}
					</ElSelect>
				)
			}
		}
	])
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
	function setContractItems(item, index) {
		nextTick(() => {
			formData.value.costList[index].htName = item.projectName
			formData.value.costList[index].htSn = item.contractNo
		})
	}
	const allUserList = ref(tool.data.get('allUserList'))

	function setOffset(item) {
		formData.value.cashSn = ''
		formData.value.cashId = ''
		formData.value.initAmount = ''
		formData.value.offsetAmount = 0

		formData.value.verifyCashSn = ''
		formData.value.verifyCashId = ''
		// formData.value.verifyCashBalance = ''
		formData.value.verifyOffsetAmount = 0

		getCashSn()
	}

	function setItem(item) {
		formData.value.expName = item.name
		formData.value.expId = item.id
		getCashSn()
	}
	const cashOptions = ref()
	async function getCashSn() {
		if (formData.value.offsetType == '借支单') {
			let res = await debitApi.select({
				advanceId: formData.value.expId
			})
			if (res.code == 200) {
				cashOptions.value = res.data
			}
		}

		if (formData.value.offsetType == '投标费用') {
			let value = !isDisabled.value ? formData.value.cashSn || undefined : undefined
			let res = await expApi.select({
				sn: value
			})

			if (res.code == 200) {
				cashOptions.value = res.data
			}
		}

		if (formData.value.offsetType == '不使用单据冲账') {
			formData.value.verifyCashSn = '不使用单据冲账'
		}
	}
	function setCashItem(item) {
		formData.value.cashSn = item.sn
		formData.value.cashId = item.id || ''
		formData.value.initAmount = item.advanceAmount || ''

		formData.value.verifyCashSn = item.sn
		formData.value.verifyCashId = item.id || ''
		// formData.value.verifyCashBalance = item.cashBalance || ''
		if (item.sn == '不使用单据冲账') formData.value.verifyOffsetAmount = 0
	}

	function setVerifyCashItem(item) {
		formData.value.verifyCashSn = item.sn
		formData.value.verifyCashId = item.id || ''
		// formData.value.verifyCashBalance = item.cashBalance || ''

		if (item.sn == '不使用单据冲账') {
		}
		formData.value.verifyOffsetAmount = 0
	}

	function clickSubjects() {
		window.open(window.location.origin + '/reimburse/cost', '_blank')
	}
	// 费用明细 - 科目
	const subjectDict = ref({})
	const subjectList = tool.dictTypeList('FINCATE')
	async function getSubjectList() {
		const ret = await getDictList({ type: 'FINCATE' })
		subjectDict.value = _.keyBy(ret.data, 'id')
	}
	function setKemu(item, formKey) {
		formData.value[formKey]?.map((ele) => {
			if (ele.expItemId == item.expItemId) {
				let itemName = subjectDict.value[item.expItemId?.[1]]
				ele.expItem = itemName?.parentDictLabel
				ele.secondExpItem = itemName?.dictLabel
				ele.expItemText = ele.expItem + '/' + ele.secondExpItem
			}
			return ele
		})
		console.log(formData.value, 'formData.value')
	}
	// 打印单据电子版
	const stateCode = inject('stateCode', null)
	const commentList = inject('tableList')
	const printNote = () => {
		return new Promise(async (resolve, reject) => {
			debitApi
				.genExcel({ excelType: 'FEE', paramJson: JSON.stringify(formData.value), commentList: commentList.value })
				.then((resp) => {
					downloadUtil.resultDownload(resp)
				})
			resolve()
		})
	}

	const feteOptions = ref([])
	const feteAll = ref([])

	async function getFeteAll() {
		const ret = await hregApi.pageList({ page: 1, size: 1000 })
		if (ret.code == 200) {
			feteAll.value = ret.data.records
		}
	}
	async function getFeteList(query) {
		const ret = await hregApi.pageList({ searchKey: query, page: 1, size: 100 })
		if (ret.code == 200) {
			feteOptions.value = ret.data.records
		}
	}

	function setFete(item) {
		formData.value.feteList = feteAll.value?.filter((v) => {
			return formData.value.feteIds.includes(v.id)
		})

		console.log('setFete', formData.value.feteList)
	}
	onBeforeMount(async () => {
		const element = document.querySelector('#btn-print')
		if (element) element.style.display = 'none'
		nextTick(async () => {
			formData.value.indexDetailOption = indexExpenseOption
			fetchHeTong()
			getFeteList()
			await getSubjectList()
			if (!isDisabled.value) {
				formData.value.orgName = userInfo.value.orgName
				formData.value.orgId = userInfo.value.orgId
				formData.value.expName = userInfo.value.name
				formData.value.expId = userInfo.value.id

				formData.value.cnPayAmount = null

				// verifyAmount
				// 报销信息
				let bxList = formData.value.itemList?.map((item) => {
					item.verifyAmount = null
					return item
				})
				formData.value.itemList = bxList

				let tempList = formData.value.costList?.map((item) => {
					item.verifyAmount = null
					return item
				})
				formData.value.costList = tempList
			} else {
				if (!formData.value.offsetType) formData.value.offsetType = '借支单'
			}
			getCashSn()

			formData.value.feteList = formData.value?.feteList || []

			console.log('formData.value.costList', formData.value.costList)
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
	:deep(.el-table--small tbody .cell) {
		.el-input--large .el-input__wrapper {
			padding: 1px 8px;
		}
	}
</style>
