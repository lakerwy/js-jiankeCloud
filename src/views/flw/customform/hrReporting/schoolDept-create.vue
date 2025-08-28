<template>
	<JkFormArea type="flow" title="校招部门审核" :formData="formData" :disabled="isDisabled">
		<h4>审核部门</h4>
		<JkForm>
			<tr>
				<JkFormItem label="部门审批人" required>
					<el-select v-model="formData.audit" @change="setItems" clearable filterable value-key="id">
						<el-option
							v-for="item in allUserList"
							filterable
							value-key="id"
							:key="item.id"
							:label="`${item.name} - ${item.positionName}`"
							:value="item"
						>
						</el-option>
					</el-select>
				</JkFormItem>

				<JkFormItem label="审核时间" required>
					<el-date-picker
						v-model="formData.startTime"
						@change="selectDate"
						type="date"
						format="YYYY-MM-DD"
						value-format="YYYY-MM-DD HH:mm:ss"
				/></JkFormItem>

				<JkFormItem label="截止时间">
					<el-date-picker
						v-model="formData.endTime"
						type="date"
						format="YYYY-MM-DD"
						value-format="YYYY-MM-DD HH:mm:ss"
						disabled
				/></JkFormItem>
			</tr>
		</JkForm>

		<el-form :disabled="isBoth" size="large">
			<JkDynamicTable v-model="formData.resumeJson" :idFlag="false">
				<el-table-column label="姓名" width="100">
					<template #default="scope">
						<el-select
							:disabled="isDisabled"
							clearable
							v-model="scope.row.name"
							@change="changeUser(scope.$index, scope.row)"
							placeholder=""
							filterable
							value-key="id"
							remote
							:remote-method="fetchResumes"
							style="width: 100%"
						>
							<el-option v-for="resume in resumeList" :key="resume.id" :label="resume.name" :value="resume"></el-option>
						</el-select>
					</template>
				</el-table-column>
				<el-table-column label="学历" prop="education"> </el-table-column>
				<el-table-column label="学校" prop="school"> </el-table-column>
				<el-table-column label="岗位类别" prop="postType"> </el-table-column>
				<el-table-column label="简历" width="160">
					<template #default="scope">
						<XnNewUpload v-model="scope.row.resumeAttach" disabled></XnNewUpload>
					</template>
				</el-table-column>
				<el-table-column label="是否邀请面试" width="80" labelClassName="labelRequired">
					<template #default="scope">
						<el-select :disabled="isApproval" v-model="scope.row.isPass" clearable placeholder="请选择" size="small">
							<el-option label="是" value="是" />
							<el-option label="否" value="否" />
						</el-select>
					</template>
				</el-table-column>

				<el-table-column label="面试备注" width="200" labelClassName="labelRequired">
					<template #default="scope">
						<el-input
							type="textarea"
							:autosize="{ minRows: 1 }"
							placeholder="请填写"
							v-model="scope.row.memo"
							:disabled="isApproval"
							size="small"
						></el-input>
					</template>
				</el-table-column>
				<el-table-column label="应聘信息登记表" fixed="right" width="100">
					<template #default="scope">
						<el-form v-if="scope.row.isPass == '是'" :disabled="scope.row.isPass != '是'">
							<el-button @click="doPaste(scope.row)" size="small" :type="scope.row.isPass == '是' ? 'success' : 'info'"
								>复制链接</el-button
							>
						</el-form>
					</template>
				</el-table-column>
			</JkDynamicTable>
		</el-form>
	</JkFormArea>
</template>

<script setup>
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import deptApi from '@/api/hr/school/deptApi'
	import resumeApi from '@/api/hr/school/resumeApi'
	import { indexSchoolDept } from './appraisal'
	import useClipboard from 'vue-clipboard3'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import { processCopy } from '@/utils/index'

	const userInfo = ref(tool.data.get('USER_INFO'))
	const allUserList = ref(tool.data.get('allUserList'))
	const resumeList = ref([])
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

	const { snowflake, initData, getData, formRef, resetForm, isDisabled, isDisabledObj } = useFlwCreate(props, submitApi)
	const formData = ref({})
	const formDataFmt = ref({})

	watch(
		() => props.value,
		(newVal, oldVal) => {
			nextTick(() => {
				formData.value = tool.serializeOrDeserialize(
					{
						...newVal
					},
					false
				)
			})
		},
		{ deep: true, immediate: true }
	)
	const rules = [
		{
			label: '部门审批人',
			prop: 'audit'
		},
		{
			label: '审核时间',
			prop: 'startTime'
		}
	]

	const rulesApproval = [
		{
			label: '是否邀请面试',
			prop: 'isPass'
		},
		{
			label: '面试备注',
			prop: 'memo'
		}
	]
	/*-------------业务代码开始-------------*/
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			tool.checkRequired(rules, formData.value)

			// 审批
			if (isDisabled.value) {
				formData.value.resumeJson?.map((item) => {
					tool.checkRequired(rulesApproval, item)
				})
			}
			formDataFmt.value = {
				...formData.value
			}

			formDataFmt.value.indexDetailOption = indexSchoolDept
			resolve(
				tool.serializeOrDeserialize({
					...formDataFmt.value
				})
			)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			let formTemp = {
				...formDataFmt.value
			}
			const ret = isDisabled.value
				? await deptApi.edit(tool.serializeOrDeserialize(formTemp))
				: await deptApi.add(tool.serializeOrDeserialize(formTemp))
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	async function getDetail(id) {
		const ret = await resumeApi.detail({ id })
		if (ret.code == 200) {
			formData.value = {
				...ret.data,
				...formData.value,

				resumeJson: ret.data.resumeJson == '[{}]' ? [] : JSON.parse(ret.data.resumeJson)
			}
		}
	}

	async function selectDate(val) {
		formData.value.endTime = moment(val).add('3', 'days').format('YYYY-MM-DD HH:mm:ss')
	}

	function setItems(item) {
		nextTick(() => {
			formData.value.deptId = item.firstOrgId
			formData.value.dept = item.firstOrgName
			formData.value.auditId = item.id
			formData.value.audit = item.name
		})
	}

	function changeUser(index, rowData) {
		let rowValue = rowData.name
		let rowTemp = {
			name: rowValue.name,
			education: rowValue.education,
			school: rowValue.school,
			postType: rowValue.postType,
			resumeAttach: rowValue.resumeAttach,
			memo: '',
			isPass: ''
		}
		formData.value.resumeJson[index] = rowTemp
	}

	// 复制链接
	const { toClipboard } = useClipboard()
	async function doPaste(row) {
		const text = tool.getHost() + '/jianli/#/schoolReg?id=' + row.resumeId
		try {
			await toClipboard(text)
			Swall('success', '复制成功')
		} catch (e) {
			Swall('error', '复制失败')
		}
	}

	/*-------------业务代码结束-------------*/

	// 判断是否禁用
	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)

	const isBoth = ref()
	isBoth.value = tool.getIsApprovelAndSave(props.buttonInfo)

	async function fetchResumes(query) {
		const ret = await resumeApi.page({
			name: query || undefined,
			size: 10,
			current: 1
		})

		if (ret.code == 200) {
			resumeList.value = ret.data.records
		}
	}

	onBeforeMount(() => {
		fetchResumes()
		nextTick(() => {
			formData.value.startTime = moment().format('YYYY-MM-DD HH:mm:ss')
			formData.value.endTime = moment().add('3', 'days').format('YYYY-MM-DD HH:mm:ss')
			if (props.rowData && props.rowData.id != 'row') {
				formData.value.resumeJson = props.rowData
			}
		})
	})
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
