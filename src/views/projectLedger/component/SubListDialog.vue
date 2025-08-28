<template>
	<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetSubInfo">
		<JkFormArea title="分包合同详情" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="合同名称">
						<el-input type="text" clearable v-model="subInfo.projectName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="甲方">
						<el-input type="text" clearable v-model="subInfo.firstparty"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="乙方">
						<el-input type="text" clearable v-model="subInfo.counterparty"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="分包类型">
						<el-select v-model="subInfo.secondLevel" placeholder="">
							<el-option
								v-for="item in projectOptions"
								:key="item.value"
								:label="item.label + '分包'"
								:value="item.label + '分包'"
							></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="责任部门">
						<el-select
							value-key="id"
							placeholder=""
							clearable
							filterable
							style="width: 100%"
							v-model="subInfo.companyOrDepartment"
							@change="setParterItem"
						>
							<el-option v-for="(item, index) in parList" :key="index" :label="item.name" :value="item"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="责任人">
						<el-input type="text" clearable v-model="subInfo.owner"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="合同金额">
						<el-input type="text" clearable v-model="subInfo.contractAmount"></el-input>
					</jk-form-item>
					<jk-form-item label="合同盖章日期">
						<el-date-picker
							type="date"
							v-model="subInfo.sealDate"
							placeholder="选择日期"
							style="width: 128px"
							size="default"
							format="YYYY-MM-DD"
							class="time-picker"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</jk-form-item>
					<jk-form-item label="归档日期">
						<el-date-picker
							type="date"
							v-model="subInfo.filingDate"
							placeholder="选择日期"
							style="width: 100%"
							size="default"
							format="YYYY-MM-DD"
							class="time-picker"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</jk-form-item>
					<jk-form-item label="原件归档">
						<el-select value-key="" placeholder="" clearable filterable v-model="subInfo.isFiling">
							<el-option
								v-for="(item, index) in isFileOptions"
								:key="index"
								:label="item.label"
								:value="item.label"
							></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="费用性质">
						<el-select v-model="subInfo.expenseNature" placeholder="" @change="changeNature">
							<el-option
								v-for="item in subNatureOptions"
								:key="item.value"
								:label="item.label"
								:value="item.value"
							></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="其他">
						<el-input type="text" clearable v-model="subInfo.expenseNatureMemo"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>源合同信息 Source Contract Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="合同名称">
						<el-select
							value-key="id"
							placeholder=""
							clearable
							style="width: 100%"
							filterable
							remote
							:filter-method="queryLazy"
							v-model="subInfo.mainContractName"
							@change="setItems"
						>
							<el-option
								v-for="(item, index) in selsetList"
								:key="index"
								:label="item.projectName"
								:value="item"
							></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="合同编号">
						<el-input disabled type="text" clearable v-model="subInfo.mainContractNo"></el-input>
					</jk-form-item>
					<jk-form-item label="合同金额">
						<el-input disabled type="text" clearable v-model="subInfo.mainContractAmount"></el-input>
					</jk-form-item>
					<jk-form-item label="工程类别">
						<el-input clearable disabled resize="none" v-model="subInfo.mainContractSecondLevel"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>附件信息 Attachment information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="合同扫描件">
						<XnNewUpload v-model="subInfo.attachments"></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>其它信息 Other information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="原件份数">
						<el-input clearable v-model="subInfo.copys"></el-input>
					</jk-form-item>
					<jk-form-item label="页次">
						<el-input clearable resize="none" v-model="subInfo.page"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="备注">
						<el-input type="textarea" clearable rows="5" resize="none" v-model="subInfo.note"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
	</el-drawer>
</template>

<script setup name="CollectDialog">
	import subcontractApi from '@/api/crm/subcontractApi'
	import tool from '@/utils/tool'
	import partnerApi from '@/api/info/partnerApi'
	import { isFileOptions, subNatureOptions } from '@/utils/argConstants'
	import hetongApi from '@/api/crm/hetongApi'
	import { Swall } from '@/utils/common'

	const projectOptions = tool.dictList('PROJECTTYPE')
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	const rules = []
	const emit = defineEmits(['success'])
	const save = async () => {
		if (!subInfo.value.contractAmount) {
			Swall('error', '请补全合同金额')
			return
		}
		if (actionType.value !== 'edit') {
			subInfo.value.contractNo = 'FB'
		}
		const ret =
			actionType.value == 'edit' ? await subcontractApi.edit(subInfo.value) : await subcontractApi.add(subInfo.value)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			drawer.value = false
			resetSubInfo()
			emit('success')
		}
	}
	function resetSubInfo() {
		subInfo.value = {}
	}
	function open(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
		getSubContractById(row.id)
	}
	const subInfo = ref({})
	async function getSubContractById(id) {
		const ret = await subcontractApi.detail({ id })
		if (ret.code == 200) {
			subInfo.value = { ...ret.data }
		}
	}
	function setParterItem(item) {
		subInfo.value.companyOrDepartment = item.name
		subInfo.value.owner = item.contact
	}
	function changeNature(item) {
		console.log('item', item)
		if (item != 4) {
			subInfo.value.expenseNatureMemo = ''
		}
	}
	const parList = ref([])
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records
		}
	}
	const selsetList = ref([])
	async function queryLazy(query) {
		const ret = await hetongApi.page({
			searchKey: query,
			size: 20,
			current: 0
		})
		if (ret.code == 200) {
			selsetList.value = ret.data.records
		}
	}
	function setItems(item) {
		nextTick(() => {
			subInfo.value.hetongId = item.id
			subInfo.value.mainContractName = item.projectName
			subInfo.value.mainContractNo = item.contractNo
			subInfo.value.mainContractAmount = item.contractAmount
			subInfo.value.mainContractSecondLevel = item.secondLevel
		})
	}
	onMounted(async () => {
		await getPartnerList()
		await queryLazy()
	})
	defineExpose({
		open
	})
</script>

<style scoped lang="scss"></style>
