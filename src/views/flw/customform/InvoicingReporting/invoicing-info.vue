<template>
	<div>
		<JkFormArea type="flow" title="成本发票录入申请" :sn="formData.sn" :disabled="isDisabled">
			<h4>本次操作类型 ActionType</h4>
			<jk-form>
				<tr>
					<jk-form-item label="申请人单位" required>
						<el-radio-group v-model="formData.applyUnit" size="small">
							<el-radio label="总部"> </el-radio>
							<el-radio label="分公司"> </el-radio>
							<el-radio label="零星"> </el-radio>
						</el-radio-group>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="申请人" required>
						<el-input placeholder="请填写实际操作人姓名" v-model="formData.applyName"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>发票基本信息 Invoicing Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="是否施工" colWidth="400">
						<el-radio-group v-model="formData.isConPrj" size="small">
							<el-radio label="是"> </el-radio>
							<el-radio label="否"> </el-radio>
						</el-radio-group>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="销售发票流水号">
						<el-select
							value-key="id"
							placeholder=""
							clearable
							filterable
							style="width: 100%"
							remote
							:filter-method="queryLazy"
							v-model="formData.kpSn"
							@change="setItems"
						>
							<el-option
								v-for="(item, index) in selsetList"
								:key="index"
								:label="item.label"
								:value="item.value"
							></el-option>
						</el-select>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="项目名称" required>
						<el-input placeholder="" v-model="formData.htProjectName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="合同编号" required>
						<el-input placeholder="" v-model="formData.htContractNo"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="价税合计金额">
						<el-input placeholder="选择发票后自动计算" disabled v-model="formData.amountTotal"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>成本票应收</h4>
			<el-table
				border
				:headerCellStyle="{ backgroundColor: '#f6f6f6' }"
				size="small"
				:data="formData.costList"
				show-summary
				class="mb-4"
				:summary-method="
					(v) => {
						return tool.getSummaries(v, ['amount'])
					}
				"
			>
				<el-table-column label="成本票单位" prop="costUnit"> </el-table-column>
				<el-table-column label="税率(%)" prop="taxRate"> </el-table-column>
				<el-table-column label="含税金额" prop="amount"> </el-table-column>
			</el-table>
			<h4>成本票确认</h4>
			<JkDynamicTable
				show-summary
				v-model="formData.billList"
				:summary-method="
					(v) => {
						return tool.getSummaries(v, ['amount', 'unTaxAmount', 'taxAmount'])
					}
				"
			>
				<el-table-column label="开票日期" prop="kpDate" width="150" labelClassName="labelRequired">
					<template #default="scope">
						<el-date-picker
							type="date"
							v-model="scope.row.kpDate"
							placeholder="选择日期"
							style="width: 100%"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</template>
				</el-table-column>
				<el-table-column label="分包合同编号" prop="fbContractNo" width="140">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.fbContractNo"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="供应商名称" prop="prvName" width="140" labelClassName="labelRequired">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.prvName"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="发票类型" prop="unitName" width="120" labelClassName="labelRequired">
					<template #default="scope">
						<el-select v-model="scope.row.fpType" placeholder="" clearable>
							<el-option value="纸质专票"></el-option>
							<el-option value="纸质普票"></el-option>
							<el-option value="电子普票"></el-option>
							<el-option value="电子专票"></el-option>
						</el-select>
					</template>
				</el-table-column>
				<el-table-column label="发票号码" prop="fpNo" width="140" labelClassName="labelRequired">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.fpNo"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="发票内容" prop="content" width="200" labelClassName="labelRequired">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.content"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="税率(%)" prop="taxRate" width="80" labelClassName="labelRequired">
					<template #default="scope">
						<el-input-number :controls="false" placeholder="" v-model="scope.row.taxRate"></el-input-number>
					</template>
				</el-table-column>
				<el-table-column label="含税金额" prop="amount" width="200" labelClassName="labelRequired">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.amount"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="不含税金额" prop="unTaxAmount" width="100" labelClassName="labelRequired">
					<template #default="scope">
						<el-input-number :controls="false" placeholder="" v-model="scope.row.unTaxAmount"></el-input-number>
					</template>
				</el-table-column>
				<el-table-column label="税额" prop="taxAmount" width="100" labelClassName="labelRequired">
					<template #default="scope">
						<el-input-number :controls="false" placeholder="" v-model="scope.row.taxAmount"></el-input-number>
					</template>
				</el-table-column>
				<el-table-column label="收款单位编码" prop="unitCode" width="150">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.unitCode"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="收款单位名称" prop="unitName" width="200" labelClassName="labelRequired">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.unitName"></el-input>
					</template>
				</el-table-column>

				<el-table-column label="备注" prop="memo" width="200">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.memo"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="附件" prop="attach" width="250" labelClassName="labelRequired">
					<template #default="scope">
						<XnNewUpload v-model="scope.row.attach" placeholder=""></XnNewUpload>
					</template>
				</el-table-column>
			</JkDynamicTable>
		</JkFormArea>
	</div>
</template>

<script setup>
	import invoiceCostApi from '@/api/prjPayment/invoiceCostApi'
	import invoiceApi from '@/api/prjPayment/invoiceApi'
	import tool from '@/utils/tool'
	import SnowflakeId from 'snowflake-id'
	import processApi from '@/api/flw/processApi'
	import { processStatus } from '@/utils/constants'
	import { processCopy } from '@/utils/index'

	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})
	const formData = ref({})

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
				if (!formData.value.billList) formData.value.billList = []
				if (!formData.value.costList) formData.value.costList = []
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
			let checkArrary = ['applyUnit', 'applyName', 'htProjectName', 'htContractNo', 'billList']
			let labelArry = [
				'kpDate',
				'prvName',
				'fpType',
				'fpNo',
				'content',
				'taxRate',
				'amount',
				'unTaxAmount',
				'taxAmount',
				'unitName',
				'attach'
			]

			tool.checkRequired(checkArrary, formData.value)
			for (const item of formData.value.billList) {
				tool.checkRequired(labelArry, item)
			}
			formDataFmt.value = { ...formData.value }
			formDataFmt.value.billList = formData.value.billList.length > 0 ? JSON.stringify(formData.value.billList) : ''
			formDataFmt.value.costList = formData.value.costList.length > 0 ? JSON.stringify(formData.value.costList) : ''
			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value

			const ret = isDisabled.value
				? await invoiceCostApi.edit(formData.value)
				: await invoiceCostApi.add(formData.value)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	// 开票信息

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})
	const selsetList = ref([])
	async function queryLazy(query = '') {
		const ret = await invoiceApi.page({
			sn: query,
			size: 50,
			current: 0
		})
		if (ret.code == 200) {
			nextTick(() => {
				selsetList.value = ret.data.records
					.filter((v) => v.status == processStatus.COMPLETED)
					.map((item) => ({
						label: item.sn + '-' + item.htProjectName,
						value: item
					}))
			})
		}
	}
	function setItems(item) {
		formData.value.htProjectName = item.htProjectName
		formData.value.kpSn = item.sn
		formData.value.htContractNo = item.htContractNo
		formData.value.costList = item.costList
		formData.value.amountTotal = item.billList ? item.billList.reduce((pre, cur) => pre + cur.amount, 0).toFixed(2) : ''
	}
	onBeforeMount(async () => {
		await queryLazy()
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
