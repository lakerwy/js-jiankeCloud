<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>一般（非项目）用印</h2>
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
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="用印部门" :required="true">
							<el-select placeholder="" clearable filterable v-model="formData.dept">
								<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.name"></el-option>
							</el-select>
						</jk-form-item>

						<jk-form-item label="用印人" :required="true">
							<el-select
								value-key="id"
								filterable
								v-model="formData.yyUser"
								placeholder="请选择经办人"
								clearable
								@change="setUserItem"
							>
								<el-option v-for="item in yyUserOptions" :key="item.id" :label="item.name" :value="item"></el-option>
							</el-select>
						</jk-form-item>

						<jk-form-item label="用印日期" :required="true">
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
							<el-input type="text" clearable v-model="formData.printNum"></el-input>
						</jk-form-item>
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
						<jk-form-item label="用印事项" :required="true">
							<el-input placeholder="文件名或事项" v-model="formData.approvalItem" clearable></el-input>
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
									<el-radio label="不代发">不代发</el-radio>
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

				<h4>审批流程 Approval Process</h4>
				<jk-form>
					<tr v-for="(item, index) in processData">
						<Jk-form-item :label="item.name" colspan="7">
							<JkUserSelect v-model="item.data"></JkUserSelect>
						</Jk-form-item>
					</tr>
				</jk-form>
			</el-form>
		</div>
	</div>
</template>

<script setup>
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { indexNonprojectPrint } from './index'
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	const yyUserOptions = ref(tool.data.get('allUserList'))
	const formRef = ref()
	const formData = ref({
		sn: '',
		yyDate: moment().format('YYYY-MM-DD'),
		logisticsType: '不代发'
	})
	const processData = reactive([
		{
			name: '责任人',
			type: 'inchargePerson',
			data: [],
			required: true,
			limit: 50
		},
		{
			name: '直接主管',
			type: 'promoter',
			data: [],
			required: true,
			limit: 50
		},
		{
			name: '审批人',
			type: 'approvalPerson',
			data: [],
			required: true,
			limit: 50
		},
		{
			name: '抄送人',
			type: 'carbonCopy',
			data: [],
			required: false,
			limit: 50
		}
	])
	let formDataFmt = ref({})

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
					formData.value.yyDate = formData.value.yyDate || moment().format('YYYY-MM-DD')
					formData.value.logisticsType = formData.value.logisticsType || '不代发'

					formData.value.printType =
						formData.value.printType && formData.value.printType.length > 0 ? formData.value.printType.split(',') : []

					processData.forEach((item) => {
						const type = item.type
						if (formData.value[type + 'Data']) {
							item.data = formData.value[type + 'Data']
						}
					})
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
				'dept',
				'yyUser',
				'yyDate',
				'printNum',
				'printType',
				'printMain',
				'approvalItem',
				'approvalContent',
				'approvalDemand',
			]

			if (!isDisabled.value) {
				checkArrary.push('yyAttaches')
			}
			processData.forEach((item) => {
				const type = item.type
				if (item.data.length >= 0) {
					formData.value[type] = item.data.map((item) => item.id).join(',')
					formData.value[type + 'Data'] = JSON.stringify(item.data)
				}
			})
			tool.checkRequired(checkArrary, formData.value)

			// 审批人至少有一个
			if (!formData.value.inchargePerson && !formData.value.promoter && !formData.value.approvalPerson) {
				Swall('error', '请至少选择一个审批人')
				reutrn
			}

			formDataFmt.value = { ...formData.value }
			formDataFmt.value.indexDetailOption = indexNonprojectPrint
			formDataFmt.value.printType = formData.value?.printType?.length > 0 ? formData.value.printType.join(',') : null
			resolve(formDataFmt.value)
		})
	}

	const isDisabledObj = computed(() => {
		return tool.getButtonPermissionObj(props.buttonInfo)
	})

	function messageFmt(value) {
		switch (value) {
			case '不代发':
				return '提示：无需填写寄件信息'
			case '到付至其他地址':
				return '提示：仅需填写收件信息'
			case '寄付至其他地址':
				return '提示：填写寄件人信息和收件人信息'
			default:
				return ''
		}
	}

	onBeforeMount(async () => {})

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
