<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>重点/专项工作任务绩效评估</h2>
				<div>
					<p style="margin-top: 25px">流水号 {{ formData.sn || '--' }}</p>
				</div>
			</div>
			<div class="pra-line"></div>
			<h4>基本信息 Basic Information</h4>
			<el-form ref="vForm" label-position="top" label-width="80px" disabled size="large">
				<!-- rowspan="1" colspan="1" -->
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">部门名称</div>
								</td>
								<td colspan="4">
									<el-input type="text" clearable v-model="formData.orgName"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">部门负责人</div>
								</td>
								<td colspan="2">
									<el-input type="text" clearable v-model="formData.ower"></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>重点/专项工作任务 Task Information</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<JkFormItem label="专项工作任务">
									<el-input type="text" clearable v-model="formData.taskName"></el-input>
								</JkFormItem>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">过程节点</div>
								</td>
								<td colspan="7">
									<el-input type="textarea" rows="4" clearable v-model="formData.node"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">标志性成果</div>
								</td>
								<td colspan="7">
									<el-input type="textarea" rows="4" clearable v-model="formData.markResult"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">预计开始时间</div>
								</td>
								<td colspan="3">
									<el-input clearable v-model="formData.startDate"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">预计结束时间</div>
								</td>
								<td colspan="3">
									<el-input clearable v-model="formData.endDate"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">完成情况</div>
								</td>
								<td colspan="7">
									<el-input type="textarea" rows="4" clearable v-model="formData.memo"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">成果附件</div>
								</td>
								<td colspan="7">
									<XnNewUpload v-model="formData.attach" :disabled="true"></XnNewUpload>
								</td>
							</tr>
							<tr>
								<td class="table-cell required">
									<div class="static-content-item">完成时间</div>
								</td>
								<td colspan="7">
									<el-form>
										<el-radio-group :disabled="isDisabled" v-model="formData.overTime" size="small" class="ml-3">
											<el-radio label="按时完成"> </el-radio>
											<el-radio label="延期一个月以内"> </el-radio>
											<el-radio label="延期一个月以上"> </el-radio>
											<el-radio label="未完成"> </el-radio>
										</el-radio-group>
									</el-form>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>领导审核 Task Information</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<JkFormItem label="领导评分">
									<el-form>
										<el-rate
											allow-half
											:disabled="isApproval"
											size="large"
											:show-score="!!formData.boosScore"
											style="width: 100%; margin-left: 10px"
											v-model="formData.boosScore"
											:score-template="boosScoreTxt"
										/>
									</el-form>
								</JkFormItem>
							</tr>
							<!-- <tr>
								<td class="table-cell">
									<div class="static-content-item">领导意见</div>
								</td>
								<td colspan="7">
									<el-form>
										<el-input disabled rows="4" type="textarea" clearable v-model="formData.boosMemo"></el-input>
									</el-form>
								</td>
							</tr> -->
						</tbody>
					</table>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup name="levelStartTaskForm">
	import tool from '@/utils/tool'
	import deptRatingApi from '@/api/info/deptRatingApi'
	import deptTaskApi from '@/api/info/deptTaskApi'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import processApi from '@/api/flw/processApi'
	import { indexPerformanceAppraisal } from './index'
	import { processCopy } from '@/utils/index'

	// 用户字典
	const userInfo = ref()
	const businessStatusOptions = ref()
	userInfo.value = tool.data.get('USER_INFO')
	businessStatusOptions.value = tool.dictList('BusinessStatus')
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({})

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
	function setAttach(val, refName) {
		formData[`${refName}`] = val
	}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				formData.value = newVal
			}
		},
		{ deep: true, immediate: true }
	)
	const boosScoreTxt = ref('')
	watch(
		() => formData.value.boosScore,
		(newVal, oldVal) => {
			nextTick(() => {
				if (newVal <= 1.5) {
					return (boosScoreTxt.value = '不合格')
				} else if (newVal <= 2.5) {
					return (boosScoreTxt.value = '差强人意')
				} else if (newVal <= 3.5) {
					return (boosScoreTxt.value = '合格')
				} else if (newVal <= 4.5) {
					return (boosScoreTxt.value = '满意')
				} else if (newVal == 5) {
					return (boosScoreTxt.value = '值得表扬')
				}
			})
		}
	)
	async function getDetail(id) {
		const ret = await deptTaskApi.detail({ id })
		if (ret.code == 200) {
			formData.value = ret.data
			formData.value.startDate = formData.value.startDate && moment(formData.value.startDate).format('YYYY-MM-DD')
			formData.value.endDate = formData.value.endDate && moment(formData.value.endDate).format('YYYY-MM-DD')
			formData.value.finishDate = formData.value.finishDate && moment(formData.value.finishDate).format('YYYY-MM-DD')
			formData.value.taskId = formData.value.id
			formData.value.status = null
		}
	}
	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
	}
	//增加或者修改业务表:新增时为isDisabled：false，修改时isDisabled：true
	const getDeptTask = inject('getDeptTask', null)
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			try {
				let params = { ...formData.value }
				params.processInstanceId = value
				const ret = isDisabled.value ? await deptRatingApi.edit(params) : await deptRatingApi.add(params)
				if (ret.code == 200) {
					resolve(ret)
					getDeptTask()
				} else {
					// await processApi.processEnd([{ id: value }])
					await processCopy(isDisabled.value, value)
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
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			// 这里调用自己的api接口，完了成功后记得resolve()
			// 实际情况下这里会被统一网络请求给过滤，能到这肯定是能行的
			// tool.checkRequired(['overTime'], formData.value)
			formData.value.indexDetailOption = indexPerformanceAppraisal
			if (!formData.value.overTime) {
				Swall('error', '请补全完成时间!')
				return
			}
			resolve(formData.value)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}
	onBeforeMount(() => {
		nextTick(() => {
			if (props.rowData) {
				getDetail(props.rowData.id)
			}
		})
	})

	defineExpose({
		initData,
		getData,
		resetForm,
		isDisabled,
		handelBusiness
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
