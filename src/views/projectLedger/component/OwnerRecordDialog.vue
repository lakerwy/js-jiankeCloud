<template>
	<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
		<JkFormArea
			title="项目款-业主结算记录"
			type="work"
			:disabled="actionType == 'see'"
			@save="save"
			v-model="actionType"
		>
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="项目合同名称" required>
						<el-select
							value-key="id"
							placeholder=""
							remote
							size="large"
							clearable
							filterable
							:filter-method="fetchHeTong"
							v-model="formData.contractName"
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
						<el-input placeholder="" v-model="formData.contractNo" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="业主单位">
						<el-input placeholder="" v-model="formData.contractCounterparty" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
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
					<jk-form-item label="结算日期" required>
						<el-date-picker
							type="date"
							style="width: 100%"
							v-model="formData.settleDate"
							placeholder="选择日期"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</jk-form-item>
					<jk-form-item label="竣工日期" :required="formData.settleType == '竣工结算'">
						<el-date-picker
							type="date"
							style="width: 100%"
							v-model="formData.completeDate"
							placeholder="选择日期"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="结算金额(元)" required>
						<el-input-number :controls="false" v-model="formData.settleAmount"></el-input-number>
					</jk-form-item>
					<jk-form-item label="送审金额(元)" :required="formData.settleType == '竣工结算'">
						<el-input-number :controls="false" v-model="formData.reviewAmount"></el-input-number>
					</jk-form-item>
					<jk-form-item label="质量保证金(元)" :required="formData.settleType == '竣工结算'">
						<el-input-number :controls="false" v-model="formData.qualityAmount"></el-input-number>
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
					<jk-form-item label="税率(%)" required>
						<el-input-number min="0" :controls="false" v-model="formData.taxRate"></el-input-number>
					</jk-form-item>
					<jk-form-item label="税额(元)" required>
						<el-input-number :controls="false" v-model="formData.taxAmount"></el-input-number>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="备注">
						<el-input type="textarea" rows="3" placeholder="" v-model="formData.settleMemo"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>结算审批信息</h4>
			<jk-form>
				<tr>
					<jk-form-item label="结算状态">
						<el-select clearable v-model="formData.settleStatus">
							<el-option
								v-for="(item, index) in settleStatusType"
								:key="index"
								:label="item.label"
								:value="item.value"
							></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="业主确认人">
						<el-input placeholder="" v-model="formData.ownerSure"></el-input>
					</jk-form-item>
					<jk-form-item label="业主确认日期">
						<el-date-picker
							type="date"
							style="width: 100%"
							v-model="formData.ownerSureDate"
							placeholder="选择日期"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="我方经办人">
						<el-input placeholder="" v-model="formData.optName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="审批意见">
						<el-input type="textarea" rows="3" v-model="formData.auditMemo"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>财务信息</h4>
			<jk-form>
				<tr>
					<jk-form-item label="发票状态">
						<el-select clearable v-model="formData.invoiceStatus">
							<el-option value="未开票"></el-option>
							<el-option value="已开票"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="关联发票号码">
						<el-select
							value-key="id"
							placeholder=""
							remote
							size="large"
							clearable
							filterable
							:filter-method="fetchInvoice"
							v-model="formData.invoiceJson"
							style="width: 100%"
						>
							<el-option
								v-for="(item, index) in invoiceOption"
								:key="index"
								:label="item.fpNo"
								:value="item.fpNo"
							></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="实际付款金额(元)">
						<el-input-number :controls="false" v-model="formData.realPayAmount"></el-input-number>
					</jk-form-item>
					<jk-form-item label="付款日期">
						<el-date-picker
							type="date"
							style="width: 100%"
							v-model="formData.payDate"
							placeholder="选择日期"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="滞纳金(元)">
						<el-input-number :controls="false" v-model="formData.lateAmount"></el-input-number>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
	</el-drawer>
</template>

<script setup name="OwnerRecordDialog">
	// -----------------------抽屉部分--------------------------
	import tool from '@/utils/tool'
	import ownerRecordApi from '@/api/projectLedger/ownerRecordApi'
	import { Swall } from '@/utils/common'
	import hetongApi from '@/api/crm/hetongApi'
	import { settlementType, settleStatusType } from '@/utils/constants'
	import saleListApi from '@/api/prjPayment/saleListApi'

	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	const rules = [
		{ label: '项目合同名称', prop: 'contractName' },
		{ label: '结算类型', prop: 'settleType' },
		{ label: '结算日期', prop: 'settleDate' },
		{ label: '结算金额', prop: 'settleAmount' },
		{ label: '结算内容描述', prop: 'settleContent' },
		{ label: '工程量清单附件', prop: 'billAttach' },
		{ label: '税率', prop: 'taxRate' },
		{ label: '税额', prop: 'taxAmount' },
	]
	const emit = defineEmits(['success'])
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
			if (formData.value.settleType == '竣工结算') {
				tool.checkRequired(
					[
						{ label: '竣工日期', prop: 'completeDate' },
						{ label: '送审金额', prop: 'reviewAmount' },
						{ label: '质量保证金', prop: 'qualityAmount' }
					],
					formDataFmt
				)
			}
		} catch (error) {
			return false
		}
		const ret =
			actionType.value == 'edit' ? await ownerRecordApi.edit(formDataFmt) : await ownerRecordApi.add(formDataFmt)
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
	// -----------------------抽屉部分结束--------------------------
	const htOptions = ref([])
	async function fetchHeTong(query) {
		const ret = await hetongApi.page({
			searchKey: query || '',
			size: 10,
			current: 1,
			status: 1
		})
		if (ret.code == 200) {
			htOptions.value = ret.data.records
		}
	}
	function setItems(item) {
		nextTick(() => {
			formData.value.hetongId = item.id
			formData.value.contractName = item.projectName
			formData.value.contractNo = item.contractNo
			formData.value.contractCounterparty = item.counterparty
		})
	}
	const invoiceOption = ref([])
	async function fetchInvoice(query) {
		const ret = await saleListApi.page({
			searchKey: query || '',
			size: 10,
			current: 1,
			status: 1
		})
		if (ret.code == 200) {
			invoiceOption.value = ret.data.records
		}
	}
	onMounted(() => {
		fetchHeTong()
		fetchInvoice()
	})
	defineExpose({
		open
	})
</script>

<style scoped lang="scss"></style>
