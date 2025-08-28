<template>
	<h4>合同信息 Project Information</h4>
	<jk-form>
		<tr>
			<jk-form-item label="合同名称">
				<el-select
					class="item-serial"
					value-key="id"
					placeholder=""
					remote
					clearable
					filterable
					:remote-method="fetchHeTong"
					v-model="formData.contractName"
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
		</tr>
		<tr>
			<jk-form-item label="合同编号">
				<el-input v-model="formData.contractNo"> </el-input>
			</jk-form-item>
		</tr>
		<tr>
			<jk-form-item label="合同金额">
				<jk-inputmoney v-model="formData.contractAmount" :numberDisabled="isDisabled"></jk-inputmoney>
			</jk-form-item>
		</tr>
		<tr>
			<jk-form-item label="合同签订日期">
				<el-date-picker
					class="time-picker"
					format="YYYY-MM-DD"
					value-format="YYYY-MM-DD"
					v-model="formData.sealDate"
					type="date"
					style="width: 100%"
					placeholder="请选择日期"
				/>
			</jk-form-item>
			<jk-form-item label="合同归档日期">
				<el-date-picker
					class="time-picker"
					format="YYYY-MM-DD"
					value-format="YYYY-MM-DD"
					v-model="formData.filingDate"
					type="date"
					style="width: 100%"
					placeholder="请选择日期"
				/>
			</jk-form-item>
		</tr>
		<tr>
			<jk-form-item label="开工日期">
				<el-date-picker
					class="time-picker"
					format="YYYY-MM-DD"
					value-format="YYYY-MM-DD"
					v-model="formData.startDate"
					type="date"
					style="width: 100%"
					placeholder="请选择日期"
				/>
			</jk-form-item>
			<jk-form-item label="完工日期">
				<el-date-picker
					class="time-picker"
					format="YYYY-MM-DD"
					value-format="YYYY-MM-DD"
					v-model="formData.endDate"
					type="date"
					style="width: 100%"
					placeholder="请选择日期"
				/>
			</jk-form-item>
		</tr>
		<tr>
			<jk-form-item label="客户编码">
				<el-input size="large" v-model="formData.ctmCode"></el-input>
			</jk-form-item>
			<jk-form-item label="客户名称">
				<el-input size="large" v-model="formData.ctmName"></el-input>
			</jk-form-item>
		</tr>
		<tr>
			<jk-form-item label="项目所在县市">
				<el-input size="large" v-model="formData.prjAddress"></el-input>
			</jk-form-item>
			<jk-form-item label="项目名称">
				<el-input size="large" v-model="formData.termLimit"></el-input>
			</jk-form-item>
		</tr>
		<tr>
			<jk-form-item label="竣工结算金额">
				<jk-inputmoney v-model="formData.completeAmount" :numberDisabled="isDisabled"></jk-inputmoney>
			</jk-form-item>
		</tr>
		<tr>
			<td class="table-cell">
				<div class="static-content-item">竣工结算资料说明</div>
			</td>
			<td colspan="6">
				<el-input size="large" v-model="formData.completeMemo" type="textarea" :autosize="{ minRows: 3 }"></el-input>
			</td>
		</tr>
		<tr>
			<td class="table-cell">
				<div class="static-content-item">总包合同对分包<br />的限制条款</div>
			</td>
			<td colspan="6">
				<el-input placeholder="" v-model="formData.clause" type="textarea" :autosize="{ minRows: 3 }"></el-input>
			</td>
		</tr>
		<tr>
			<td class="table-cell">
				<div class="static-content-item">竣工结算资料上传</div>
			</td>
			<td colspan="6">
				<XnNewUpload v-model="formData.completeAttach" :disabled="isDisabled"></XnNewUpload>
			</td>
		</tr>
	</jk-form>
</template>

<script setup name="hetong">
	import argmentArchive from '@/api/biz/argmentArchive'
	import subcontractApi from '@/api/crm/subcontractApi'

	const props = defineProps({
		modelValue: {
			type: Object,
			default: () => {}
		},
		disabled: {
			type: Boolean,
			default: () => false
		}
	})
	const isDisabled = ref(props.disabled)
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const emit = defineEmits(['update:modelValue', 'onBack'])
	const formData = computed({
		get() {
			return props.modelValue
		},
		set(value) {
			emit('update:modelValue', value)
		}
	})
	//获取合同编号
	const htOptions = ref([])
	async function fetchHeTong(query) {
		const ret = await argmentArchive.pageHtFiling({
			searchKey: query || undefined,
			size: 10,
			current: 1
		})
		htOptions.value = ret.records
	}
	//选择合同后调用分包合同编号逻辑
	async function setItems(item) {
		formData.value.contractNo = item.contractNo
		formData.value.sealDate = item.sealDate
		formData.value.filingDate = item.filingDate
		formData.value.contractName = item.projectName
		formData.value.termLimit = item.projectName
		formData.value.contractAmount = item.contractAmount
		formData.value.completeAmount = item.contractAmount
		const ret = await subcontractApi.page({
			mainContractNo: item.contractNo
		})
		if (ret.code == 200) {
			emit('onBack', ret.data.records)
		}
	}
	// ------------------------------------------------------业务固定模板结束-------------------------------------------------------
	onBeforeMount(async () => {
		fetchHeTong()
	})
	defineExpose({})
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(.ant-input-number-input) {
		margin-left: -4px !important;
		font-size: 14px !important;
	}
	.country-group {
		display: grid !important;
	}

	:deep(.el-form-item__error) {
		margin-left: 8px;
	}
	:deep().el-date-editor {
		width: 100%;
	}
	:deep().ant-input-number-group-addon {
		color: #909399;
		border: 0;
		background-color: unset;
	}
	:deep().ant-input-number-group-wrapper {
		width: 100%;
	}
	:deep().ant-input-number-disabled {
		background-color: unset;
		color: black;
	}
</style>
