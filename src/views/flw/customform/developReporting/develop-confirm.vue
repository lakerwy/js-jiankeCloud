<template>
	<div>
		<JkFormArea type="flow" title="需求验收" :sn="formData.sn" :disabled="isDisabled">
			<h4>需求基本信息 Invoicing Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="关联需求单" required>
						<el-select v-model="formData.relatedName" placeholder="" clearable value-key="id" @change="setItems">
							<el-option v-for="item in selsetList" :label="item.sn + '-' + item.applyName" :value="item"></el-option>
						</el-select>
					</jk-form-item>
					<jk-form-item label="需求单流水号">
						<div
							class="text-blue-400 cursor-pointer text-center min-w-16"
							@click="toDetail(formData.XQprocessInstanceId)"
						>
							{{ formData.relatedSn }}
						</div>
					</jk-form-item>
				</tr>
			</jk-form>

			<h4>需求结算</h4>
			<jk-form>
				<!-- <tr>
					<jk-form-item label="预估成本">
						<el-input placeholder="自动带出" disabled v-model="formData.estimagedCost"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="实际成本">
						<el-input placeholder="" v-model="formData.actualCost"></el-input>
					</jk-form-item>
				</tr> -->
				<tr>
					<jk-form-item label="需求结算类型">
						<el-select v-model="formData.settlementType" placeholder="" clearable>
							<el-option value="正常结算"></el-option>
							<el-option value="需求终止"></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="需求情况说明">
						<el-input
							type="textarea"
							:autosize="{ minRows: 3 }"
							placeholder=""
							v-model="formData.situationDesc"
						></el-input>
					</jk-form-item>
				</tr>
				<tr v-if="formData.settlementType == '需求终止'">
					<jk-form-item label="需求终止原因">
						<el-input
							type="textarea"
							:autosize="{ minRows: 3 }"
							placeholder=""
							v-model="formData.readjustReason"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="需求证明附件">
						<XnNewUpload v-model="formData.proofAttach" placeholder=""></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import processApi from '@/api/flw/processApi'
	import { processStatus } from '@/utils/constants'
	import developApplyApi from '@/api/info/developApplyApi'
	import developConfirmApi from '@/api/info/developConfirmApi'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { indexRequirementCheck } from './index'
	import { processCopy } from '@/utils/index'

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
				formData.value = tool.serializeOrDeserialize(
					{
						...newVal
					},
					false
				)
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
			label: '关联需求单',
			prop: 'relatedName'
		},
		{
			label: '需求单流水号',
			prop: 'relatedSn'
		}
	]
	const processDetailRef = ref()
	function toDetail(id) {
		if (id) {
			processDetailRef.value.onOpen({ id })
		} else {
			ElMessage.warning('该立项为旧数据未经过流程，无详细信息')
		}
	}
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			formData.value.indexDetailOption = indexRequirementCheck
			formDataFmt.value = { ...formData.value }
			tool.checkRequired(rules, formDataFmt.value)
			resolve(tool.serializeOrDeserialize(formDataFmt.value))
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value

			const ret = isDisabled.value
				? await developConfirmApi.edit(formData.value)
				: await developConfirmApi.add(formData.value)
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
		const ret = await developApplyApi.listPage({
			sn: query,
			size: 50,
			current: 0
		})
		if (ret.code == 200) {
			nextTick(() => {
				selsetList.value = ret.data.records
			})
		}
	}
	function setItems(item) {
		nextTick(() => {
			formData.value.bizDevFormId = item.id
			formData.value.relatedSn = item.sn
			formData.value.estimagedCost = item.estimagedCost
			formData.value.relatedName = item.applyName
			formData.value.XQprocessInstanceId = item.processInstanceId
		})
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
