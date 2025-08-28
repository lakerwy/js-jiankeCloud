<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>工资发放</h2>
				<div>
					<div flex="main:justify">
						<div class="top-area">发起人: {{ formData.applyUser || '--' }}</div>
						<div class="top-area">发起日期: {{ formData.applyTime || '--' }}</div>
						<div class="top-area">流水号:{{ formData.sn || '--' }}</div>
					</div>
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
								<td class="table-cell requiredFixed" style="width: 140px">
									<div class="static-content-item">部门</div>
								</td>
								<td colspan="">
									<el-select
										v-model="formData.dept"
										placeholder=""
										filterable
										value-key="id"
										@change="setDepartmentItems"
									>
										<el-option v-for="item in parList" :key="item.id" :label="item.name" :value="item"></el-option>
									</el-select>
								</td>
								<td class="table-cell requiredFixed" style="width: 140px">
									<div class="static-content-item">所属月份</div>
								</td>
								<td style="width: 200px">
									<el-date-picker
										v-model="formData.yearMonth"
										type="date"
										value-format="YYYY-MM"
										placeholder="请选择"
									/>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">大区经理</div>
								</td>
								<td colspan="7">
									<el-select
										disabled
										placeholder="自动带出"
										clearable
										filterable
										v-model="formData.regionalManager"
										style="width: 100%"
									>
										<el-option
											v-for="(item, index) in regionalManagerOptions"
											:key="index"
											:label="item.label"
											:value="item.value"
										></el-option>
									</el-select>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item pl-2">当月工资发放人数</div>
								</td>
								<td colspan="7">
									<el-input placeholder="" v-model="formData.receivingNum"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">应发工资总额</div>
								</td>
								<td colspan="7">
									<el-input placeholder="" v-model="formData.payableTotalWages"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">个税总额</div>
								</td>
								<td colspan="7">
									<el-input placeholder="" v-model="formData.totalTax"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">实发工资总额</div>
								</td>
								<td colspan="7">
									<el-input placeholder="" v-model="formData.paidTotalWages"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">备注</div>
								</td>
								<td colspan="7">
									<el-input type="textarea" rows="3" placeholder="特殊情况说明" v-model="formData.memo"></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
				<div flex="main:justify">
					<h4>附件信息 Upload information</h4>
					<el-button type="primary" size="default" class="mb-2" @click="tool.downloadFileById('1727851998953443329')"
						>模板下载</el-button
					>
				</div>
				<div class="table-container">
					<table class="table-layout">
						<tr>
							<td class="table-cell requiredFixed" style="width: 140px">
								<div class="static-content-item pl-2">当月社保缴费明细</div>
							</td>
							<td colspan="7">
								<XnNewUpload v-model="formData.socialAttachment"></XnNewUpload>
							</td>
						</tr>
						<tr>
							<td class="table-cell requiredFixed">
								<div class="static-content-item">当月工资明细</div>
							</td>
							<td colspan="7">
								<XnNewUpload v-model="formData.wagesAttachment"></XnNewUpload>
							</td>
						</tr>
					</table>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import processApi from '@/api/flw/processApi'
	import subSalaryApi from '@/api/hr/subSalaryApi'
	const deptDictionary = ref(tool.data.get('deptDictionary'))
	import moment from 'moment'
	import partnerApi from '@/api/info/partnerApi'
	import { indexPayoffOption } from './index'
	import { processCopy } from '@/utils/index'
	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')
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

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				formData.value = { ...newVal }
			}
		},
		{ immediate: true }
	)
	function setDepartmentItems(item) {
		nextTick(() => {
			formData.value.orgName = item.name
			formData.value.orgId = item.orgId
			formData.value.regionalManager = item.regionalManager
			formData.value.regionalManagerName = regionalManagerOptions.find((i) => i.value == item.regionalManager).label
			console.log(formData.value.regionalManagerName)
		})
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
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			try {
				let params = { ...formData.value }
				params.processInstanceId = value
				const ret = isDisabled.value ? await subSalaryApi.edit(params) : await subSalaryApi.add(params)
				if (ret.code == 200) {
					resolve(ret)
				} else {
					// await processApi.processEnd([{ id: value }])
					await processCopy(isDisabled.value, value)
				}
			} catch (error) {
				reject()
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
			let checkArrary = [
				'orgName',
				'yearMonth',
				'receivingNum',
				'payableTotalWages',
				'totalTax',
				'paidTotalWages',
				'socialAttachment',
				'wagesAttachment'
			]
			tool.checkRequired(checkArrary, formData.value)
			formData.value.year = moment(formData.value.yearMonth).year()
			formData.value.month = moment(formData.value.yearMonth).month() + 1
			resolve(formData.value)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}
	const parList = ref([])
	const regionalManagerOptions = tool.dictList('REGIONALLEADER')
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records.filter((v) => v.partnerType == '分公司（注册）' || v.partnerType == '分公司')
		}
	}
	onBeforeMount(() => {
		nextTick(async () => {
			formData.value.indexDetailOption = indexPayoffOption
			await getPartnerList()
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
	.delIcon {
		margin: 1% 0 0 0.5%;
		position: absolute;
		cursor: pointer;
	}
</style>
