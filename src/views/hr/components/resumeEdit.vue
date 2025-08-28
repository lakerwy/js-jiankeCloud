<template>
	<div class="resume-add-container">
		<JkFormArea @save="save" title="查看简历" :disabled="actionType == 'see'" v-model="actionType">
			<JkForm>
				<tr>
					<JkFormItem label="姓名" required>
						<el-input type="text" clearable v-model="formData.name"></el-input>
					</JkFormItem>
					<JkFormItem label="电话" required>
						<el-input type="text" clearable v-model="formData.phone"></el-input>
					</JkFormItem>
					<JkFormItem label="岗位类别">
						<el-select v-model="formData.postType" placeholder="">
							<el-option
								v-for="item in jobCateOptions"
								:key="item.value"
								:label="item.label"
								:value="item.value"
							></el-option>
						</el-select>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="学校">
						<el-input type="text" clearable v-model="formData.school"></el-input>
					</JkFormItem>
					<JkFormItem label="专业">
						<el-input type="text" clearable v-model="formData.major"></el-input>
					</JkFormItem>
					<JkFormItem label="学历">
						<el-select v-model="formData.education" placeholder="">
							<el-option
								v-for="item in academicOptions"
								:key="item.value"
								:label="item.label"
								:value="item.value"
							></el-option>
						</el-select>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="应聘信息来源">
						<el-select v-model="formData.infoResource" placeholder="">
							<el-option
								v-for="item in sourceOptions"
								:key="item.value"
								:label="item.label"
								:value="item.value"
							></el-option>
						</el-select>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="备注">
						<el-input type="textarea" :autosize="{ minRows: 2 }" clearable v-model="formData.memo"></el-input>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="简历">
						<XnNewUpload v-model="formData.resumeAttach"></XnNewUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="其他附件">
						<XnNewUpload v-model="formData.otherAttach"></XnNewUpload>
					</JkFormItem>
				</tr>
			</JkForm>
		</JkFormArea>
	</div>
</template>

<script setup name="resumeEdit">
	import { academicOptions, jobCateOptions, optionsJianli, sexOptions, sourceOptions } from '../jianli/constants'
	import resumeApi from '@/api/hr/school/resumeApi'
	import tool from '@/utils/tool'
	import _ from 'lodash'
	import { Swall } from '@/utils/common'

	const props = defineProps({
		formData: {
			type: Object,
			default: () => {}
		}
	})
	const actionType = ref('see')
	const formData = ref(props.formData)
	const emit = defineEmits(['query'])
	async function save() {
		tool.checkRequired(['name', 'phone'], formData.value)
		const ret = await resumeApi.edit(formData.value)

		if (ret.code == 200) {
			Swall('success', '操作成功')
			emit('query')
		} else {
			Swall('error', ret.msg)
		}
	}
</script>

<style scoped></style>
