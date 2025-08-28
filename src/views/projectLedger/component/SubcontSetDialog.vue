<template>
	<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
		<JkFormArea title="分包结算记录" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="分包合同名称" required>
						<el-select
							value-key="id"
							placeholder=""
							remote
							size="large"
							clearable
							filterable
							:filter-method="fetchHeTong"
							v-model="formData.subContractName"
							style="width: 100%"
							@change="setItems"
						>
							<el-option
								v-for="(item, index) in htOptions"
								:key="index"
								:label="item.projectName"
								:value="item"
							></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="合同编号">
						<el-input placeholder="" v-model="formData.subContractNo" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="乙方">
						<el-input placeholder="" v-model="formData.subContractCounterparty" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="分包类型">
						<el-input placeholder="" v-model="formData.subContractSecondLevel" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="费用性质">
						<el-input
							placeholder=""
							:model-value="
								formData.subContractExpenseNature ? expenseNatureObj[formData.subContractExpenseNature] : ''
							"
							disabled
						></el-input>
					</jk-form-item>
					<jk-form-item label="结算类型" required>
						<el-select clearable v-model="formData.settleType">
							<el-option
								v-for="(item, index) in settlementType"
								:key="index"
								:label="item.label"
								:value="item.value"
							></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="结算日期" required>
						<el-date-picker
							type="date"
							style="width: 100%"
							v-model="formData.settleDate"
							placeholder="选择日期"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</jk-form-item>
					<jk-form-item label="申报结算金额(元)">
						<el-input-number :controls="false" v-model="formData.applyAmount"></el-input-number>
					</jk-form-item>
					<jk-form-item label="审核结算金额(元)" required>
						<el-input-number :controls="false" v-model="formData.reviewAmount"></el-input-number>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="结算内容描述" required>
						<el-input type="textarea" rows="3" placeholder="" v-model="formData.settleContent"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="工程量清单附件" required>
						<XnNewUpload v-model="formData.billAttach"></XnNewUpload>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="扣管理费">
						<el-input-number :controls="false" v-model="formData.deductManageAmount"></el-input-number>
					</jk-form-item>
					<jk-form-item label="扣签字费">
						<el-input-number :controls="false" v-model="formData.deductSignAmount"></el-input-number>
					</jk-form-item>
					<jk-form-item label="扣税差">
						<el-input-number :controls="false" v-model="formData.deductTaxAmount"></el-input-number>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="其他扣款">
						<el-input-number :controls="false" v-model="formData.deductOtherAmount"></el-input-number>
					</jk-form-item>
					<jk-form-item label="结算净额">
						<el-input-number :controls="false" v-model="formData.settleAmount"></el-input-number>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="备注">
						<el-input type="textarea" rows="3" placeholder="" v-model="formData.settleMemo"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>审批与支付</h4>
			<jk-form>
				<tr>
					<jk-form-item label="结算状态">
						<el-select clearable v-model="formData.settleStatus">
							<el-option
								v-for="(item, index) in subSettleType"
								:key="index"
								:label="item.label"
								:value="item.value"
							></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="总包审核人">
						<el-input placeholder="" v-model="formData.subSure"></el-input>
					</jk-form-item>
					<jk-form-item label="审核日期">
						<el-date-picker
							type="date"
							style="width: 100%"
							v-model="formData.subSureDate"
							placeholder="选择日期"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="实际支付金额(元)">
						<el-input-number :controls="false" v-model="formData.realPayAmount"></el-input-number>
					</jk-form-item>
					<jk-form-item label="支付日期">
						<el-date-picker
							type="date"
							style="width: 100%"
							v-model="formData.payDate"
							placeholder="选择日期"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</jk-form-item>
					<jk-form-item label="质保金预留(元)">
						<el-input-number :controls="false" v-model="formData.qualityAmount"></el-input-number>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="滞纳金(元)">
						<el-input-number :controls="false" v-model="formData.lateAmount"></el-input-number>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="结算争议记录">
						<el-input type="textarea" rows="3" v-model="formData.disputeMemo"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
	</el-drawer>
</template>

<script setup name="subcontSetDialog">
	// -----------------------抽屉部分--------------------------
	import tool from '@/utils/tool'
	import subcontSettlementApi from '@/api/projectLedger/subcontSettlementApi'
	import { Swall } from '@/utils/common'
	import subcontractApi from '@/api/crm/subcontractApi'
	import { settlementType, settleStatusType, subSettleType, expenseNatureObj } from '@/utils/constants'

	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	const rules = [
		{ label: '分包合同名称', prop: 'subContractName' },
		{ label: '结算类型', prop: 'settleType' },
		{ label: '结算日期', prop: 'settleDate' },
		{ label: '审核结算金额', prop: 'reviewAmount' },
		{ label: '结算内容描述', prop: 'settleContent' },
		{ label: '工程量清单附件', prop: 'billAttach' }
	]
	const emit = defineEmits(['success'])
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret =
			actionType.value == 'edit'
				? await subcontSettlementApi.edit(formDataFmt)
				: await subcontSettlementApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			emit('success')
			drawer.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	function open(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
	}
	defineExpose({
		open
	})
	// -----------------------抽屉部分结束--------------------------
	const htOptions = ref([])
	async function fetchHeTong(query) {
		const ret = await subcontractApi.page({
			searchKey: query || '',
			size: 10,
			current: 1,
			status: '1'
		})
		if (ret.code == 200) {
			htOptions.value = ret.data.records
		}
	}
	function setItems(item) {
		nextTick(() => {
			formData.value.subHetongId = item.id
			formData.value.subContractName = item.projectName
			formData.value.subContractNo = item.contractNo
			formData.value.subContractCounterparty = item.counterparty
			formData.value.subContractSecondLevel = item.secondLevel
			formData.value.subContractExpenseNature = item.expenseNature
		})
	}
	onMounted(() => {
		fetchHeTong()
	})
</script>

<style scoped lang="scss"></style>
