<template>
	<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
		<JkFormArea
			:title="'项目' + props.type"
			type="work"
			:disabled="actionType == 'see'"
			@save="save"
			v-model="actionType"
		>
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="项目名称" colspan="5">
						<el-input placeholder="" :model-value="formProject.bizPrjName" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="项目类型">
						<el-input placeholder="" :model-value="formProject.bizPrjType" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="责任部门" colspan="5">
						<el-input placeholder="" :model-value="formProject.dutyDeptName" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="责任人">
						<el-input placeholder="" :model-value="formProject.dutyName" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="项目整体进度(%)" required>
						<el-input-number :min="1" :max="100" :controls="false" v-model="formData.reportRate"></el-input-number>
					</jk-form-item>
					<jk-form-item label="预计完工日期" required>
						<el-date-picker
							type="date"
							style="width: 100%"
							v-model="formData.reportPreEndDate"
							placeholder="选择日期"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</jk-form-item>
					<jk-form-item label="项目经理">
						<el-input placeholder="" v-model="formData.reportLeaderName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="填报时间" colspan="5">
						<el-input placeholder="" v-model="formData.reportFillTime" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="填报人">
						<el-input placeholder="" v-model="formData.reportOptName" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="备注">
						<el-input placeholder="" v-model="formData.reportMemo"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>{{ props.type }}内容</h4>
			<jk-form>
				<tr>
					<jk-form-item :label="props.type == '周报' ? '本周工作' : '本月进度情况'">
						<el-input
							type="textarea"
							:autosize="{ minRows: 3 }"
							placeholder="填写工作内容，1000字以内"
							v-model="formData.reportWork"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="未按计划完成的工作、原因阐述及计划">
						<el-input
							type="textarea"
							:autosize="{ minRows: 3 }"
							placeholder="填写工作内容，1000字以内"
							v-model="formData.reportNotPlan"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item :label="props.type == '周报' ? '下周计划' : '下月计划'">
						<el-input
							type="textarea"
							:autosize="{ minRows: 3 }"
							placeholder="填写工作内容，1000字以内"
							v-model="formData.reportPlan"
						></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="图片">
						<XnImageUpload v-model="formData.reportImage"></XnImageUpload>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="文件">
						<XnNewUpload v-model="formData.reportAttach"></XnNewUpload>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
	</el-drawer>
</template>

<script setup name="MonthDialog">
	// -----------------------抽屉部分--------------------------
	import moment from 'moment'
	import tool from '@/utils/tool'
	import weeklyReportApi from '@/api/projectLedger/weeklyReportApi'
	import { Swall } from '@/utils/common'

	const props = defineProps({
		formProject: {
			type: Object,
			default: () => {}
		},
		porProjectId: {
			type: String,
			default: ''
		},
		type: {
			type: String,
			default: '周报'
		}
	})

	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	const rules = [
		{ label: '项目整体进度', prop: 'reportRate' },
		{ label: '预计完工日期', prop: 'reportPreEndDate' }
	]
	const emit = defineEmits(['success'])
	const save = async () => {
		let formDataFmt = {
			...formData.value,
			porProjectId: props.porProjectId,
			reportFillTime: moment().format('YYYY-MM-DD HH:mm:ss'),
			reportType: props.type
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret =
			actionType.value == 'edit' ? await weeklyReportApi.edit(formDataFmt) : await weeklyReportApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			drawer.value = false
			actionType.value = 'see'
			emit('success')
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	function open(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
	}
	defineExpose({
		open
	})
	// -----------------------抽屉部分结束--------------------------
</script>

<style scoped lang="scss"></style>
