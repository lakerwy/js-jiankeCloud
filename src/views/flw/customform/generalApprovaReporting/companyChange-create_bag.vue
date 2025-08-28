<template>
	<JkFormArea type="flow" title="公司设立/变更/注销" :sn="formData.sn" :disabled="isDisabled">
		<h4>本次申请类型 ActionType</h4>
		<JkForm>
			<tr>
				<JkFormItem label="事项类别" required>
					<el-radio-group v-model="formData.applyType" size="small">
						<el-radio label="设立"> </el-radio>
						<el-radio label="变更"> </el-radio>
						<el-radio label="注销"> </el-radio>
					</el-radio-group>
				</JkFormItem>
			</tr>

			<tr>
				<JkFormItem label="经办部门" required>
					<el-select placeholder="" clearable filterable v-model="formData.dept">
						<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.name"></el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="经办人" required>
					<el-select v-model="formData.attention" clearable filterable>
						<el-option
							v-for="item in allUserList"
							:key="item.id"
							:label="`${item.name} - ${item.firstOrgName}`"
							:value="item.id"
						>
						</el-option>
					</el-select>
				</JkFormItem>
			</tr>

			<h4 style="margin-top: 22px">基本信息</h4>
			<tr>
				<JkFormItem label="办理期限" required>
					<el-date-picker
						class="time-picker"
						type="date"
						v-model="formData.deadline"
						placeholder="选择日期"
						format="YYYY-MM-DD"
						style="width: 100%"
						size="default"
						value-format="YYYY-MM-DD"
					></el-date-picker>
				</JkFormItem>
				<JkFormItem label="预计完成时间" required>
					<el-date-picker
						class="time-picker"
						type="date"
						v-model="formData.predictTime"
						placeholder="选择日期"
						format="YYYY-MM-DD"
						style="width: 100%"
						size="default"
						value-format="YYYY-MM-DD"
					></el-date-picker>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="事项详情" required>
					<el-input
						type="textarea"
						:autosize="{ minRows: 3 }"
						v-model="formData.detail"
						placeholder="请填写"
					></el-input>
				</JkFormItem>
			</tr>

			<tr>
				<JkFormItem label="附件">
					<XnNewUpload v-model="formData.attach" placeholder="变更/注销前的营业执照及其他文件"></XnNewUpload>
				</JkFormItem>
			</tr>
		</JkForm>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'

	import { indexCompanyChange } from './index'

	const userInfo = tool.data.get('USER_INFO')
	const allUserList = tool.data.get('allUserList')

	const deptOptions = ref(tool.data.get('alldeptDictionary'))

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
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	const rules = [
		{ label: '事项类别', prop: 'applyType' },
		{ label: '经办部门', prop: 'dept' },
		{ label: '经办人', prop: 'attention' },
		{ label: '办理期限', prop: 'deadline' },
		{ label: '预计完成时间', prop: 'predictTime' },
		{ label: '事项详情', prop: 'detail' }
	]
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise((resolve, reject) => {
			tool.checkRequired(rules, formData.value)

			formData.value.indexDetailOption = indexCompanyChange
			formDataFmt.value = {
				...formData.value
			}
			resolve(formDataFmt.value)
		})
	}
	/*-------------流程代码结束-------------*/

	onBeforeMount(() => {})

	defineExpose({
		initData,
		getData,
		resetForm,
		isDisabled
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(.ant-input-number) {
		width: 100%;
	}
</style>
