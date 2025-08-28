<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>部门年度重点/专项工作登记审批单</h2>
				<div>
					<p style="margin-top: 25px">流水号 {{ formData.sn || '--' }}</p>
				</div>
			</div>
			<div class="pra-line"></div>
			<h4>基本信息 Basic Information</h4>
			<el-form ref="vForm" label-position="top" label-width="80px" size="large" :disabled="isDisabled">
				<!-- rowspan="1" colspan="1" -->
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<JkFormItem label="部门名称" colspan="4">
									<el-select
										value-key="id"
										clearable
										filterable
										v-model="formData.orgName"
										@change="setItems"
										placeholder="请选择部门"
									>
										<el-option
											v-for="item in alldeptDictionary"
											:key="item.id"
											:label="item.name"
											:value="item"
										></el-option>
									</el-select>
								</JkFormItem>
								<JkFormItem label="部门负责人" colspan="2">
									<el-input type="text" clearable v-model="formData.ower"></el-input>
								</JkFormItem>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>重点/专项工作任务 Task Information</h4>
				<div>
					<newTaskForm :disabled="isDisabled" :flwParamList="formData.flwParamList" ref="newTaskRef"></newTaskForm>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup name="levelStartTaskForm">
	import newTaskForm from '../../../departTaskManage/components/newTaskForm.vue'
	import { pcTextArr } from 'element-china-area-data'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'
	import infoApi from '@/api/info/infoApi'
	import deptTaskApi from '@/api/info/deptTaskApi'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import { indexDetailOption } from './index'
	// 用户字典
	const userInfo = ref()
	const businessStatusOptions = ref()
	userInfo.value = tool.data.get('USER_INFO')
	businessStatusOptions.value = tool.dictList('BusinessStatus')
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({
		year: moment().format('YYYY')
	})
	// ------------------------------------------------------业务固定模板结束-------------------------------------------------------
	// ------------------------------------------------------流程固定模板开始-------------------------------------------------------
	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
		},
		disabled: {
			type: Boolean,
			default: () => false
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
	const newTaskRef = ref()
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				formData.value = newVal
			}
		},
		{ deep: true, immediate: true }
	)

	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
	}
	//增加或者修改业务表:新增时为isDisabled：false，修改时isDisabled：true
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			try {
				let params = { ...formData.value }
				params.processInstanceId = value
				const ret = isDisabled.value ? await deptTaskApi.edit(params) : await deptTaskApi.flwAdd(params)
				if (ret.code == 200) {
					resolve(ret)
				}
			} catch (error) {
				reject(error)
			}
		})
	}
	// 数据提交，此方法提供给工作流界面使用
	const getData = () => {
		return new Promise((resolve, reject) => {
			try {
				submitApi().then((value) => {
					resolve(value)
				})
			} catch (error) {
				reject(error)
			}
		})
	}
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}
	function setItems(items) {
		formData.value.orgId = items.id
		formData.value.orgName = items.name
	}
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			let checkArrary = ['orgId', 'ower']
			tool.checkRequired(checkArrary, formData.value)
			const isValid = newTaskRef.value.taskList.every((v) => {
				return Object.values(v).every(
					(value) => value !== '' && value !== undefined && value !== null && !Number.isNaN(value)
				)
			})

			if (isValid && newTaskRef.value.taskList.length > 0) {
				formData.value.flwParamList = newTaskRef.value.taskList
				formData.value.indexDetailOption = indexDetailOption
				resolve(formData.value)
			} else {
				Swall('error', '请补全所有信息')
				reject()
			}
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}
	onBeforeMount(() => {
		nextTick(() => {
			if (!isDisabled.value) {
				formData.value.year = moment().format('YYYY')
			}
		})
	})
	defineExpose({
		initData,
		getData,
		formData,
		resetForm,
		isDisabled,
		handelBusiness,
		newTaskRef
	})
	// ------------------------------------------------------流程固定模板结束-------------------------------------------------------
</script>
<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.top-area {
		margin-right: 100px;
		margin-top: 20px;
	}
</style>
