<template>
	<div style="display: flex; justify-content: center; margin-bottom: 5px">
		<div id="printArea" style="width: 999px">
			<el-form ref="formRef" :model="formData" :disabled="isDisabled">
				<div class="table-container">
					<table class="table-layout" style="position: relative; margin-bottom: 5px">
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">分包合同编号</div>
								</td>
								<td colspan="2">
									<el-select
										v-model="formData.subContractNo"
										placeholder=""
										@change="
											(val) => {
												setSubInfo(val, index)
											}
										"
									>
										<el-option
											v-for="item in subOptions"
											:key="item.value"
											:label="item.contractNo"
											:value="item.contractNo"
										></el-option>
									</el-select>
								</td>
								<td class="table-cell">
									<div class="static-content-item">分包合同名称</div>
								</td>
								<td colspan="4">
									<el-input
										size="large"
										type="text"
										clearable
										v-model="formData.subContractName"
										@change="dataChange"
									></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">分包金额</div>
								</td>
								<td colspan="2">
									<el-input
										size="large"
										type="text"
										clearable
										v-model="formData.subContractAmount"
										@change="dataChange"
									>
										<template #append> 元 </template>
									</el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">收款单位</div>
								</td>
								<td colspan="4">
									<el-input
										size="large"
										type="text"
										clearable
										v-model="formData.collectingUnit"
										@change="dataChange"
									></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup name="hetong">
	import tool from '@/utils/tool'
	import argmentArchive from '@/api/biz/argmentArchive'
	import { ElMessage } from 'element-plus'
	import subcontractApi from '@/api/crm/subcontractApi'

	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({})

	const emit = defineEmits({ dataBack: null })

	function dataChange() {
		emit('dataBack', formData.value)
	}

	const htOptions = ref([])
	async function fetchHeTong(keyWord) {
		const ret = await argmentArchive.pageHtFiling({
			searchKey: keyWord,
			size: 10,
			current: 0
		})
		htOptions.value = ret.records
	}
	const subOptions = ref()
	async function setSubInfo(item) {
		let pre = subOptions.value.find((v) => v.contractNo == item)
		let res = await subcontractApi.detail({ id: pre.id })
		formData.value.subContractAmount = res.data.contractAmount
		formData.value.subContractName = res.data.projectName
		emit('dataBack', formData.value)
	}
	// ------------------------------------------------------业务固定模板结束-------------------------------------------------------
	// ------------------------------------------------------流程固定模板开始-------------------------------------------------------
	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
		},
		recordData: {
			type: Object,
			default: () => {}
		},
		buttonInfo: {
			type: Array,
			default: () => []
		},
		option: {
			type: Array,
			default: () => []
		},
		disabled: {
			type: Boolean,
			default: () => false
		}
	})

	// 判断是否禁用
	const isDisabled = ref(props.disabled)
	function setAttach(val, refName) {
		formData.value[`${refName}`] = val
	}
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = newVal
				})
			}
		},
		{ deep: true, immediate: true }
	)
	watch(
		() => props.option,
		(newVal, oldVal) => {
			if (newVal) {
				console.log(newVal)
				subOptions.value = newVal
			}
		},
		{ deep: true, immediate: true }
	)
	//判断isDisabled
	watch(
		() => props.actionType,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {})
				newVal.actionType == 'edit' ? (isDisabled.value = false) : (isDisabled.value = true)
			}
		},
		{ deep: true, immediate: true }
	)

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
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			let params = { ...formData.value }
			resolve(params)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}
	onBeforeMount(async () => {
		if (!formData.value.contractNo) {
			fetchHeTong()
		}
		nextTick(() => {
			if (!formData.value.paymentsList || formData.value.paymentsList.length == 0) {
				formData.value.paymentsList = [
					{
						bankName: '',
						bankNumber: '',
						receivingUnits: '',
						mailingAddress: '',
						type: '',
						contractAmount: '',
						invoiceAmount: '',
						paidAmount: '',
						unPaidAmount: '',
						timeAmount: ''
					}
				]
			}
		})
	})

	defineExpose({
		initData,
		isDisabled,
		getData,
		resetForm
	})
	// ------------------------------------------------------流程固定模板结束-------------------------------------------------------
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.delIcon {
		margin: 3.5% 0 0 0.5%;
		position: absolute;
		cursor: pointer;
	}
	.country-group {
		display: grid !important;
	}
	:deep(.el-form-item__error) {
		margin-left: 8px;
	}
	.top-area {
		margin-right: 100px;
		margin-top: 20px;
	}

	.table-container {
		margin: 5px 0 !important;
	}
</style>
