<template>
	<JkFormArea type="flow" title="商务接待备案" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息 Basic Information</h4>
		<JkForm>
			<tr>
				<JkFormItem label="填报部门" required>
					<el-input v-model="formData.deptName" disabled></el-input>
				</JkFormItem>

				<JkFormItem label="招待日期" required>
					<el-date-picker
						type="date"
						v-model="formData.hDate"
						placeholder="选择日期"
						style="width: 100%"
						format="YYYY-MM-DD"
						value-format="YYYY-MM-DD HH:mm:ss"
					></el-date-picker>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="分管领导" required>
					<el-select clearable v-model="formData.vpId" placeholder="请选择">
						<el-option v-for="item in vpUsers" :key="item.value" :value="item.value" :label="item.label"></el-option>
					</el-select>
				</JkFormItem>
				<!-- <JkFormItem label="招待方式" required>
					<el-select clearable v-model="formData.type" placeholder="请选择" disabled>
						<el-option value="餐饮" label="餐饮"></el-option>
						<el-option value="住宿" label="住宿"></el-option>
						<el-option value="烟酒" label="烟酒"></el-option>
						<el-option value="其他" label="其他"></el-option>
					</el-select>
				</JkFormItem> -->
				<JkFormItem label="事由" required>
					<!-- <el-input type="textarea" v-model="formData.descMemo" :autosize="{ minRows: 2 }"></el-input> -->
					<el-select clearable v-model="formData.descMemo" placeholder="请选择">
						<el-option value="项目前期" label="项目前期"></el-option>
						<el-option value="项目中期" label="项目中期"></el-option>
						<el-option value="项目后期" label="项目后期"></el-option>
					</el-select>
				</JkFormItem>
			</tr>

			<!-- <tr>
				<JkFormItem label="陪同人员" required>
					<JkUserSelect v-model="formData.userList" :limit="100"></JkUserSelect>
				</JkFormItem>
			</tr> -->

			<tr>
				<JkFormItem label="总人数" required>
					<el-input type="number" v-model="formData.joinNum" clearable></el-input
				></JkFormItem>
			</tr>
		</JkForm>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import hregApi from '@/api/finance/hregApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { indexFete } from './index'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import moment from 'moment'
	import _ from 'lodash'
	import { processCopy } from '@/utils/index'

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
	// 分管领导
	const vpUsers = tool.dictList('VP-USERS')

	const formData = ref({})
	const formDataFmt = ref({})

	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)

	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			// formData.value.userList = formData.value.userList ? JSON.parse(formData.value.userList) : []

			console.log('watch', {
				props: props.value,
				fd: formData.value
			})
		},
		{ immediate: true }
	)

	/*-------------流程代码开始-------------*/
	let rules = [
		{ label: '招待日期', prop: 'hDate' },
		// { label: '招待方式', prop: 'type' },
		{ label: '分管领导', prop: 'vpId' },
		{ label: '招待事由', prop: 'descMemo' },
		// { label: '陪同人员', prop: 'userList' },
		{ label: '总人数', prop: 'joinNum' }
	]

	//
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			tool.checkRequired(rules, formData.value)

			// if (!isDisabled.value) {
			// 	formData.value.joinJosn = _.map(formData.value.userList, 'name')?.join(',')
			// }

			formData.value.hDateStr = moment(formData.value.hDate).format('YYYY-MM-DD')
			formDataFmt.value = {
				...formData.value
			}

			// if (formDataFmt.value.userList?.length > 0) {
			// 	formDataFmt.value.userIds = formData.value.userList.map((v) => v.id).join(',')
			// 	formDataFmt.value.userList = JSON.stringify(formData.value.userList)
			// }

			resolve(formDataFmt.value)
		})
	}

	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value

			const ret = isDisabled.value ? await hregApi.edit(formData.value) : await hregApi.add(formData.value)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	/*-------------流程代码结束-------------*/

	const userInfo = tool.data.get('USER_INFO')

	onBeforeMount(async () => {
		const element = document.querySelector('#btn-print')
		if (element) element.style.display = 'none'

		formData.value.indexDetailOption = indexFete
		nextTick(() => {
			if (!isDisabled.value) {
				formData.value.deptName = userInfo.firstOrgName
				formData.value.deptId = userInfo.firstOrgId

				// 优先取主管，没有再取一级部门负责人
				formData.value.firstOrgLeaderId = userInfo.directorId || userInfo.firstOrgLeaderId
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
	:deep(.el-table--small tbody .cell) {
		.el-input--large .el-input__wrapper {
			padding: 1px 8px;
		}
	}
</style>
