<template>
	<el-drawer v-model="drawerVisible" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
		<JkFormArea title="拨付台账" :disabled="actionType == 'see'" @save="save" v-model="actionType">
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="项目名称" required>
						<el-select
							value-key="id"
							clearable
							placeholder="请选择或输入搜索"
							ref="mySelect"
							remote
							filterable
							:remote-method="getHetongList"
							v-model="detail.projectName"
							style="width: 100%"
							@change="setItems"
						>
							<el-option
								v-for="(item, index) in argList"
								:key="index"
								:label="item.projectName"
								:value="item"
							></el-option>
						</el-select>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="合作类型" required>
						<el-radio-group v-model="detail.contractType" size="small">
							<el-radio label="分公司"></el-radio>
							<el-radio label="零星"></el-radio>
						</el-radio-group>
					</jk-form-item>

					<jk-form-item label="合作单位" required>
						<el-select
							v-if="detail.contractType === '分公司'"
							value-key="id"
							placeholder=""
							clearable
							filterable
							style="width: 100%"
							v-model="detail.unitName"
							@change="setParterItem"
						>
							<el-option v-for="(item, index) in parList" :key="index" :label="item.name" :value="item"></el-option>
						</el-select>

						<el-input v-if="detail.contractType === '零星'" v-model="detail.unitName" placeholder="请输入"></el-input>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="所属区域" required>
						<el-input v-model="detail.region" placeholder="请输入"></el-input>
						<!-- <el-select v-model="detail.region">
							<el-option
								v-for="item in regionOptions"
								:key="item.id"
								:label="item.label"
								:value="item.label"
							></el-option>
						</el-select> -->
					</jk-form-item>

					<jk-form-item label="合同金额" required>
						<a-input-number
							v-model:value="detail.contractAmount"
							:disabled="actionType == 'see'"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/$s?|(,*)/g, '')"
							:bordered="false"
							:controls="false"
							addon-after="元"
						/>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="累计回款" required>
						<a-input-number
							v-model:value="detail.receiveAmountAcc"
							:disabled="actionType == 'see'"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/$s?|(,*)/g, '')"
							:bordered="false"
							:controls="false"
							addon-after="元"
						/>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="本次回款" required>
						<a-input-number
							v-model:value="detail.receiveAmount"
							:disabled="actionType == 'see'"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/$s?|(,*)/g, '')"
							:bordered="false"
							:controls="false"
							addon-after="元"
						/>
					</jk-form-item>
					<jk-form-item label="本次回款时间" >
						<el-date-picker
							type="date"
							class="time-picker"
							v-model="detail.receiveAmountTime"
							placeholder="选择日期"
							style="width: 100%"
							size="default"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="本次管理费" required>
						<a-input-number
							v-model:value="detail.manageAmount"
							:disabled="actionType == 'see'"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/$s?|(,*)/g, '')"
							:bordered="false"
							:controls="false"
							addon-after="元"
						/>
					</jk-form-item>

					<jk-form-item label="本次拨付金额" required>
						<a-input-number
							v-model:value="detail.payAmount"
							:disabled="actionType == 'see'"
							:formatter="formatNumber"
							:parser="(value) => value.replace(/$s?|(,*)/g, '')"
							:bordered="false"
							:controls="false"
							addon-after="元"
						/>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="递交行政时间" >
						<el-date-picker
							type="date"
							class="time-picker"
							v-model="detail.submitXzTime"
							placeholder="选择日期"
							style="width: 100%"
							size="default"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</jk-form-item>

					<jk-form-item label="递交财务时间" >
						<el-date-picker
							type="date"
							class="time-picker"
							v-model="detail.submitCwTime"
							placeholder="选择日期"
							style="width: 100%"
							size="default"
							format="YYYY-MM-DD"
							value-format="YYYY-MM-DD HH:mm:ss"
						></el-date-picker>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="登记人">
						<el-input v-model="detail.updateUserName" placeholder="自动带出" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="登记时间">
						<el-input v-model="detail.updateTime" placeholder="自动带出" disabled></el-input>
					</jk-form-item>
				</tr>

				<tr>
					<jk-form-item label="备注">
						<el-input type="textarea" :autosize="{ minRows: 2 }" v-model="detail.memo" placeholder="请输入"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
	</el-drawer>
</template>

<script setup>
	import router from '@/router'
	import allotLedgerApi from '@/api/biz/allotLedgerApi'
	import hetongApi from '@/api/crm/hetongApi'
	import partnerApi from '@/api/info/partnerApi'
	import { formatNumber, rules } from '../index'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Delete, Plus } from '@element-plus/icons'
	import _ from 'lodash'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import { timeFmt } from '@/utils'
	import tool from '@/utils/tool'

	const userInfo = tool.data.get('USER_INFO')
	const userDictionary = tool.data.get('userDictionary')
	const drawerVisible = ref(false)

	// 数据初始化
	const actionType = ref('')
	const detail = ref({})

	function itemHandle(data, type) {
		console.log('itemHandle', type, data)
		detail.value = data
		detail.value.updateUserName = userDictionary[data?.updateUser]?.name || userDictionary[data?.createUser]?.name
		if (type == 'add') detail.value.updateUserName = userInfo.name
		detail.value.updateTime = data?.updateTime || data?.createTime
		actionType.value = type
		drawerVisible.value = true
	}

	// 项目名称
	function setItems(item) {
		console.log('setItems', item)
		detail.value.projectName = item.projectName
		detail.value.hetongId = item.id
		detail.value.contractNo = item.contractNo
		detail.value.region = item.region
		detail.value.contractAmount = item.contractAmount
	}
	// 保存
	const emit = defineEmits(['itemSave'])
	const save = async () => {
		if (detail.value?.contractType == '零星') {
			detail.value.orgId = ''
			detail.value.unitId = ''
		}
		console.log('detail.value', detail.value)
		tool.checkRequired(rules, detail.value)
		let fmtData = { ...detail.value }
		const ret = fmtData?.id ? await allotLedgerApi.edit(fmtData) : await allotLedgerApi.add(fmtData)
		if (ret.code == 200) {
			Swall('success', '保存成功')

			emit('itemSave')
			drawerVisible.value = false
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		emit('itemSave')
	}

	// 搜索合同
	const argList = ref([])
	async function getHetongList(query) {
		let params = {
			current: 1,
			size: 20,
			// searchKey: query
			projectName: query,
			status: 1
		}

		const ret = await hetongApi.page(params)
		if (ret.code == 200) {
			argList.value = ret.data.records
		}
	}
	const parList = ref([])
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records
		}
	}

	function setParterItem(item) {
		console.log('setParterItem', item)
		detail.value.unitName = item.name
		detail.value.unitId = item.id
		detail.value.orgId = item.orgId
	}

	defineExpose({
		itemHandle,
		resetInfo
	})

	onMounted(async () => {
		await getHetongList()
		await getPartnerList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
