<template>
	<div class="resume-add-container">
		<JkFormArea @save="save" title="" :disabled="actionType == 'see'" v-model="actionType">
			<JKDynamicArea v-model="list" title="新增简历" :idFlag="false">
				<template #default="{ scope, index }">
					<jk-form>
						<tr>
							<jk-form-item label="姓名" required>
								<el-input type="text" clearable v-model="scope.name"></el-input>
							</jk-form-item>
							<jk-form-item label="电话" required>
								<el-input type="text" clearable v-model="scope.phone"></el-input>
							</jk-form-item>

							<jk-form-item label="岗位类别">
								<el-select v-model="scope.postType" placeholder="">
									<el-option
										v-for="item in jobCateOptions"
										:key="item.value"
										:label="item.label"
										:value="item.value"
									></el-option>
								</el-select>
							</jk-form-item>
						</tr>
						<jk-form-item label="学校">
							<el-input type="text" clearable v-model="scope.school"></el-input>
						</jk-form-item>
						<jk-form-item label="专业">
							<el-input type="text" clearable v-model="scope.major"></el-input>
						</jk-form-item>
						<jk-form-item label="学历">
							<el-select v-model="scope.education" placeholder="">
								<el-option
									v-for="item in academicOptions"
									:key="item.value"
									:label="item.label"
									:value="item.value"
								></el-option>
							</el-select>
						</jk-form-item>
						<tr>
							<jk-form-item label="应聘信息来源">
								<el-select v-model="scope.infoResource" placeholder="">
									<el-option
										v-for="item in sourceOptions"
										:key="item.value"
										:label="item.label"
										:value="item.value"
									></el-option>
								</el-select>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="备注">
								<el-input type="textarea" :autosize="{ minRows: 2 }" clearable v-model="scope.memo"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="简历">
								<XnNewUpload v-model="scope.resumeAttach"></XnNewUpload>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="其他附件">
								<XnNewUpload v-model="scope.otherAttach"></XnNewUpload>
							</jk-form-item>
						</tr>
					</jk-form>
				</template>
			</JKDynamicArea>
		</JkFormArea>
	</div>
</template>

<script setup name="resumeAdd">
	import { academicOptions, jobCateOptions, optionsJianli, sexOptions, sourceOptions } from '../jianli/constants'
	import resumeApi from '@/api/hr/school/resumeApi'
	import tool from '@/utils/tool'
	import moment from 'moment'
	import _ from 'lodash'

	import { Swall } from '@/utils/common'

	// 年份
	const year = ref(moment().format('YYYY'))
	const chunqiu = ref('春招')
	if (moment().month() > 5) {
		chunqiu.value = '秋招'
	}

	const actionType = ref('add')
	const list = ref([{ year: year.value, type: chunqiu.value }])
	const emit = defineEmits(['query'])
	async function save() {
		list.value?.map((item) => {
			tool.checkRequired(['name', 'phone'], item)
		})

		const ret = await resumeApi.batchAdd(list.value)

		if (ret.code == 200) {
			emit('query')
		} else {
			Swall('error', ret.msg)
		}
	}
	watch(
		() => list.value,
		(newVal, oldVal) => {
			const emptyExist = newVal.some((item) => !item.year)

			if (emptyExist) {
				list.value = _.map(list.value, (item) => {
					return _.assign({}, item, { year: year.value, tyep: chunqiu.value })
				})
			}
		},
		{ deep: true, immediate: true }
	)
</script>

<style scoped></style>
