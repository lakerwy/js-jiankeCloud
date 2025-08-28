<template>
	<JkFormArea type="flow" title="重点工作事项成果录入" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息 Basic Information</h4>
		<jk-form size="large">
			<tr>
				<jk-form-item label="责任部门">
					<el-input placeholder="" v-model="formData.deptName" disabled></el-input>
				</jk-form-item>
				<jk-form-item label="责任部门">
					<el-input placeholder="" v-model="formData.ownerName" disabled></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="协作人">
					<el-select
						v-model="formData.helpUserName"
						disabled
						clearable
						filterable
						value-key="id"
						@change="
							(val) => {
								formData.helpUserName = val.name
								formData.helpUserId = val.id
							}
						"
					>
						<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
					</el-select>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="事项名称">
					<el-input placeholder="" v-model="formData.taskName" disabled></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="事项描述">
					<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.taskDesc" disabled></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="开始日期">
					<el-input placeholder="" v-model="formData.startDate" disabled></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="计划完成日期">
					<el-input placeholder="" v-model="formData.planEndDate" disabled></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="过程节点/目标描述">
					<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.nodeDesc" disabled></el-input>
				</jk-form-item>
			</tr>
		</jk-form>
		<h4>协作部门 Collaborating departments</h4>
		<JkNewTable size="default" ref="achievementRef" :columns="ColumunC" v-model="formData.helpList"></JkNewTable>
		<h4>成果信息 Achievement information</h4>
		<jk-form>
			<tr>
				<jk-form-item label="实际完成成果描述" required>
					<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.resultDesc"></el-input>
				</jk-form-item>
			</tr>
			<tr>
				<jk-form-item label="成果附件">
					<XnNewUpload v-model="formData.resultAttach"></XnNewUpload>
				</jk-form-item>
			</tr>
		</jk-form>
		<a-alert
			show-icon
			style="margin-bottom: 10px"
			message="提示：成果信息录入提交审批通过后将抄送至董办主任，由董办主任预约汇报时间。"
			type="info"
		/>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import superviseResultApi from '@/api/directorManage/superviseResultApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { Swall } from '@/utils/common'

	const allUserList = ref(tool.data.get('allUserList'))
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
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
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			tool.checkRequired([{ label: '实际完成成果描述', prop: 'resultDesc' }], formData.value)
			if (!isDisabled.value) {
				const ret = await superviseResultApi.check({ bizBosptTaskId: formData.value.id })
				if (ret.code == 200 && ret.data) {
					// 验证通过
					Swall('error', '请注意！您还有未审批完成的申请，\n' + '审批完成后，才能发起新的申请')
					return
				} else if (ret.code == 500) {
					return Swall('error', ret.msg)
				}
			}
			formDataFmt.value = {
				...formData.value
			}
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let formTemp = { ...formData.value }
			const ret = isDisabled.value ? await superviseResultApi.edit(formTemp) : await superviseResultApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				await processApi.processEnd([{ id: value }])
			}
		})
	}
	/*-------------流程代码结束-------------*/
	const ColumunC = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '协作部门',
			prop: 'helpDeptName',
			render: (h, scope) => {
				return (
					<el-select
						disabled
						value-key="id"
						clearable
						filterable
						v-model={scope.row.helpDeptName}
						placeholder="请选择部门"
						onChange={(val) => {
							scope.row.helpDeptName = val.name
							scope.row.helpDeptId = val.id
						}}>
						{alldeptDictionary.value.map((item, index) => {
							return <el-option key={index} label={item.name} value={item}></el-option>
						})}
					</el-select>
				)
			}
		},
		{
			label: '协作部门责任人',
			prop: 'helpOwnerName',
			render: (h, scope) => {
				return (
					<el-select
						disabled
						value-key="id"
						clearable
						filterable
						v-model={scope.row.helpOwnerName}
						placeholder="请选择责任人"
						onChange={(val) => {
							scope.row.helpOwnerName = val.name
							scope.row.helpOwnerId = val.id
						}}>
						{allUserList.value.map((item, index) => {
							return <el-option key={index} label={item.name} value={item}></el-option>
						})}
					</el-select>
				)
			}
		},
		{
			label: '协作内容',
			prop: 'helpContent',
			render: (h, scope) => {
				return <el-input disabled type="textarea" v-model={scope.row.helpContent} rows="2"></el-input>
			}
		}
	])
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
