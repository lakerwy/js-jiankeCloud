<template>
	<div ref="formRef" style="padding: 0 10px 10px 10px">
		<el-form disabled>
			<h4>入职登记信息</h4>

			<JkForm>
				<tr>
					<JkFormItem label="求职意向">
						<el-input clearable v-model="formData.applyPost"></el-input>
					</JkFormItem>
					<JkFormItem label="期望薪资">
						<el-input clearable v-model="formData.memo"></el-input>
					</JkFormItem>
					<JkFormItem label="最快到岗时间">
						<el-input clearable v-model="formData.entryDate"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="姓名">
						<el-input clearable v-model="formData.name"></el-input>
					</JkFormItem>
					<JkFormItem label="手机">
						<el-input clearable v-model="formData.phone"></el-input>
					</JkFormItem>
					<JkFormItem label="身份证号">
						<el-input clearable v-model="formData.idNumber"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="性别">
						<el-input clearable v-model="formData.sex"></el-input>
					</JkFormItem>
					<JkFormItem label="出生年月">
						<el-input clearable v-model="formData.birthDay"></el-input>
					</JkFormItem>
					<JkFormItem label="年龄">
						<el-input clearable v-model="formData.age"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="证书/外语等级">
						<el-input clearable v-model="formData.skillLevel"></el-input>
					</JkFormItem>
					<JkFormItem label="籍贯">
						<el-input clearable v-model="formData.nativePlace"></el-input>
					</JkFormItem>
					<JkFormItem label="政治面貌">
						<el-input clearable v-model="formData.politicalStatus"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="健康状况">
						<el-input clearable v-model="formData.healthStatus"></el-input>
					</JkFormItem>
					<JkFormItem label="婚姻状况">
						<el-input clearable v-model="formData.maritalStatus"></el-input>
					</JkFormItem>
					<JkFormItem label="E-mail">
						<el-input clearable v-model="formData.email"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="户口所在地">
						<el-input clearable v-model="formData.placement"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="现居住地址">
						<el-input clearable v-model="formData.address"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="住房情况">
						<el-input clearable v-model="formData.houseStatus"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="爱好/特长">
						<el-input clearable v-model="formData.hobby"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="职称" colspan="2">
						<el-input clearable v-model="formData.professionalTitle"></el-input>
					</JkFormItem>
					<JkFormItem label="职称专业" colspan="4">
						<el-input clearable v-model="formData.professionalMajor"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="执业资格">
						<el-input clearable v-model="formData.practiceQualification"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="应聘信息来源">
						<el-input clearable v-model="formData.infoResource"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="亲友姓名(如有)">
						<el-input clearable v-model="formData.friendName"></el-input>
					</JkFormItem>
					<JkFormItem label="部门/职位">
						<el-input clearable v-model="formData.friendDuty"></el-input>
					</JkFormItem>
					<JkFormItem label="关系">
						<el-input clearable v-model="formData.friendRelation"></el-input>
					</JkFormItem>
				</tr>
			</JkForm>
			<template v-for="item in jsonArry">
				<div class="mb-3">
					<h4>{{ item.selectionTitle }}</h4>
					<el-table :data="item.data" border size="small" :headerCellStyle="{ backgroundColor: '#f5f5f5' }">
						<el-table-column v-for="i in item.json" :label="i.label" :prop="i.prop"></el-table-column>
					</el-table>
				</div>
			</template>

			<h4>学历证明</h4>
			<JkForm>
				<tr>
					<JkFormItem label="毕业证扫描件"> <XnNewUpload v-model="formData.graduationCert"></XnNewUpload> </JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="学业证扫描件"> <XnNewUpload v-model="formData.academicCert"></XnNewUpload> </JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="学籍查询报告"> <XnNewUpload v-model="formData.studentReport"></XnNewUpload> </JkFormItem>
				</tr>
			</JkForm>
		</el-form>
	</div>
</template>

<script setup>
	const props = defineProps({
		modelValue: {
			type: Object,
			default: () => {}
		},
		disabled: {
			type: Boolean,
			default: () => false
		}
	})
	const emit = defineEmits(['update:modelValue', 'onBack'])
	const formRef = ref(null)
	const formData = computed({
		get() {
			return props.modelValue
		},
		set(value) {
			emit('update:modelValue', value)
		}
	})
	const eduJson = [
		{
			label: '起止时间',
			prop: 'timedOut'
		},
		{
			label: '学校名称',
			prop: 'schoolName'
		},
		{
			label: '专业',
			prop: 'specialized'
		},
		{
			label: '学历',
			prop: 'degree'
		},
		{
			label: '学校类别',
			prop: 'schoolAtegory'
		},
		{
			label: '是否统招',
			prop: 'isMap'
		}
	]
	const workJson = [
		{
			label: '起止时间',
			prop: 'timeRange'
		},
		{
			label: '工作单位',
			prop: 'professionalTitle'
		},
		{
			label: '职务',
			prop: 'duty'
		},
		{
			label: '原月工资',
			prop: 'monthlySalary'
		},
		{
			label: '离职原因',
			prop: 'leaveReason'
		},
		{
			label: '证明人和联系电话',
			prop: 'certifier'
		}
	]
	const relativeJson = [
		{
			label: '姓名',
			prop: 'kinName'
		},
		{
			label: '关系',
			prop: 'kinRelation'
		},
		{
			label: '年龄',
			prop: 'kinAge'
		},
		{
			label: '现工作单位',
			prop: 'kinWork'
		},
		{
			label: '职业',
			prop: 'kinDuty'
		},
		{
			label: '联系电话',
			prop: 'kinPhone'
		}
	]
	const jsonArry = computed(() => {
		return [
			{
				selectionTitle: '教育情况(请由近及远填写) Education Situation',
				data: formData.value.eduJson,
				json: eduJson
			},
			{
				selectionTitle: '工作经历：(请由近及远填写) Work Situation',
				data: formData.value.workJson,
				json: workJson
			},
			{
				selectionTitle: '直系亲属之详细情况 Family Members',
				data: formData.value.relativeJson,
				json: relativeJson
			}
		]
	})

	defineExpose({
		formRef,
		formData
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
