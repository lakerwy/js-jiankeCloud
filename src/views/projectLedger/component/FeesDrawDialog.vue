<template>
	<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
		<JkFormArea
			title="项目合同经营费用登记"
			type="work"
			:disabled="actionType == 'see'"
			@save="save"
			v-model="actionType"
		>
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="合同名称" required>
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
					<jk-form-item label="项目类型">
						<el-input placeholder="" v-model="formData.bizPrjType" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="项目地点">
						<el-input placeholder="" v-model="formData.bizPrjLocation" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="合同类型">
						<el-input placeholder="" v-model="formData.contractType" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="项目来源">
						<el-input placeholder="" v-model="formData.bizPrjHead" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="合同总额">
						<el-input placeholder="" v-model="formData.contractSumAmount" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="建科所占金额">
						<el-input placeholder="" v-model="formData.contractAmount" disabled></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>经营费 Operating Expenses</h4>
			<jk-form>
				<tr>
					<jk-form-item label="签字费比例(%)">
						<el-input-number :controls="false" v-model="formData.signRate"></el-input-number>
					</jk-form-item>
					<jk-form-item label="应收签字费总金额(元)">
						<el-input-number :controls="false" v-model="formData.signTotalAmount"></el-input-number>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="累计结算金额(元)">
						<el-input-number :controls="false" v-model="formData.signSettleAmount"></el-input-number>
					</jk-form-item>
					<jk-form-item label="累计收取金额(元)">
						<el-input-number :controls="false" v-model="formData.signPayAmount"></el-input-number>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="附件">
						<XnNewUpload v-model="formData.signAttach"></XnNewUpload>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="备注">
						<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.signMemo"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
	</el-drawer>
</template>

<script setup name="feesDrawDialog">
	// -----------------------抽屉部分--------------------------
	import tool from '@/utils/tool'
	import feesDrawApi from '@/api/projectLedger/feesDrawApi'
	import { Swall } from '@/utils/common'
	import hetongApi from '@/api/crm/hetongApi'

	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	const rules = [{ label: '合同名称', prop: 'contractName' }]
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
		const ret = actionType.value == 'edit' ? await feesDrawApi.edit(formDataFmt) : await feesDrawApi.add(formDataFmt)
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
			formData.value.bizPrjType = item.bizProjectType
			formData.value.bizPrjLocation = item.bizProjectLocation
			formData.value.contractType = item.contractType
			formData.value.bizPrjHead = item.bizPrjHead
			formData.value.contractSumAmount = item.sumAmount
			formData.value.contractAmount = item.contractAmount
		})
	}
	onMounted(() => {
		fetchHeTong()
	})
</script>

<style scoped lang="scss"></style>
