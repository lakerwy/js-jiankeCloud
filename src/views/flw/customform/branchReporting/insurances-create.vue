<template>
	<JkFormArea type="flow" title="五险一金" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息 Basic Information</h4>
		<JkForm>
			<tr>
				<JkFormItem required label="部门">
					<el-select v-model="formData.orgName" placeholder="" filterable value-key="id" @change="setDepartmentItems">
						<el-option v-for="item in parList" :key="item.id" :label="item.name" :value="item"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="所属月份" required>
					<el-date-picker v-model="formData.ym" type="month" value-format="YYYY-MM" placeholder="请选择" />
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="大区经理">
					<el-select
						disabled
						placeholder="自动带出"
						clearable
						filterable
						v-model="formData.managerId"
						style="width: 100%"
					>
						<el-option
							v-for="(item, index) in regionalManagerOptions"
							:key="index"
							:label="item.label"
							:value="item.value"
						></el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="所属区域">
					<el-input v-model="formData.region" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="应缴五险人数" required>
					<el-input-number :controls="false" v-model="formData.yjWxNum"></el-input-number>
				</JkFormItem>
				<JkFormItem label="实缴五险人数" required>
					<el-input-number :controls="false" v-model="formData.sjWxNum"></el-input-number>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="应缴五险总额" required>
					<el-input-number :controls="false" v-model="formData.yjWxTotal"></el-input-number>
				</JkFormItem>
				<JkFormItem label="实缴五险总额" required>
					<el-input-number :controls="false" v-model="formData.sjWxTotal"></el-input-number>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="应缴公积金人数" required>
					<el-input-number :controls="false" v-model="formData.yjGjjNum"></el-input-number>
				</JkFormItem>
				<JkFormItem label="实缴公积金人数" required>
					<el-input-number :controls="false" v-model="formData.sjGjjNum"></el-input-number>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="应缴公积金总额" required>
					<el-input-number :controls="false" v-model="formData.yjGjjTotal"></el-input-number>
				</JkFormItem>
				<JkFormItem label="实缴公积金总额" required>
					<el-input-number :controls="false" v-model="formData.sjGjjTotal"></el-input-number>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="备注">
					<el-input v-model="formData.memo" type="textarea" rows="2"></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>
			社保缴纳情况表
			<el-button
				class="float-right"
				style="margin-left: 16px"
				size="default"
				type="text"
				@click="tool.downloadFileById('1892859670838161409')"
				>下载Excel模版</el-button
			>
		</h4>
		<div class="table-container" style="margin-bottom: 0">
			<table class="table-layout">
				<tbody>
					<tr>
						<JkFormItem label="社会保险归属月份" labelWidth="256">
							<el-date-picker disabled v-model="formData.ym" type="month" />
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="导入Excel模版" labelWidth="256">
							<XnNewUpload
								v-model="formData.insAttach"
								:limitNumber="1"
								isCovered
								:onExcelUpload="ExcelUpload"
							></XnNewUpload>
						</JkFormItem>
					</tr>
				</tbody>
			</table>
		</div>
		<JkNewTable
			class="tableArea mb-4"
			size="small"
			v-model="formData.insList"
			:columns="socialColumn"
			isAddColumn
		></JkNewTable>
		<h4>
			住房公积金缴纳情况表
			<el-button
				class="float-right"
				style="margin-left: 16px"
				size="default"
				type="text"
				@click="tool.downloadFileById('1892859682057924610')"
				>下载Excel模版</el-button
			>
		</h4>
		<div class="table-container" style="margin-bottom: 0">
			<table class="table-layout">
				<tbody>
					<tr>
						<JkFormItem label="社会保险归属月份" labelWidth="256">
							<el-date-picker disabled v-model="formData.ym" type="month" />
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="导入Excel模版" labelWidth="256">
							<XnNewUpload
								v-model="formData.gjjAttach"
								:limitNumber="1"
								isCovered
								:onExcelUpload="ExcelUpload2"
							></XnNewUpload>
						</JkFormItem>
					</tr>
				</tbody>
			</table>
		</div>
		<JkNewTable
			class="tableArea mb-4"
			size="small"
			v-model="formData.gjjList"
			:columns="socialColumn"
			isAddColumn
		></JkNewTable>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import { WarningFilled } from '@element-plus/icons-vue'
	import EntryImport from './components/entryImport.vue'
	import { subAreaList } from '@/utils/constants'
	import fundApi from '@/api/hr/personnelManage/fundApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import partnerApi from '@/api/info/partnerApi'
	import { indexPayoffOption } from '@/views/flw/customform/branchReporting/index'
	import { ElMessageBox } from 'element-plus'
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
	const formData = ref({})
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			if (!formData.value.insList?.length) formData.value.insList = []
			if (!formData.value.gjjList?.length) formData.value.gjjList = []
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	const formDataFmt = ref({})
	const rules = [
		{ label: '部门', prop: 'orgName' },
		{ label: '所属月份', prop: 'ym' },
		{ label: '应缴五险人数', prop: 'yjWxNum' },
		{ label: '实缴五险人数', prop: 'sjWxNum' },
		{ label: '应缴五险总额', prop: 'yjWxTotal' },
		{ label: '实缴五险总额', prop: 'sjWxTotal' },
		{ label: '应缴公积金人数', prop: 'yjGjjNum' },
		{ label: '实缴公积金人数', prop: 'sjGjjNum' },
		{ label: '应缴公积金总额', prop: 'yjGjjTotal' },
		{ label: '实缴公积金总额', prop: 'sjGjjTotal' }
	]
	const insRules = [
		{ label: '姓名', prop: 'userName' },
		{ label: '身份证号', prop: 'idCardNumber' },
		{ label: '职位', prop: 'duty' },
		{ label: '用工性质', prop: 'nature' },
		{ label: '应缴金额-单位部分', prop: 'yjUnit' },
		{ label: '应缴金额-个人部分', prop: 'yjPer' },
		{ label: '实缴金额-单位部分', prop: 'sjUnit' },
		{ label: '实缴金额-个人部分', prop: 'sjPer' }
	]
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			if (!isDisabled.value) {
				tool.checkRequired(rules, formData.value)
			}
			for (const item of formData.value.insList) {
				tool.checkRequired(insRules, item)
			}
			for (const item of formData.value.gjjList) {
				tool.checkRequired(insRules, item)
			}
			// if (!isDisabled.value) {
			// 	const ret = await fundApi.check(formData.value)
			// 	if (ret.code == 200) {
			// 		if (ret.data.isErr) {
			// 			let errorList = ret.data.gzList.concat(ret.data.jjList).filter((item) => item.errMsg)
			// 			return errorListAlert(errorList)
			// 		}
			// 	} else {
			// 		return errorAlert(ret.msg)
			// 	}
			// }
			formDataFmt.value = {
				...formData.value
			}
			resolve(formDataFmt.value)
		})
	}
	function errorListAlert(errorList) {
		ElMessageBox({
			confirmButtonText: '确定',
			customStyle: {
				'--el-messagebox-width': '650px'
			},
			title: '数据不一致',
			message: () => {
				return (
					<>
						<div class="flex items-center">
							<el-icon style="font-size: 28px;color: #e6a23c; margin-right: 12px">
								<WarningFilled />
							</el-icon>
							<div>
								请根据表单信息，检查以下员工的工资与五险一金单据（包括审核中的单据）中的数据是否一致，数据不一致将无法发起：
							</div>
						</div>
						<ul class="p-4 pl-10 max-h-[252px] overflow-y-auto">
							{errorList.map((item) => {
								return (
									<li>
										{item.userName} {item.idCardNumber}
										<span class="text-red-500 ml-3">原因：{item.errMsg}</span>
									</li>
								)
							})}
						</ul>
					</>
				)
			}
		})
	}
	function errorAlert(msg) {
		ElMessageBox.alert(`${msg}`, '发起失败', {
			confirmButtonText: '确定',
			type: 'warning',
			dangerouslyUseHTMLString: true,
			customStyle: {
				'--el-messagebox-width': '550px'
			}
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let formTemp = { ...formData.value }
			const ret = isDisabled.value ? await fundApi.edit(formTemp) : await fundApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	/*-------------流程代码结束-------------*/
	const parList = ref([])
	const regionalManagerOptions = tool.dictList('REGIONALLEADER')
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records.filter((v) => v.partnerType == '分公司（注册）' || v.partnerType == '分公司')
		}
	}
	function setDepartmentItems(item) {
		nextTick(() => {
			formData.value.orgName = item.name
			formData.value.region = item.region
			formData.value.orgId = item.id
			formData.value.managerId = item.regionalManager
			formData.value.managerName = regionalManagerOptions.find((i) => i.value == item.regionalManager).label
		})
	}
	onBeforeMount(() => {
		nextTick(async () => {
			formData.value.indexDetailOption = indexPayoffOption
			await getPartnerList()
		})
	})
	const socialColumn = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center'
		},
		{
			label: '姓名',
			prop: 'userName',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.userName} type="text" />
			}
		},
		{
			label: '身份证号',
			prop: 'idCardNumber',
			width: 140,
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.idCardNumber} type="text" />
			}
		},
		{
			label: '职位',
			prop: 'duty',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.duty} type="text" />
			}
		},
		{
			label: '用工性质',
			prop: 'nature',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-select v-model={scope.row.nature} filterable>
						<el-option value="正式" label="正式"></el-option>
						<el-option value="试用" label="试用"></el-option>
						<el-option value="劳务" label="劳务"></el-option>
						<el-option value="返聘" label="返聘"></el-option>
					</el-select>
				)
			}
		},
		{
			label: '应缴金额（元）',
			align: 'center',
			child: [
				{
					label: '单位部分',
					prop: 'yjUnit',
					labelClassName: 'labelRequired',
					render: (h, scope) => {
						return <ElInputNumber controls={false} v-model={scope.row.yjUnit} />
					}
				},
				{
					label: '个人部分',
					prop: 'yjPer',
					labelClassName: 'labelRequired',
					render: (h, scope) => {
						return <ElInputNumber controls={false} v-model={scope.row.yjPer} />
					}
				},
				{
					label: '合计',
					prop: 'yjTotal',
					render: (h, scope) => {
						return <ElInputNumber controls={false} v-model={scope.row.yjTotal} />
					}
				}
			]
		},
		{
			label: '实缴金额（元）',
			align: 'center',
			child: [
				{
					label: '单位部分',
					prop: 'sjUnit',
					labelClassName: 'labelRequired',
					render: (h, scope) => {
						return <ElInputNumber controls={false} v-model={scope.row.sjUnit} />
					}
				},
				{
					label: '个人部分',
					prop: 'sjPer',
					labelClassName: 'labelRequired',
					render: (h, scope) => {
						return <ElInputNumber controls={false} v-model={scope.row.sjPer} />
					}
				},
				{
					label: '合计',
					prop: 'sjTotal',
					render: (h, scope) => {
						return <ElInputNumber controls={false} v-model={scope.row.sjTotal} />
					}
				}
			]
		},
		{
			label: '备注',
			prop: 'memo',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
			}
		}
	])
	// 导入相关
	const subBranchObj = {
		姓名: 'userName',
		职位: 'duty',
		身份证号: 'idCardNumber',
		用工性质: 'nature',
		'五险应缴金额-五险合计-单位': 'yjUnit',
		'五险应缴金额-五险合计-个人': 'yjPer',
		'五险应缴金额-五险合计-总金额': 'yjTotal',
		'五险实缴金额-五险合计-单位': 'sjUnit',
		'五险实缴金额-五险合计-个人': 'sjPer',
		'五险实缴金额-五险合计-总金额': 'sjTotal',
		备注: 'memo',
		'公积金应缴总额-单位': 'yjUnit',
		'公积金应缴总额-个人': 'yjPer',
		'公积金应缴总额-合计': 'yjTotal',
		'公积金实缴总额-单位': 'sjUnit',
		'公积金实缴总额-个人': 'sjPer',
		'公积金实缴总额-合计': 'sjTotal'
	}
	function ExcelUpload(results) {
		let data = tool.parsedExcelData(results, 3, 1)
		let tableData = tool.transferExcelData(subBranchObj, data)
		if (tableData?.length) {
			formData.value.insList = formData.value.insList.concat(tableData).map((item) => {
				return {
					...item,
					ym: formData.value.ym
				}
			})
		}
	}
	function ExcelUpload2(results) {
		let data = tool.parsedExcelData(results, 2, 1)
		let tableData = tool.transferExcelData(subBranchObj, data)
		console.log(tableData, 'tableData')
		if (tableData?.length) {
			formData.value.gjjList = formData.value.gjjList.concat(tableData).map((item) => {
				return {
					...item,
					ym: formData.value.ym
				}
			})
		}
	}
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
	.tableArea {
		:deep().el-table {
			border-top: 0;
		}
	}
	:deep(.el-table--small tbody .cell) {
		.el-input--large .el-input__wrapper {
			padding: 1px 8px;
		}
	}
</style>
