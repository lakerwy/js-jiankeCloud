<template>
	<div>
		<JkFormArea type="flow" title="差旅费用报销单" :sn="formData.sn" :disabled="isBoth">
			<h4>
				基本信息 Basic Information<span style="margin-left: 22px; cursor: pointer" @click="clickRd()">
					<el-text type="danger" size="small">研发项目信息说明</el-text>
				</span>
			</h4>
			<JkForm>
				<tr>
					<JkFormItem label="发起人">
						<el-input clearable v-model="formData.initor" disabled></el-input>
					</JkFormItem>

					<JkFormItem label="报销人" required>
						<el-select clearable v-model="formData.exptor" placeholder="" filterable value-key="id" @change="setItem">
							<el-option
								v-for="item in allUserList"
								:key="item.id"
								:label="item.name + '-' + item.firstOrgName"
								:value="item"
							></el-option>
						</el-select>
					</JkFormItem>

					<JkFormItem label="财务编码">
						<el-input clearable v-model="formData.finCode" disabled></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="单位" required>
						<el-select v-model="formData.unit" @change="setUnit" placeholder="" filterable value-key="id">
							<el-option v-for="item in unitOptions" :key="item.id" :label="item.dictLabel" :value="item"></el-option>
						</el-select>
					</JkFormItem>
					<JkFormItem label="部门" required>
						<el-select clearable v-model="formData.dept" placeholder="" filterable value-key="id">
							<el-option
								v-for="item in alldeptDictionary"
								:key="item.id"
								:label="item.name"
								:value="item.name"
							></el-option>
						</el-select>
					</JkFormItem>
					<JkFormItem label="日期">
						<el-input clearable v-model="formData.expDate" disabled></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="是否冲借支" required>
						<el-select clearable v-model="formData.isCharge" placeholder="请选择" @change="setOffset">
							<el-option value="是"></el-option>
							<el-option value="否"></el-option>
						</el-select>
					</JkFormItem>

					<JkFormItem label="借支金额" :required="formData.isCharge == '是'">
						<jk-inputmoney
							v-model="formData.chargeAmount"
							size="small"
							:isUnit="true"
							:isFixed2="false"
							:numberDisabled="formData.isCharge != '是'"
							style="padding-left: 5px"
						/>
					</JkFormItem>
					<JkFormItem label="借支时间" :required="formData.isCharge == '是'">
						<el-date-picker
							type="date"
							class="time-picker"
							v-model="formData.chargeDate"
							placeholder="选择日期"
							size="default"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD"
							:disabled="formData.isCharge != '是'"
						></el-date-picker>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="是否研发" required>
						<el-select clearable v-model="formData.isDev" placeholder="请选择" @change="setRd">
							<el-option value="是"></el-option>
							<el-option value="否"></el-option>
						</el-select>
					</JkFormItem>

					<JkFormItem label="研发课题" :required="formData.isDev == '是'">
						<el-select
							clearable
							v-model="formData.devSubject"
							@change="setDev"
							placeholder=""
							filterable
							value-key="id"
							:disabled="formData.isDev != '是'"
						>
							<el-option v-for="item in devList" :key="item.id" :label="item.subject" :value="item"></el-option>
						</el-select>
					</JkFormItem>

					<JkFormItem label="研发编号" :required="formData.isDev == '是'">
						<el-input clearable v-model="formData.devNo" disabled></el-input>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="备注">
						<el-input type="textarea" :autosize="{ minRows: 2 }" clearable v-model="formData.memo"></el-input>
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>
				费用明细<span style="margin-left: 22px; cursor: pointer" @click="clickSubjects()">
					<el-text type="primary" size="small">明细科目说明</el-text>
				</span>
			</h4>
			<JkDynamicTable v-model="formData.itemList" :maxLength="6" style="margin-bottom: 0">
				<el-table-column label="明细科目" prop="itemId" fixed="left" width="160">
					<template #default="scope">
						<div style="display: flex">
							<el-cascader
								:collapse-tags="true"
								:max-collapse-tags="2"
								style="width: 800px"
								filterable
								collapse-tags-tooltip
								v-model="scope.row.itemId"
								@change="setKemu(scope.row)"
								:options="subjectList"
								:props="{
									multiple: false,
									// checkStrictly: true,
									expandTrigger: 'hover',
									value: 'id',
									label: 'name'
								}"
								placeholder="请选择"
								clearable
								size="small"
							>
								<template #default="{ node, data }">
									<span>{{ data.name }}</span>
									<span v-if="!node.isLeaf"> ({{ data.children.length }}) </span>
								</template>
							</el-cascader>
							<el-popover
								v-if="scope.row?.itemId?.[1]"
								placement="top-start"
								:width="200"
								trigger="hover"
								:content="subjectDict[scope.row.itemId[1]]?.extJson"
							>
								<template #reference>
									<el-icon style="align-self: center"><QuestionFilled /></el-icon>
								</template>
							</el-popover>
						</div>
					</template>
				</el-table-column>
				<el-table-column label="出差开始时间" prop="startDate" width="120">
					<template #default="scope">
						<el-date-picker
							type="date"
							class="time-picker"
							v-model="scope.row.startDate"
							placeholder="选择日期"
							size="small"
							format="YY.MM.DD"
							value-format="YY.MM.DD"
						></el-date-picker>
					</template>
				</el-table-column>
				<el-table-column label="出差结束时间" prop="endDate" width="120">
					<template #default="scope">
						<el-date-picker
							type="date"
							class="time-picker"
							v-model="scope.row.endDate"
							placeholder="选择日期"
							size="small"
							format="YY.MM.DD"
							value-format="YY.MM.DD"
						></el-date-picker>
					</template>
				</el-table-column>

				<el-table-column label="起点" prop="startPoint" width="120">
					<template #default="scope">
						<el-input v-model="scope.row.startPoint" size="small" placeholder="高铁地铁自驾起点,例如武汉东"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="终点" prop="endPoint" width="120">
					<template #default="scope">
						<el-input v-model="scope.row.endPoint" size="small" placeholder="高铁地铁自驾起点,例如金融港北"></el-input>
					</template>
				</el-table-column>

				<el-table-column label="交通工具" prop="traffic" width="120">
					<template #default="scope">
						<el-input
							v-model="scope.row.traffic"
							size="small"
							placeholder="自驾、的士、地铁、高铁、动车、飞机等"
						></el-input>
					</template>
				</el-table-column>
				<el-table-column label="交通工具金额" prop="trafficAmount" width="120">
					<template #default="scope">
						<a-input-number
							clearable
							placeholder="乘坐交通花费"
							:controls="false"
							:bordered="false"
							:disabled="isBoth"
							v-model:value="scope.row.trafficAmount"
							:formatter="formatNumber"
							@change="sumFee()"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							style="width: 100%"
						/>
					</template>
				</el-table-column>

				<el-table-column label="其他项目" prop="otherItem" width="120">
					<template #default="scope">
						<el-input v-model="scope.row.otherItem" size="small" placeholder=""></el-input>
					</template>
				</el-table-column>
				<el-table-column label="其他项目金额" prop="otherAmount" width="120">
					<template #default="scope">
						<a-input-number
							clearable
							placeholder=""
							:controls="false"
							:bordered="false"
							:disabled="isBoth"
							v-model:value="scope.row.otherAmount"
							:formatter="formatNumber"
							@change="sumFee()"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							style="width: 100%"
						/>
					</template>
				</el-table-column>

				<el-table-column label="补贴项目" prop="subsidyItem" width="120">
					<template #default="scope">
						<el-input v-model="scope.row.subsidyItem" size="small" placeholder=""></el-input>
					</template>
				</el-table-column>
				<el-table-column label="补贴金额" prop="subsidyAmount" width="120">
					<template #default="scope">
						<a-input-number
							clearable
							placeholder=""
							:controls="false"
							:bordered="false"
							:disabled="isBoth"
							v-model:value="scope.row.subsidyAmount"
							:formatter="formatNumber"
							@change="sumFee()"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							style="width: 100%"
						/>
					</template>
				</el-table-column>

				<el-table-column label="小计" prop="subTotal" fixed="right" width="160">
					<template #default="scope">
						<a-input-number
							placeholder="自动计算"
							:controls="false"
							:bordered="false"
							disabled
							v-model:value="scope.row.subTotal"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							style="width: 100%"
						/>
					</template>
				</el-table-column>

				<el-table-column label="备注" prop="memo" fixed="right">
					<template #default="scope">
						<el-input v-model="scope.row.memo" size="small" placeholder=""></el-input>
					</template>
				</el-table-column>
			</JkDynamicTable>
			<JkForm style="border-top: 0">
				<tr class="tr-sum">
					<JkFormItem label="总计金额（自动大写）">
						<el-input placeholder="" v-model="formData.upFeeTotal" disabled></el-input>
					</JkFormItem>

					<JkFormItem label="总计金额（小写）">
						<jk-inputmoney v-model="formData.lowFeeTotal" :isUnit="true" numberDisabled />
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>成本一览表</h4>
			<div class="text-red-500" style="margin-bottom: 8px">
				进项税额说明：增值税专票上的税额，机票、火车票金额需/1.09*0.09。例如机票为100元，计算约为8.25元，保留2位小数
			</div>
			<JkDynamicTable v-model="formData.costList" :maxLength="6" style="margin-bottom: 0">
				<el-table-column label="项目编号" prop="prjNo" labelClassName="labelRequired" width="220">
					<template #default="scope">
						<el-input
							type="textarea"
							:autosize="{ minRows: 1 }"
							show-word-limit
							maxlength="20"
							v-model="scope.row.prjNo"
							size="small"
							placeholder="项目出差项没有暂填无"
						></el-input>
					</template>
				</el-table-column>
				<el-table-column label="合同名称" prop="prjName" labelClassName="labelRequired" width="220">
					<template #default="scope">
						<el-input
							type="textarea"
							:autosize="{ minRows: 1 }"
							show-word-limit
							maxlength="55"
							v-model="scope.row.prjName"
							size="small"
							placeholder="合同项没有暂填无"
						></el-input>
					</template>
				</el-table-column>
				<el-table-column label="明细科目" prop="item" width="120">
					<template #default="scope">
						<el-input v-model="scope.row.item" size="small" placeholder=""></el-input>
					</template>
				</el-table-column>
				<el-table-column label="摘要" prop="abstractDesc" width="220">
					<template #default="scope">
						<el-input
							type="textarea"
							:autosize="{ minRows: 1 }"
							v-model="scope.row.abstractDesc"
							size="small"
							placeholder=""
							show-word-limit
							maxlength="140"
						></el-input>
					</template>
				</el-table-column>
				<el-table-column label="金额（含税）" prop="amount" labelClassName="labelRequired" width="160">
					<template #default="scope">
						<a-input-number
							clearable
							placeholder="与费用明细一致，可自动带入，不可修改"
							:controls="false"
							:bordered="false"
							:disabled="isBoth"
							v-model:value="scope.row.amount"
							:formatter="formatNumber"
							@change="sumCost"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							style="width: 100%"
						/>
					</template>
				</el-table-column>
				<el-table-column label="进项税额" prop="tax" width="120">
					<template #default="scope">
						<a-input-number
							clearable
							placeholder="请填写"
							:controls="false"
							:bordered="false"
							:disabled="isBoth"
							v-model:value="scope.row.tax"
							:formatter="formatNumber"
							@change="sumCost"
							:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
							style="width: 100%"
						/>
					</template>
				</el-table-column>
				<el-table-column label="备注" prop="memo">
					<template #default="scope">
						<el-input v-model="scope.row.memo" size="small" placeholder=""></el-input>
					</template>
				</el-table-column>
			</JkDynamicTable>
			<JkForm style="border-top: 0">
				<tr class="tr-sum">
					<JkFormItem label="总计进项税额">
						<jk-inputmoney v-model="formData.taxCostTotal" :isUnit="true" numberDisabled />
					</JkFormItem>

					<JkFormItem label="总计金额（自动大写）">
						<el-input placeholder="" v-model="formData.upCostTotal" disabled></el-input>
					</JkFormItem>

					<JkFormItem label="总计金额（小写）">
						<jk-inputmoney v-model="formData.lowCostTotal" :isUnit="true" numberDisabled />
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>纸质单据留存</h4>
			<JkForm>
				<tr>
					<JkFormItem label="打印单据电子版">
						<div style="position: relative; min-height: 35px; height: 100%; margin-left: 15px; margin-top: 4px">
							<el-form :disabled="stateCode == 'COMPLETED'">
								<el-button type="primary" size="default" @click="printNote()">打印</el-button>
							</el-form>
							<div data-v-efd808c5="" class="text-red-500" style="position: absolute; top: 5px; left: 80px">
								填写后，请点击打印，下载打印用电子版单据，请在打印的纸质单据中的人员栏填写签名
							</div>
						</div>
					</JkFormItem>
				</tr>
			</JkForm>

			<div class="text-red-500 notice-box">
				<div>其他注意事项：</div>
				<div>
					1.统一纸张格式需按A5大小打印，或按A4纸大小打印，裁成A5大小（即A4纸一半），小于A5纸大小的单据，需平整的贴在A5大小纸张上。
				</div>
				<div>2.报销纸质单据无部门领导签字，退回补签，财务将在流程单的退回评价中说明理由。</div>
				<div>
					3.报销所附发票（专票、普票、电子普票等等）背面。无报销人签名或签名随意无法辨认，流程单退回补签，若流程单已通过，财务将在流程单的评价中说明。含电子专票的，需打印两张，并同时把ofd格式给财务收单员。
				</div>
				<div>4.所附电子发票使用废纸打印，退回重新打印，财务将在流程单的退回评价中说明理由。</div>
				<div>
					5.电子发票：UKEY开具无发票章的发票，提供电子版OFD格式，若无，退回补齐，财务将在流程单的退回评价中说明理由。
				</div>
				<div>6.差旅报销：</div>
				<div>①自驾油费须有行政经理签字，若无，退回补齐。</div>
				<div>②项目编号、项目名称未填写，退回填写。</div>
				<div>7.投标相关单据，须有招投标管理部领导签字，若无，退回补签，财务将在流程单的退回评价中说明理由。</div>
				<div>8.使用替票：保留原始支付凭证及单据，若无，退回补齐，财务将在流程单的退回评价中说明理由。</div>
				<div>9.缺《外出、出差申请单》不予收单，财务将在流程单的退回评价中说明理由。</div>
			</div>
		</JkFormArea>
	</div>
</template>

<script setup>
	import { QuestionFilled } from '@element-plus/icons-vue'
	import { getDictList } from '@/api/webapp'
	import debitApi from '@/api/finance/debitApi'
	import expApi from '@/api/finance/expApi'
	import expDevApi from '@/api/finance/expDevApi'
	import fincodeApi from '@/api/finance/fincodeApi'
	import excelApi from '@/api/finance/excelApi'
	import processApi from '@/api/flw/processApi'
	import { moneyToWords } from '@/utils/index'
	import downloadUtil from '@/utils/downloadUtil'
	import tool from '@/utils/tool'
	import companyApi from '@/api/administration/companyApi'
	import { Swall } from '@/utils/common'
	import _ from 'lodash'
	import moment from 'moment'
	import { processCopy } from '@/utils/index'
	
	// 流程状态
	const stateCode = inject('stateCode', null)

	const formData = ref({})
	// 明细科目列表
	const subjectList = tool.dictTypeList('FINTRAVEL')

	const subjectDict = ref({})

	// 科研课题列表
	const devList = ref([])

	const userInfo = ref(tool.data.get('USER_INFO'))
	const allUserList = ref(tool.data.get('allUserList'))
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))

	const year = moment().format('YY')
	const month = moment().format('MM')

	// 收款单位公司码
	const unitOptions = tool.dictTypeList('CORP-CODE')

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
		// 科目 id
		formData.value.itemList?.map((ele) => {
			ele.itemId = JSON.parse(ele.itemId)
			return ele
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

	import SnowflakeId from 'snowflake-id'
	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})
	const generateStatus = ref(false)

	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = { ...newVal }

					// 重新发起，生成新的 id
					if (!isDisabled.value && !generateStatus.value) {
						formData.value?.costList?.map((item) => {
							item.id = snowflake.generate()

							return item
						})

						formData.value?.itemList?.map((item) => {
							item.id = snowflake.generate()

							return item
						})

						generateStatus.value = true
					}

					sumFee()
					sumCost()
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
			let checkArrary = ['exptor', 'unit', 'dept', 'isCharge', 'isDev']
			if (formData.value.isCharge == '是') checkArrary.concat(['chargeAmount', 'chargeDate'])

			if (formData.value.isDev == '是') checkArrary.concat(['devSubject', 'devNo'])
			tool.checkRequired(checkArrary, formData.value)
			// if (!formData.value.itemList?.length) {
			// 	return Swall('error', '请添加费用明细')
			// }

			if (!formData.value.costList?.length) {
				return Swall('error', '请添加成本明细')
			}
			formData.value.costList?.map((item) => {
				tool.checkRequired(['prjNo', 'prjName', 'amount'], item)
			})
			formDataFmt.value = { ...formData.value }

			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			delete formDataFmt.value.status

			// 科目 id 序列化
			formDataFmt.value.itemList?.map((ele) => {
				ele.itemId = JSON.stringify(ele.itemId)
				return ele
			})

			const ret = isDisabled.value ? await expApi.edit(formDataFmt.value) : await expApi.add(formDataFmt.value)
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

	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)

	const isBoth = ref()
	isBoth.value = tool.getIsApprovelAndSave(props.buttonInfo)

	// 报销人
	function setItem(item) {
		formData.value.exptor = item.name
	}

	// 选择单位， 生成报销编码
	function setUnit(item) {
		nextTick(async () => {
			formData.value.unit = item.dictLabel
			const params = {
				company: item.dictLabel,
				codePre: item.dictValue,
				codeYear: year,
				codeMonth: month
			}
			const ret = await fincodeApi.genFinCode(params)

			if (ret.code == 200) {
				formData.value.finCode = ret.data
			} else {
				Swall('error', ret.msg)
			}
		})
	}

	function setOffset() {
		if (formData.value.isCharge == '否') {
			formData.value.chargeAmount = 0
			formData.value.chargeDate = ''
		} else {
			formData.value.chargeDate = moment().format('YYYY-MM-DD')
		}
	}

	function setRd() {
		if (formData.value.isDev == '否') {
			formData.value.devNo = ''
			formData.value.devSubject = ''
		}
	}
	// 科研课题
	function setDev(item) {
		formData.value.devSubject = item.subject
		formData.value.devNo = item.code
	}

	function clickRd() {
		window.open(window.location.origin + '/reimburse/rd', '_blank')
	}

	function clickSubjects() {
		window.open(window.location.origin + '/reimburse/cost', '_blank')
	}

	// 费用明细 - 科目
	function setKemu(item) {
		formData.value.itemList?.map((ele) => {
			if (ele.itemId == item.itemId) {
				let itemName = subjectDict.value[item.itemId?.[1]]?.dictLabel

				ele.item = itemName
			}

			return ele
		})
	}

	function formatNumber(value) {
		// 格式化数字为两位小数显示
		if (value) {
			// value = parseFloat(value).toFixed(2)
			return value.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
		}
	}

	// 打印单据电子版
	function printNote() {
		return new Promise(async (resolve, reject) => {
			let checkArrary = ['exptor', 'unit', 'dept', 'isCharge', 'isDev']
			tool.checkRequired(checkArrary, formData.value)

			if (!formData.value.itemList?.length || !formData.value.costList?.length) {
				return Swall('error', '请添加明细')
			}
			excelApi.genExcel({ reportType: 'TRAFFIC', paramJson: JSON.stringify(formData.value) }).then((resp) => {
				downloadUtil.resultDownload(resp)
			})

			resolve()
		})
	}

	// 明细汇总
	function sumFee() {
		// 费用小计
		formData.value.itemList?.map((item) => {
			let subTotal = (item.trafficAmount || 0) + (item.otherAmount || 0) + (item.subsidyAmount || 0)

			item.subTotal = Number(subTotal)?.toFixed(2)

			return item
		})

		// 总计金额（小写）
		// let lowFeeTotal = _.sumBy(formData.value.itemList, 'subTotal')

		let lowFeeTotal = formData.value.itemList.reduce((sum, item) => {
			return sum + parseFloat(item.subTotal)
		}, 0)

		formData.value.lowFeeTotal = lowFeeTotal

		formData.value.upFeeTotal = moneyToWords(formData.value.lowFeeTotal)
	}

	// 成本汇总
	function sumCost() {
		// 进项税额

		const sumAmount = _.sumBy(formData.value.costList, 'amount')
		const sumTax = _.sumBy(formData.value.costList, 'tax')

		formData.value.taxCostTotal = sumTax
		formData.value.lowCostTotal = sumAmount

		formData.value.upCostTotal = moneyToWords(formData.value.lowCostTotal)
	}

	// 科研课题列表
	async function getDev() {
		const ret = await expDevApi.page()
		if (ret.code == 200) devList.value = ret.data.records
	}

	// 费用科目列表
	async function getSubjectList() {
		const ret = await getDictList({ type: 'FINTRAVEL' })
		subjectDict.value = _.keyBy(ret.data, 'id')
	}

	onBeforeMount(async () => {
		const element = document.querySelector('#btn-print')
		if (element) element.style.display = 'none'

		nextTick(async () => {
			await getDev()
			await getSubjectList()
			formData.value.expType = 'TRAVEL'
			if (!isDisabled.value) {
				formData.value.initorId = userInfo.value.id
				formData.value.initor = userInfo.value.name
				formData.value.dept = userInfo.value.orgName

				formData.value.borrower = userInfo.value.id

				formData.value.expDate = moment().format('YYYY-MM-DD HH:mm:ss')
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
	.notice-box div {
		margin-bottom: 6px;
	}

	:deep(.tr-sum td) {
		border: 1px solid #ebeef5 !important;
	}
</style>
