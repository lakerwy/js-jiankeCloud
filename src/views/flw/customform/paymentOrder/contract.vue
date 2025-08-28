<template>
	<div style="display: flex; justify-content: center; margin-bottom: 10px">
		<div id="printArea" style="width: 999px">
			<h4>合同信息 Project Information</h4>
			<el-form ref="formRef" :model="formData" :disabled="isDisabled">
				<!-- rowspan="1" colspan="1" -->
				<div class="table-container" style="margin-bottom: 0">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">合同编号</div>
								</td>
								<td colspan="3">
									<el-select
										value-key="id"
										placeholder=""
										remote
										size="large"
										clearable
										filterable
										:remote-method="fetchHeTong"
										v-model="formData.contractNo"
										style="width: 100%"
										@change="setItems"
									>
										<el-option
											v-for="(item, index) in htOptions"
											:key="index"
											:label="item.contractNo"
											:value="item"
										></el-option>
									</el-select>
								</td>

								<td class="table-cell">
									<div class="static-content-item">合同金额</div>
								</td>
								<td colspan="3">
									<a-input-number
										@change="dataChange"
										:formatter="(value) => ` ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										v-model:value="formData.contractAmount"
										:disabled="isDisabled"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
									/>

									<!-- <el-input size="large" v-model="formData.contractAmount" @change="dataChange"
										><template #append> 元 </template></el-input
									> -->
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">合同名称</div>
								</td>
								<td colspan="7">
									<el-input size="large" v-model="formData.contractName" @change="dataChange"> </el-input>
								</td>
							</tr>

							<tr>
								<td class="table-cell" style="height: 45px">
									<div class="static-content-item">合同签订日期</div>
								</td>
								<td colspan="4">
									<el-date-picker
										format="YYYY-MM-DD"
										@change="dataChange"
										value-format="YYYY-MM-DD"
										v-model="formData.sealDate"
										type="date"
										size="small"
										placeholder="请选择日期"
									/>
								</td>
								<td class="table-cell">
									<div class="static-content-item">合同归档日期</div>
								</td>
								<td colspan="2">
									<el-date-picker
										format="YYYY-MM-DD"
										value-format="YYYY-MM-DD"
										@change="dataChange"
										v-model="formData.filingDate"
										type="date"
										size="small"
										placeholder="请选择日期"
									/>
								</td>
							</tr>
							<tr></tr>
							<td class="table-cell" style="height: 45px">
								<div class="static-content-item">开工日期</div>
							</td>
							<td colspan="4">
								<el-date-picker
									format="YYYY-MM-DD"
									value-format="YYYY-MM-DD"
									v-model="formData.startDate"
									@change="dataChange"
									type="date"
									size="small"
									placeholder="请选择日期"
								/>
							</td>
							<td class="table-cell">
								<div class="static-content-item">完工日期</div>
							</td>
							<td colspan="2">
								<el-date-picker
									format="YYYY-MM-DD"
									value-format="YYYY-MM-DD"
									v-model="formData.endDate"
									type="date"
									size="small"
									placeholder="请选择日期"
									@change="dataChange"
								/>
							</td>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">客户名称</div>
								</td>
								<td colspan="7">
									<el-input size="large" v-model="formData.ctmName" @change="dataChange"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">客户编码</div>
								</td>
								<td colspan="3">
									<el-input size="large" v-model="formData.ctmCode" @change="dataChange"></el-input>
								</td>

								<td class="table-cell">
									<div class="static-content-item">项目所在县市</div>
								</td>
								<td colspan="1">
									<el-input size="large" v-model="formData.prjAddress" @change="dataChange"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">竣工结算金额</div>
								</td>
								<td colspan="1">
									<a-input-number
										v-model:value="formData.completeAmount"
										@change="dataChange"
										:formatter="(value) => ` ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
										:parser="(value) => value.replace(/\$\s?|(,*)/g, '')"
										:disabled="isDisabled"
										:bordered="false"
										addon-after="元"
										:controls="false"
										size="large"
									/>
								</td>
							</tr>

							<tr>
								<!-- <td class="table-cell">
									<div class="static-content-item">项目资料归档率</div>
								</td>
								<td>
									<el-input size="large" v-model="formData.filingRate" @change="dataChange"></el-input>
								</td> -->
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">项目名称</div>
								</td>
								<td colspan="3">
									<el-input size="large" v-model="formData.termLimit" @change="dataChange"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">竣工结算资料上传</div>
								</td>
								<td colspan="3" style="max-width: 300px">
									<XnNewUpload  v-model="formData.completeAttach" :disabled="isDisabled"></XnNewUpload >
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">竣工结算资料说明</div>
								</td>
								<td colspan="7">
									<el-input
										size="large"
										v-model="formData.completeMemo"
										type="textarea"
										@change="dataChange"
									></el-input>
								</td>
							</tr>
							<tr>
								<!-- <td class="table-cell">
									<div class="static-content-item">合作期限</div>
								</td>
								<td>
									<el-input size="large" v-model="formData.termLimit" @change="dataChange"></el-input>
								</td> -->
								<td class="table-cell">
									<div class="static-content-item">总包合同对分包<br />的限制条款</div>
								</td>
								<td colspan="7">
									<el-input placeholder="" v-model="formData.clause" type="textarea" @change="dataChange"></el-input>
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
	const htOptions = ref([])
	async function fetchHeTong(query) {
		const ret = await argmentArchive.pageHtFiling({
			searchKey: query || '',
			size: 10,
			current: 1
		})
		htOptions.value = ret.records
	}

	const emit = defineEmits({ onBack: null, dataBack: null })

	function dataChange() {
		emit('dataBack', formData.value)
	}
	function setAttach(val, refName) {
		formData.value[`${refName}`] = val
	}
	const subOptions = ref()
	async function setItems(item) {
		console.log(item)
		formData.value.contractNo = item.contractNo
		formData.value.sealDate = item.sealDate
		formData.value.filingDate = item.filingDate
		formData.value.contractName = item.projectName
		formData.value.contractAmount = item.contractAmount
		const ret = await subcontractApi.page({
			mainContractNo: item.contractNo
		})

		if (ret.code == 200) {
			subOptions.value = ret.data.records
			emit('dataBack', formData.value)
			emit('onBack', subOptions.value)
		}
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
		disabled: {
			type: Boolean,
			default: () => false
		},
		extraName: {
			type: String,
			default: () => ''
		}
	})

	// 判断是否禁用
	const isDisabled = ref(props.disabled)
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
	onBeforeMount(async () => {
		fetchHeTong()
	})

	defineExpose({})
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

	:deep().el-date-editor {
		width: 100%;
	}

	.top-area {
		margin-right: 100px;
		margin-top: 20px;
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
