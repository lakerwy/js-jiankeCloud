<template>
	<JkFormArea type="flow" title="印章外借申请" :sn="formData.sn" :disabled="isDisabled">
		<h4>本次申请类型 ActionType</h4>
		<JkForm>
			<tr>
				<JkFormItem label="申请人单位" required>
					<el-radio-group v-model="formData.applyUnit" size="small">
						<el-radio label="集团内部"> </el-radio>
						<el-radio label="分公司"> </el-radio>
					</el-radio-group>
				</JkFormItem>
			</tr>

			<tr>
				<JkFormItem label="申请人部门" required>
					<el-input type="text" clearable v-model="formData.dept" disabled></el-input>
					<!-- <el-select placeholder="" clearable filterable v-model="formData.dept">
						<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.name"></el-option>
					</el-select> -->
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="申请人" required>
					<el-input type="text" clearable v-model="formData.applyUser" disabled></el-input>
				</JkFormItem>
			</tr>

			<tr>
				<JkFormItem label="印章名称" required>
					<el-input type="text" clearable v-model="formData.sealName" placeholder="请填写"></el-input>
				</JkFormItem>
			</tr>

			<h4 style="margin-top: 22px">基本信息</h4>

			<tr>
				<JkFormItem label="公司全称" required>
					<el-input type="text" clearable v-model="formData.companyName" placeholder="请填写"></el-input>
				</JkFormItem>
				<JkFormItem label="跟章人" :required="isXingz">
					<el-form :disabled="!isXingz">
						<el-select
							v-model="formData.followerName"
							@change="setFollower"
							value-key="id"
							clearable
							filterable
							placeholder="行政经理选择"
						>
							<el-option
								v-for="item in allUserList"
								:key="item.id"
								:label="`${item.name} - ${item.firstOrgName}`"
								:value="item"
							>
							</el-option>
						</el-select>
					</el-form>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="借用时间" required>
					<el-date-picker
						class="time-picker"
						type="date"
						v-model="formData.borrowTime"
						placeholder="选择日期"
						format="YYYY-MM-DD"
						style="width: 100%"
						size="default"
						value-format="YYYY-MM-DD"
					></el-date-picker>
				</JkFormItem>
				<JkFormItem label="归还时间" required>
					<el-date-picker
						class="time-picker"
						type="date"
						v-model="formData.returnTime"
						placeholder="选择日期"
						format="YYYY-MM-DD"
						style="width: 100%"
						size="default"
						value-format="YYYY-MM-DD "
					></el-date-picker>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="申请事由" required>
					<el-input
						type="textarea"
						:autosize="{ minRows: 3 }"
						v-model="formData.reason"
						placeholder="请填写"
					></el-input>
				</JkFormItem>
			</tr>

			<tr>
				<JkFormItem label="用印文件" required>
					<XnNewUpload v-model="formData.attach"></XnNewUpload>
				</JkFormItem>
			</tr>

			<tr>
				<td class="table-cell" :class="isFollower ? 'requiredFixed' : ''" style="width: 140px">
					<div class="static-content-item">已盖章文件资料</div>
				</td>

				<td colspan="7" style="position: relative">
					<el-form :disabled="!isFollower">
						<XnNewUpload v-model="formData.attachSealed"></XnNewUpload>
						<div class="text-red-500" style="position: absolute; top: 7.5px; right: 10px">
							跟章人上传印章外借已用印文件资料
						</div>
					</el-form>
				</td>
			</tr>
		</JkForm>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { indexTakeaway } from './index'

	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	const isXingz = isCurrentActivityName('行政经理')
	const isFollower = isCurrentActivityName('跟章人')
	console.log('isXingz', isXingz)
	console.log('isFollower', isFollower)
	const userInfo = tool.data.get('USER_INFO')
	const allUserList = tool.data.get('allUserList')

	const deptOptions = ref(tool.data.get('alldeptDictionary'))

	const formData = ref({})
	const setFollower = (item) => {
		formData.value.followerId = ''
		formData.value.followerName = ''

		formData.value.followerId = item.id
		formData.value.followerName = item.name ? item.name + ' - ' + item.firstOrgName : ''
	}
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
			if (!isDisabled.value) {
				formData.value.dept = userInfo.firstOrgName
				formData.value.applyUser = userInfo.name

				formData.value.followerId = ''
				formData.value.followerName = ''
				formData.value.attachSealed = ''
			}
			console.log('watch', {
				isDisabled: isDisabled.value,
				userInfo: userInfo,
				'formData.value': formData.value
			})
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	const rules = [
		{ label: '申请人单位', prop: 'applyUnit' },
		{ label: '申请人部门', prop: 'dept' },
		{ label: '印章名称', prop: 'sealName' },
		{ label: '公司全称', prop: 'companyName' },
		{ label: '申请事由', prop: 'reason' },
		{ label: '借用时间', prop: 'borrowTime' },
		{ label: '归还时间', prop: 'returnTime' },
		{ label: '用印文件', prop: 'attach' }
	]
	const formDataFmt = ref({})
	function submitApi() {
		return new Promise((resolve, reject) => {
			tool.checkRequired(rules, formData.value)
			if (isXingz) tool.checkRequired([{ label: '跟章人', prop: 'followerId' }], formData.value)
			if (isFollower) tool.checkRequired([{ label: '盖章资料', prop: 'attachSealed' }], formData.value)
			formData.value.indexDetailOption = indexTakeaway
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
