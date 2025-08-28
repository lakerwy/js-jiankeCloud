<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>通用审批</h2>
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
				<h4>
					审批表单 Approval Form
					<span class="text-red-500">用印事项请走相关用印流程，请勿发起本流程！</span>
				</h4>

				<jk-form>
					<tr>
						<jk-form-item label="审批事项" :required="true">
							<el-input placeholder="请输入申请内容" v-model="formData.approvalItem" clearable></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="审批详情" :required="true">
							<el-input
								type="textarea"
								:autosize="{ minRows: 5 }"
								placeholder="请输入审批详情"
								v-model="formData.approvalContent"
							></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="附件">
							<XnNewUpload v-model="formData.bidAttaches"></XnNewUpload>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>审批流程 Approval Process</h4>
				<jk-form>
					<tr v-for="(item, index) in processData">
						<Jk-form-item :label="item.name" colspan="7">
							<JkUserSelect v-model="item.data" :userType="item.userType" :limit="100"></JkUserSelect>
						</Jk-form-item>
					</tr>
				</jk-form>
			</el-form>
		</div>
	</div>
</template>

<script setup>
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({
		sn: ''
	})
	const processData = reactive([
		{
			name: '院长/总监',
			type: 'promoter',
			data: [],
			required: true,
			limit: 50
		},
		{
			name: '分管领导',
			type: 'relevantDepMembers',
			data: [],
			required: true,
			limit: 50,
			userType: '副总'
		},
		{
			name: '公司领导',
			type: 'relevantManagers',
			data: [],
			required: true,
			limit: 50,
			userType: '公司领导'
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
					processData.forEach((item) => {
						const type = item.type
						item.data = formData.value[type + 'Data']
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
			let checkArrary = ['approvalItem', 'approvalContent']
			console.log(processData, 'processData')
			processData.forEach((item) => {
				const type = item.type
				if (item.data?.length >= 0) {
					formData.value[type] = item.data.map((item) => item.id).join(',')
					formData.value[type + 'Data'] = JSON.stringify(item.data)
				}
			})
			tool.checkRequired(checkArrary, formData.value)

			// 审批人至少有一个
			if (!formData.value.promoter && !formData.value.relevantDepMembers && !formData.value.relevantManagers) {
				Swall('error', '请至少选择一个审批人')
				reutrn
			}
			formDataFmt.value = { ...formData.value }

			console.log('submitApi', formData.value)
			resolve(formDataFmt.value)
		})
	}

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
