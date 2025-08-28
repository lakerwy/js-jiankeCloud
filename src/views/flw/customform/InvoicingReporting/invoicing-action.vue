<template>
	<div>
		<JkFormArea type="flow" title="销售发票异动申请" :sn="formData.sn" :disabled="isDisabled">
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
				<tr>
					<jk-form-item label="部门审核人" required>
						<JkUserSelect v-model="formData.auditor"></JkUserSelect>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="异动类型" required>
						<el-radio-group v-model="formData.moveType" size="small">
							<el-radio label="作废"> </el-radio>
							<el-radio label="冲红"> </el-radio>
						</el-radio-group>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>发票基本信息 Invoicing Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="发票号码" colWidth="400">
						<el-select
							value-key="id"
							placeholder=""
							clearable
							style="width: 100%"
							filterable
							remote
							:filter-method="queryLazy"
							v-model="formData.fpNo"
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
					<jk-form-item label="项目名称">
						<el-input placeholder="" disabled v-model="formData.shtProjectName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="销售合同编号">
						<el-input placeholder="" disabled v-model="formData.shtContractNo"></el-input>
					</jk-form-item>
					<jk-form-item label="采购方">
						<el-input placeholder="" disabled v-model="formData.spurchaser"></el-input>
					</jk-form-item>
					<jk-form-item label="开票日期">
						<el-input placeholder="" disabled v-model="formData.kpDate"></el-input>
					</jk-form-item>
					<jk-form-item label="发票类型">
						<el-input placeholder="" disabled v-model="formData.sfpType"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目价税合计金额">
						<el-input-number :controls="false" placeholder="" disabled v-model="formData.amount"></el-input-number
					></jk-form-item>
					<jk-form-item label="不含税金额">
						<el-input-number
							disabled
							:controls="false"
							placeholder=""
							:model-value="(formData.amount - formData.taxAmount).toFixed(2)"
						></el-input-number>
					</jk-form-item>
					<jk-form-item label="税率">
						<el-input-number :controls="false" placeholder="" disabled v-model="formData.taxRate"></el-input-number
					></jk-form-item>
					<jk-form-item label="税额">
						<el-input-number :controls="false" placeholder="" disabled v-model="formData.taxAmount"></el-input-number
					></jk-form-item>
				</tr>
				<tr></tr>
				<tr>
					<jk-form-item label="发票内容">
						<el-input placeholder="" disabled v-model="formData.content"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="理由">
						<el-input type="textarea" rows="4" placeholder="" v-model="formData.reason"></el-input
					></jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="发票上传">
						<XnNewUpload v-model="formData.fpAttach" placeholder=""></XnNewUpload>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="红字信息表上传">
						<XnNewUpload v-model="formData.redInfoAttach" placeholder=""></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>

			<h4>结果反馈 Result information</h4>
			<el-form :disabled="isDisabledObj.approve" size="large">
				<jk-form>
					<tr>
						<jk-form-item :label="formData.moveType == '作废' ? '发票作废日期' : '发票冲红日期'">
							<el-date-picker
								type="date"
								v-model="formData.moveDate"
								placeholder="选择日期"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>
					<template v-if="formData.moveType == '冲红'">
						<tr>
							<jk-form-item label="冲红发票号码">
								<el-input placeholder="" v-model="formData.redFpNo"></el-input>
							</jk-form-item>
							<jk-form-item label="税率">
								<el-input-number :controls="false" placeholder="" v-model="formData.redTaxRate"></el-input-number>
							</jk-form-item>
							<jk-form-item label="不含税金额">
								<el-input-number :controls="false" placeholder="" v-model="formData.redUnTaxAmount"></el-input-number>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="税额">
								<el-input-number :controls="false" placeholder="" v-model="formData.redTaxAmount"></el-input-number>
							</jk-form-item>
						</tr>
					</template>
				</jk-form>
			</el-form>
		</JkFormArea>
	</div>
</template>

<script setup>
	import invoiceMoveApi from '@/api/prjPayment/invoiceMoveApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import SnowflakeId from 'snowflake-id'
	import { nextTick } from 'vue'
	import invoiceApi from '@/api/prjPayment/invoiceApi'
	import { processStatus } from '@/utils/constants'
	import _ from 'lodash'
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
				formData.value.auditor = formData.value.auditor ? JSON.parse(formData.value.auditor) : []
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
	const rules = [
		{
			prop: 'applyUnit',
			label: '申请人单位'
		},
		{
			prop: 'moveType',
			label: '异动类型'
		},
		{
			prop: 'applyName',
			label: '申请人'
		},
		{
			prop: 'auditor',
			label: '部门审核人'
		}
	]
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			formDataFmt.value = { ...formData.value }
			if (formDataFmt.value.auditor.length > 0) {
				formDataFmt.value.auditorIds = formData.value.auditor.map((v) => v.id).join(',')
				formDataFmt.value.auditor = JSON.stringify(formData.value.auditor)
			}
			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			const ret = isDisabled.value
				? await invoiceMoveApi.edit(formData.value)
				: await invoiceMoveApi.add(formData.value)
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
	async function queryLazy(query) {
		const ret = await invoiceApi.billPage({
			fpNo: query,
			size: 20,
			current: 0
		})
		if (ret.code == 200) {
			nextTick(() => {
				selsetList.value = ret.data.records
					.filter((v) => v.sstatus == processStatus.COMPLETED)
					.map((item) => ({
						label: item.fpNo,
						value: item
					}))
			})
		}
	}
	function setItems(item) {
		const { id, ...filteredItem } = item // 使用解构赋值来排除 id 字段
		formData.value = { ...formData.value, ...filteredItem }
		formData.value.invoiceSaleBillId = id
		formData.value.fpNo = item.fpNo
	}
	onBeforeMount(() => {
		nextTick(() => {
			queryLazy()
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
