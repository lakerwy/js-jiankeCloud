<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>请款/结算用印</h2>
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
						<jk-form-item label="类型" required colspan="12">
							<el-radio-group v-model="formData.thirdObjType" size="small">
								<el-radio label="请款"> </el-radio>
								<el-radio label="结算"> </el-radio>
								<el-radio label="结算及请款"> </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="申请人" required>
							<el-input type="text" clearable v-model="formData.yyUser" placeholder="请填写实际操作人姓名"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="用印部门" required>
							<el-select placeholder="" clearable filterable v-model="formData.dept">
								<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.name"></el-option>
							</el-select>
						</jk-form-item>

						<jk-form-item label="用印份数" required>
							<el-input type="text" clearable v-model="formData.printNum"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="印章类别" required>
							<el-select v-model="formData.printType" placeholder="" multiple>
								<el-option value="公章"></el-option>
								<el-option value="合同章"></el-option>
								<el-option value="法人章"></el-option>
								<el-option value="其他(请备注)"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="印章主体" required>
							<el-select v-model="formData.printMain" placeholder="">
								<el-option value="建科国际"></el-option>
								<el-option value="归属分公司"></el-option>
								<el-option value="个人"></el-option>
								<el-option value="其他请备注"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="请款/结算项目" required>
							<!-- <el-input
								placeholder="填写项目名称—请款/结算，如东湖绿道交通组织设计——请款"
								v-model="formData.approvalItem"
								clearable
							></el-input> -->
							<el-select
								remote
								filterable
								clearable
								:remote-method="remoteMethod"
								v-model="formData.approvalItem"
								placeholder="请选择或自行输入"
								value-key="id"
								allow-create
								@change="setItems"
							>
								<el-option
									v-for="item in selsetList"
									:key="item.value.id"
									:label="item.label"
									:value="item.value"
								></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="内容摘要" :required="true">
							<el-input
								type="textarea"
								:autosize="{ minRows: 3 }"
								placeholder="请输入"
								v-model="formData.approvalContent"
							></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="用印要求" :required="true">
							<el-input
								type="textarea"
								:autosize="{ minRows: 3 }"
								placeholder="请输入"
								v-model="formData.approvalDemand"
							></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="备注">
							<el-input
								type="textarea"
								:autosize="{ minRows: 3 }"
								placeholder="请输入"
								v-model="formData.memo"
							></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="附件" required>
							<XnNewUpload v-model="formData.yyAttaches"></XnNewUpload>
						</jk-form-item>
					</tr>
				</jk-form>

				<h4>物流信息 Logistics information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="代发快递" colspan="7">
							<div style="position: relative">
								<el-radio-group v-model="formData.logisticsType" size="small">
									<el-radio label="到付至分公司">到付至分公司</el-radio>
									<el-radio label="到付至其他地址">到付至其他地址</el-radio>
									<el-radio label="寄付至其他地址">寄付至其他地址</el-radio>
								</el-radio-group>
								<div class="text-red-500" style="position: absolute; top: 7.5px; right: 10px">
									{{ messageFmt(formData.logisticsType) }}
								</div>
							</div>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="寄件人信息" colspan="7">
							<el-input type="text" clearable v-model="formData.senderInfo"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="收件人信息" colspan="7">
							<el-input type="text" clearable v-model="formData.recipientInfo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</el-form>
		</div>
	</div>
</template>

<script setup>
	import projectApi from '@/api/info/projectApi'
	import { processStatus } from '@/utils/constants'
	import { indexAsk } from './index'
	import moment from 'moment'
	import tool from '@/utils/tool'

	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	const yyUserOptions = tool.data.get('allUserList')?.filter((item) => item.category === 'PARTNER')
	const formRef = ref()
	const formData = ref({
		sn: '',
		logisticsType: '到付至分公司'
	})

	let formDataFmt = ref({})
	const selsetList = ref()
	async function remoteMethod(query) {
		const ret = await projectApi.page({
			searchKey: query,
			size: 50,
			current: 1
		})
		if (ret.code == 200) {
			nextTick(() => {
				selsetList.value = ret.data.records
					.filter((v) => v.status == processStatus.COMPLETED)
					.map((item) => ({
						label: item.name,
						value: item
					}))
			})
		}
	}

	function setItems(item) {
		console.log('item', item)
		nextTick(() => {
			if (item?.id) {
				formData.value.approvalItem = item.name
				formData.value.projectId = item.id
			} else {
				formData.value.approvalItem = item
				formData.value.projectId = ''
			}
		})
	}

	// 审核人
	function setUserItem(item) {
		nextTick(() => {
			formData.value.yyUserId = item.id
			formData.value.yyUser = item.name
		})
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

					formData.value.logisticsType = formData.value.logisticsType || '到付至分公司'

					formData.value.printType =
						formData.value.printType && formData.value.printType.length > 0 ? formData.value.printType.split(',') : []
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
				'thirdObjType',
				'dept',
				'yyUser',
				'printNum',
				'printType',
				'printMain',
				'approvalItem',
				'approvalContent',
				'approvalDemand',
				'yyAttaches'
			]

			tool.checkRequired(checkArrary, formData.value)
			formData.value.indexDetailOption = indexAsk

			formDataFmt.value = { ...formData.value }
			formDataFmt.value.printType = formData.value?.printType?.length > 0 ? formData.value.printType.join(',') : null

			resolve(formDataFmt.value)
		})
	}

	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})

	function messageFmt(value) {
		switch (value) {
			case '到付至分公司':
				return '提示：无需填写寄件信息'
			case '到付至其他地址':
				return '提示：仅需填写收件信息'
			case '寄付至其他地址':
				return '提示：寄付请联系市场部提供快递单'
			default:
				return ''
		}
	}

	onBeforeMount(async () => {
		nextTick(() => {
			remoteMethod()
		})
	})

	defineExpose({
		initData,
		getData,
		resetForm,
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
