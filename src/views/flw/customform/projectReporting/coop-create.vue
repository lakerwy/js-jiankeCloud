<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>战略合作框架协议用印</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">发起人: {{ formData.applyUser || '--' }}</div>
						<div class="top-area">发起日期: {{ formData.applyTime || '--' }}</div>
						<div class="top-area">流水号:{{ formData.sn || '--' }}</div>
					</div>
				</div>
			</div>
			<div class="pra-line"></div>
			<el-form
				ref="formRef"
				label-position="top"
				label-width="80px"
				size="large"
				:model="formData"
				:disabled="isDisabled"
			>
				<h4>本次操作类型 ActionType</h4>
				<jk-form>
					<tr>
						<jk-form-item label="类型" required>
							<el-radio-group v-model="formData.type" @change="changeType" size="small">
								<el-radio label="立项">立项 </el-radio>
								<el-radio label="收入合同">收入合同 </el-radio>
								<el-radio label="未立项">未立项 </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>

					<tr v-if="formData.type == '立项'">
						<jk-form-item label="立项名称" required>
							<el-select
								remote
								clearable
								filterable
								:remote-method="fetchProject"
								v-model="formData.projectName"
								placeholder=""
								value-key="id"
								@change="setProject"
							>
								<el-option v-for="item in projectOptions" :key="item.id" :label="item.name" :value="item"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="项目编号" :required="true" :colWidth="240">
							<div class="text-blue-400 cursor-pointer text-center" @click="toFlow(formData.projectProcessInstanceId)">
								{{ formData.projectSn || '自动带出' }}
							</div>
						</jk-form-item>
					</tr>

					<tr v-if="formData.type == '收入合同'">
						<jk-form-item label="合同名称" required>
							<el-select
								class="item-serial"
								value-key="id"
								placeholder=""
								remote
								clearable
								filterable
								:remote-method="fetchHeTong"
								v-model="formData.projectName"
								@change="setHetong"
							>
								<el-option
									v-for="(item, index) in htOptions"
									:key="index"
									:label="item.bizProjectName"
									:value="item"
								></el-option>
							</el-select>
						</jk-form-item>

						<jk-form-item label="合同编号" :colWidth="240">
							<div class="text-blue-400 cursor-pointer text-center" @click="toFlow(formData.htProcessInstanceId)">
								{{ formData.contractNo || '自动带出' }}
							</div>
						</jk-form-item>
					</tr>

					<tr v-if="formData.type == '未立项'">
						<jk-form-item label="未立项原因" required>
							<el-input v-model="formData.noProjectReason" placeholder="请输入"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>

				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="用印单位" required>
							<el-select
								placeholder=""
								clearable
								filterable
								value-key="id"
								v-model="formData.yyDept"
								@change="
									(val) => {
										formData.yyDeptId = val.id
										formData.yyDept = val.name
									}
								"
							>
								<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item"></el-option>
							</el-select>
						</jk-form-item>

						<jk-form-item label="用印人" required>
							<el-select
								value-key="id"
								filterable
								v-model="formData.yyUser"
								placeholder="请选择经办人"
								clearable
								@change="
									(val) => {
										formData.yyUserId = val.id
										formData.yyUser = val.name
									}
								"
							>
								<el-option v-for="item in yyUserOptions" :key="item.id" :label="item.name" :value="item"></el-option>
							</el-select>
						</jk-form-item>

						<jk-form-item label="用印日期" required>
							<el-date-picker
								type="date"
								v-model="formData.yyDate"
								placeholder="选择日期"
								size="large"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="用印份数" required>
							<el-input type="text" clearable v-model="formData.yyNum"></el-input>
						</jk-form-item>
						<jk-form-item label="印章类别" required>
							<el-select v-model="formData.stampType" placeholder="" multiple>
								<el-option value="公章"></el-option>
								<el-option value="合同章"></el-option>
								<el-option value="法人章"></el-option>
								<el-option value="其他(请备注)"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="印章主体" required>
							<el-select v-model="formData.stampMain" placeholder="">
								<el-option value="建科国际"></el-option>
								<el-option value="归属分公司"></el-option>
								<el-option value="个人"></el-option>
								<el-option value="其他请备注"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="协议名称" required>
							<el-input v-model="formData.protocolName" clearable placeholder="请输入"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="甲方" required>
							<el-input type="text" clearable v-model="formData.counterparty" placeholder="请输入"></el-input>
						</jk-form-item>
						<jk-form-item label="乙方" required>
							<el-input type="text" clearable v-model="formData.secondparty" placeholder="请输入"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="协议类型" required>
							<el-select v-model="formData.protocolType" placeholder="请选择">
								<el-option value="合作协议"></el-option>
								<el-option value="框架协议"></el-option>
								<el-option value="项目合作框架协议"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="合作有效期至">
							<el-date-picker
								type="date"
								v-model="formData.coopInvalidDate"
								placeholder="选择日期"
								size="large"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="合作领域" required>
							<el-input
								type="textarea"
								:autosize="{ minRows: 2 }"
								placeholder="请输入"
								v-model="formData.coopArea"
							></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="用印要求" required>
							<el-input
								type="textarea"
								:autosize="{ minRows: 2 }"
								placeholder="请输入"
								v-model="formData.yyRequire"
							></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="备注">
							<el-input
								type="textarea"
								:autosize="{ minRows: 2 }"
								placeholder="请输入"
								v-model="formData.memo"
							></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="附件" required>
							<XnNewUpload v-model="formData.attach"></XnNewUpload>
						</jk-form-item>
					</tr>
				</jk-form>
			</el-form>
		</div>

		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import { ElMessage } from 'element-plus'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import coopApi from '@/api/prjPayment/coopApi'
	import hetongApi from '@/api/crm/hetongApi'
	import projectApi from '@/api/info/projectApi'
	import { processStatus } from '@/utils/constants'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { indexCoop } from './coop'
	import { processCopy } from '@/utils/index'
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	const yyUserOptions = ref(tool.data.get('allUserList'))
	const formRef = ref()
	const formData = ref({
		sn: '',
		yyDate: moment().format('YYYY-MM-DD')
	})

	const formDataFmt = ref({})

	function changeType(val) {
		formData.value.projectId = ''
		formData.value.projectName = ''
		formData.value.projectSn = ''
		formData.value.projectProcessInstanceId = ''

		formData.value.contractId = ''
		formData.value.contractName = ''
		formData.value.contractNo = ''
		formData.value.htProcessInstanceId = ''

		formData.value.noProjectReason = ''
	}
	// 项目列表
	const projectOptions = ref()
	async function fetchProject(query) {
		const ret = await projectApi.page({
			searchKey: query,
			size: 20,
			current: 1
		})
		if (ret.code == 200) {
			nextTick(() => {
				projectOptions.value = ret.data.records.filter((v) => v.status == processStatus.COMPLETED)
			})
		}
	}
	async function setProject(item) {
		console.log('item', item)
		formData.value.projectId = item.id
		formData.value.projectName = item.name
		formData.value.projectSn = item.sn
		formData.value.projectProcessInstanceId = item.processInstanceId
	}
	// 收入合同列表
	const htOptions = ref([])
	async function fetchHeTong(query) {
		const ret = await hetongApi.page({
			searchKey: query || undefined,
			size: 20,
			current: 1,
			status: 1
		})
		htOptions.value = ret.data?.records || []
	}

	async function setHetong(item) {
		console.log('item', item)
		formData.value.contractId = item.id
		formData.value.contractName = item.bizProjectName
		formData.value.projectName = item.bizProjectName
		formData.value.contractNo = item.contractNo
		formData.value.projectSn = item.bizProjectSn
		formData.value.htProcessInstanceId = item.processInstanceId
	}

	// ------------------------------------------------------业务固定模板结束-------------------------------------------------------
	// ------------------------------------------------------流程固定模板开始-------------------------------------------------------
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
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = { ...newVal }
					formData.value.yyDate = formData.value.yyDate || moment().format('YYYY-MM-DD')

					formData.value.stampType = formData.value.stampType?.length ? formData.value.stampType.split(',') : []
				})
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
			let checkArrary = [
				{ label: '用印单位', prop: 'yyDept' },
				{ label: '用印人', prop: 'yyUser' },
				{ label: '用印日期', prop: 'yyDate' },
				{ label: '用印份数', prop: 'yyNum' },
				{ label: '印章类别', prop: 'stampType' },
				{ label: '印章主体', prop: 'stampMain' },
				{ label: '协议名称', prop: 'protocolName' },
				{ label: '甲方', prop: 'counterparty' },
				{ label: '乙方', prop: 'secondparty' },
				{ label: '协议类型', prop: 'protocolType' },
				{ label: '合作领域', prop: 'coopArea' },
				{ label: '用印要求', prop: 'yyRequire' },
				{ label: '附件', prop: 'attach' }
			]

			if (formData.value.type == '立项') checkArrary.push({ label: '立项名称', prop: 'projectName' })
			if (formData.value.type == '收入合同') checkArrary.push({ label: '合同名称', prop: 'contractName' })
			if (formData.value.type == '未立项') checkArrary.push({ label: '未立项原因', prop: 'noProjectReason' })

			tool.checkRequired(checkArrary, formData.value)
			formDataFmt.value = { ...formData.value }
			formDataFmt.value.stampType = formData.value?.stampType ? formData.value.stampType.join(',') : null

			resolve(formDataFmt.value)
		})
	}

	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value

			const ret = isDisabled.value ? await coopApi.edit(formDataFmt.value) : await coopApi.add(formDataFmt.value)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}

	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})

	onBeforeMount(async () => {
		nextTick(() => {
			formData.value.indexDetailOption = indexCoop
			fetchProject()
			fetchHeTong()
		})
	})

	const processDetailRef = ref()
	async function toFlow(processInstanceId) {
		if (processInstanceId) {
			processDetailRef.value.onOpen({ id: processInstanceId })
		} else {
			ElMessage({
				type: 'warning',
				ElMessage: '流程不存在'
			})
		}
	}

	defineExpose({
		initData,
		getData,
		resetForm,
		handelBusiness,
		isDisabled
	})
	// ------------------------------------------------------流程固定模板结束-------------------------------------------------------
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.user-select {
		display: flex;
		width: 100%;
		justify-content: space-between;
		padding: 5px;
		padding-bottom: 0;
		.left {
			display: flex;
			align-items: center;
			flex: 0.95;
			&.user-tag-container {
				display: flex;
				flex-wrap: wrap;
			}
		}
		.right {
			display: flex;
			justify-content: center;
			align-items: center;
		}
	}
</style>
