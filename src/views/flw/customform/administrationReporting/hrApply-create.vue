<template>
	<JkFormArea type="flow" title="人力资源需求申请" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息</h4>
		<JkForm>
			<tr>
				<JkFormItem label="申请人" required>
					<el-input v-model="formData.applier" placeholder=""></el-input>
				</JkFormItem>
				<JkFormItem label="所属部门" required>
					<el-input v-model="formData.dept" placeholder=""></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="申请职位" required>
					<el-input v-model="formData.duty" placeholder=""></el-input>
				</JkFormItem>
				<JkFormItem label="申请人数">
					<el-input v-model="formData.applierNum" placeholder=""></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="希望到岗时间">
					<el-input v-model="formData.time" placeholder=""></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="申请原因">
					<el-radio-group v-model="formData.reason" size="small">
						<el-radio label="新设岗位"></el-radio>
						<el-radio label="增加人手"></el-radio>
						<el-radio label="内部调动"></el-radio>
						<el-radio label="替补空缺"></el-radio>
						<el-radio label="其他"></el-radio>
					</el-radio-group>
				</JkFormItem>
			</tr>
			<tr v-if="formData.reason == '其他'">
				<JkFormItem label="其他原因">
					<el-input v-model="formData.otherReason" placeholder=""></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="受雇身份">
					<el-radio-group v-model="formData.identity" size="small">
						<el-radio label="正式职工"></el-radio>
						<el-radio label="临时用工"></el-radio>
						<el-radio label="实习生"></el-radio>
						<el-radio label="其他"></el-radio>
					</el-radio-group>
				</JkFormItem>
			</tr>
			<tr v-if="formData.identity == '其他'">
				<JkFormItem label="其他身份">
					<el-input v-model="formData.otherIdentity" placeholder=""></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="岗位主要工作描述">
					<el-input type="textarea" rows="3" v-model="formData.jobDesc"></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>任职资格</h4>
		<JkForm>
			<tr>
				<JkFormItem label="性别">
					<el-input v-model="formData.sex" placeholder=""></el-input>
				</JkFormItem>
				<JkFormItem label="资格证书">
					<el-input v-model="formData.cert" placeholder=""></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="年龄">
					<el-input v-model="formData.age" placeholder=""></el-input>
				</JkFormItem>
				<JkFormItem label="工作经验">
					<el-input v-model="formData.exp" placeholder=""></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="学历"> <el-input v-model="formData.edu" placeholder=""></el-input> </JkFormItem>
				<JkFormItem label="专业">
					<el-input v-model="formData.major"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="工作技能">
					<el-input type="textarea" :autosize="{ minRows: 3, maxRows: 6 }" v-model="formData.skill"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="素质能力">
					<el-input type="textarea" :autosize="{ minRows: 3, maxRows: 6 }" v-model="formData.ability"></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'

	import { hrDetailOption } from './index'
	const isCurrentActivityName = inject('isCurrentActivityName', () => {})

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
	const formData = ref({})
	const { snowflake, initData, getData, formRef, resetForm, isDisabled, isDisabledObj } = useFlwCreate(props, submitApi)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	const rules = [
		{ label: '申请人', prop: 'applier' },
		{ label: '所属部门', prop: 'dept' },
		{ label: '申请职位', prop: 'duty' }
	]
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise((resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			formDataFmt.value = {
				...formData.value
			}
			formDataFmt.value.indexDetailOption = hrDetailOption
			resolve(formDataFmt.value)
		})
	}
	/*-------------流程代码结束-------------*/

	onBeforeMount(() => {
		nextTick(async () => {})
	})
	defineExpose({
		initData,
		getData,
		resetForm,
		isDisabled
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
