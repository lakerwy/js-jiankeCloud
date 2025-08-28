<template>
	<JkFormArea type="flow" title="工资发放" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息 Basic Information</h4>
		<JkForm>
			<tr>
				<JkFormItem required label="部门">
					<el-select v-model="formData.orgName" placeholder="" filterable value-key="id" @change="setDepartmentItems">
						<el-option v-for="item in parList" :key="item.id" :label="item.name" :value="item"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="发放类型" required>
					<el-select v-model="formData.type" clearable>
						<el-option value="工资"></el-option>
						<el-option value="奖金"></el-option>
						<el-option value="工资+奖金"></el-option>
						<el-option value="经济补偿金"></el-option>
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

			<!-- 工资 -->
			<template v-if="formData.type?.includes('工资')">
				<tr>
					<JkFormItem label="工资应发人数" required>
						<el-input-number :controls="false" v-model="formData.gzYfNum"></el-input-number>
					</JkFormItem>
					<JkFormItem label="工资实发人数" required>
						<el-input-number :controls="false" v-model="formData.gzSfNum"></el-input-number>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="应发工资合计" required>
						<el-input-number :controls="false" v-model="formData.yfGzTotal"></el-input-number>
					</JkFormItem>
					<JkFormItem label="实发工资合计" required>
						<el-input-number :controls="false" v-model="formData.sfGzTotal"></el-input-number>
					</JkFormItem>
				</tr>
				<tr v-if="formData.type == '工资'">
					<JkFormItem label="工资应扣税额合计" required>
						<el-input-number :controls="false" v-model="formData.gzTaxTotal"></el-input-number>
					</JkFormItem>
				</tr>
			</template>

			<!-- 奖金 -->
			<template v-if="formData.type?.includes('奖金')">
				<tr>
					<JkFormItem label="奖金应发人数" required>
						<el-input-number :controls="false" v-model="formData.jjYfNum"></el-input-number>
					</JkFormItem>
					<JkFormItem label="奖金实发人数" required>
						<el-input-number :controls="false" v-model="formData.jjSfNum"></el-input-number>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="应发奖金合计" required>
						<el-input-number :controls="false" v-model="formData.yfJjTotal"></el-input-number>
					</JkFormItem>
					<JkFormItem label="实发奖金合计" required>
						<el-input-number :controls="false" v-model="formData.sfJjTotal"></el-input-number>
					</JkFormItem>
				</tr>
				<tr v-if="formData.type == '奖金'">
					<JkFormItem label="奖金应扣税额合计" required>
						<el-input-number :controls="false" v-model="formData.jjTaxTotal"></el-input-number>
					</JkFormItem>
				</tr>
			</template>
			<template v-if="formData.type?.includes('工资+奖金')">
				<tr>
					<JkFormItem label="工资应扣税额合计" required>
						<el-input-number :controls="false" v-model="formData.gzTaxTotal"></el-input-number>
					</JkFormItem>
					<JkFormItem label="奖金应扣税额合计" required>
						<el-input-number :controls="false" v-model="formData.jjTaxTotal"></el-input-number>
					</JkFormItem>
				</tr>
			</template>

			<!-- 经济补偿金 -->
			<template v-if="formData.type?.includes('经济补偿金')">
				<tr>
					<JkFormItem label="补偿金应发人数" required>
						<el-input-number :controls="false" v-model="formData.bcjYfNum"></el-input-number>
					</JkFormItem>
					<JkFormItem label="补偿金实发人数" required>
						<el-input-number :controls="false" v-model="formData.bcjSfNum"></el-input-number>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="应发补偿金合计" required>
						<el-input-number :controls="false" v-model="formData.yfBcjTotal"></el-input-number>
					</JkFormItem>
					<JkFormItem label="实发补偿金合计" required>
						<el-input-number :controls="false" v-model="formData.sfBcjTotal"></el-input-number>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="补偿金应扣税额合计" required>
						<el-input-number :controls="false" v-model="formData.bcjTaxTotal"></el-input-number>
					</JkFormItem>
				</tr>
			</template>

			<tr>
				<JkFormItem label="备注">
					<el-input v-model="formData.memo" type="textarea" rows="2"></el-input>
				</JkFormItem>
			</tr>
		</JkForm>

		<!-- 工资 -->
		<template v-if="formData.type?.includes('工资')">
			<h4>
				工资发放表
				<el-button
					class="float-right"
					style="margin-left: 16px"
					size="default"
					type="text"
					@click="tool.downloadFileById('1892850467968954369')"
					>下载Excel模版</el-button
				>
			</h4>
			<div class="table-container" style="margin-bottom: 0">
				<table class="table-layout">
					<tbody>
						<tr>
							<JkFormItem label="工资归属月份" labelWidth="256">
								<el-date-picker readonly v-model="formData.ym" type="month" />
							</JkFormItem>
						</tr>
						<tr>
							<JkFormItem label="导入Excel模版" labelWidth="256">
								<XnNewUpload
									v-model="formData.gzAttach"
									:limitNumber="1"
									isCovered
									:onExcelUpload="ExcelGz"
								></XnNewUpload>
							</JkFormItem>
						</tr>
					</tbody>
				</table>
			</div>
			<JkNewTable
				class="tableArea mb-4"
				size="small"
				v-model="formData.gzList"
				:columns="socialColumn"
				isAddColumn
			></JkNewTable>
		</template>

		<!-- 奖金 -->
		<template v-if="formData.type?.includes('奖金')">
			<h4>
				奖金发放表
				<el-button
					class="float-right"
					style="margin-left: 16px"
					size="default"
					type="text"
					@click="tool.downloadFileById('1892850480182767618')"
					>下载Excel模版</el-button
				>
			</h4>
			<div class="table-container" style="margin-bottom: 0">
				<table class="table-layout">
					<tbody>
						<tr>
							<JkFormItem label="奖金所属年度" labelWidth="256">
								<el-date-picker readonly v-model="formData.ym" type="year" />
							</JkFormItem>
						</tr>
						<tr>
							<JkFormItem label="导入Excel模版" labelWidth="256">
								<XnNewUpload
									v-model="formData.jjAttach"
									:limitNumber="1"
									isCovered
									:onExcelUpload="ExcelJj"
								></XnNewUpload>
							</JkFormItem>
						</tr>
					</tbody>
				</table>
			</div>
			<JkNewTable
				class="tableArea mb-4"
				size="small"
				v-model="formData.jjList"
				:columns="housingColumn"
				isAddColumn
			></JkNewTable>
		</template>

		<!-- 补偿金 -->
		<template v-if="formData.type?.includes('补偿金')">
			<h4>
				经济补偿金
				<el-button
					class="float-right"
					style="margin-left: 16px"
					size="default"
					type="text"
					@click="tool.downloadFileById('1912758087848095746')"
					>下载Excel模版</el-button
				>
			</h4>
			<div class="table-container" style="margin-bottom: 0">
				<table class="table-layout">
					<tbody>
						<tr>
							<JkFormItem label="补偿金所属月份" labelWidth="256">
								<el-date-picker readonly v-model="formData.ym" type="month" />
							</JkFormItem>
						</tr>
						<tr>
							<JkFormItem label="相关协议" required>
								<XnNewUpload
									v-model="formData.attach"
									placeholder="需上传员工与公司签订的“经济补偿金相关协议”"
								></XnNewUpload>
							</JkFormItem>
						</tr>
						<tr>
							<JkFormItem label="导入Excel模版" labelWidth="256">
								<XnNewUpload
									v-model="formData.bcjAttach"
									:limitNumber="1"
									isCovered
									:onExcelUpload="ExcelBcj"
								></XnNewUpload>
							</JkFormItem>
						</tr>
					</tbody>
				</table>
			</div>
			<JkNewTable
				class="tableArea mb-4"
				size="small"
				v-model="formData.bcjList"
				:columns="bcjColumn"
				isAddColumn
			></JkNewTable>
		</template>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import { WarningFilled } from '@element-plus/icons-vue'
	import { subAreaList } from '@/utils/constants'
	import gzApi from '@/api/hr/personnelManage/gzApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import partnerApi from '@/api/info/partnerApi'
	import { useTableColumns } from './useTableColumns'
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
	const { socialColumn, housingColumn, bcjColumn } = useTableColumns({})
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			if (!formData.value.gzList?.length) formData.value.gzList = []
			if (!formData.value.jjList?.length) formData.value.jjList = []
			if (!formData.value.bcjList?.length) formData.value.bcjList = []
			if (!formData.value.type) formData.value.type = '工资'
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	const formDataFmt = ref({})
	let rules = [
		{ label: '部门', prop: 'orgName' },
		{ label: '所属月份', prop: 'ym' },
		{ label: '发放类型', prop: 'type' }
	]
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			let checkRules = rules
			if (formData.value.type?.includes('工资')) {
				let gzRules = [
					{ label: '工资应发人数', prop: 'gzYfNum' },
					{ label: '工资实发人数', prop: 'gzSfNum' },
					{ label: '应发工资合计', prop: 'yfGzTotal' },
					{ label: '实发工资合计', prop: 'sfGzTotal' },
					{ label: '工资应扣税额合计', prop: 'gzTaxTotal' }
				]
				checkRules = checkRules.concat(gzRules)
			}

			if (formData.value.type?.includes('奖金')) {
				let jjRules = [
					{ label: '奖金应发人数', prop: 'jjYfNum' },
					{ label: '奖金实发人数', prop: 'jjSfNum' },
					{ label: '应发奖金合计', prop: 'yfJjTotal' },
					{ label: '实发奖金合计', prop: 'sfJjTotal' },
					{ label: '奖金应扣税额合计', prop: 'jjTaxTotal' }
				]
				checkRules = checkRules.concat(jjRules)
			}

			if (formData.value.type?.includes('经济补偿金')) {
				let bcjRules = [
					{ label: '补偿金应发人数', prop: 'bcjYfNum' },
					{ label: '补偿金实发人数', prop: 'bcjSfNum' },
					{ label: '应发补偿金合计', prop: 'yfBcjTotal' },
					{ label: '实发补偿金合计', prop: 'sfBcjTotal' },
					{ label: '补偿金应扣税额合计', prop: 'bcjTaxTotal' },
					{ label: '相关协议', prop: 'attach' }
				]
				checkRules = checkRules.concat(bcjRules)
			}

			tool.checkRequired(checkRules, formData.value)
			if (formData.value.type?.includes('工资')) {
				for (const item of formData.value.gzList) {
					tool.checkRequired(['userName', 'idCardNumber', 'duty', 'nature', 'yf', 'ins', 'gjj', 'yk'], item)
				}
			}
			if (formData.value.type?.includes('奖金')) {
				for (const item of formData.value.jjList) {
					tool.checkRequired(['userName', 'idCardNumber', 'duty', 'nature', 'yf', 'yk', 'sf'], item)
				}
			}

			if (formData.value.type?.includes('经济补偿金')) {
				for (const item of formData.value.bcjList) {
					tool.checkRequired(
						['userName', 'idCardNumber', 'duty', 'nature', 'hireDate', 'bcjs', 'bcjs', 'yf', 'yk', 'sf'],
						item
					)
				}
			}

			if (!isDisabled.value && !formData.value.type?.includes('经济补偿金')) {
				const ret = await gzApi.check(formData.value)
				if (ret.code == 200) {
					if (ret.data.isErr) {
						let errorList = ret.data.gzList.concat(ret.data.jjList).filter((item) => item.errMsg)
						return errorListAlert(errorList)
					}
				} else {
					return errorAlert(ret.msg)
				}
			}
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
			const ret = isDisabled.value ? await gzApi.edit(formTemp) : await gzApi.add(formTemp)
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

	//导入相关
	// 工资
	const subBranchGz = {
		姓名: 'userName',
		身份证号: 'idCardNumber',
		职位: 'duty',
		用工性质: 'nature',
		'应发工资（元）': 'yf',
		'五险（个人部分）': 'ins',
		'公积金（个人部分）': 'gjj',
		'本月应扣税额（元）': 'yk',
		'实发工资（元）': 'sf',
		备注: 'memo'
	}

	// 奖金
	const subBranchJj = {
		姓名: 'userName',
		身份证号: 'idCardNumber',
		职位: 'duty',
		用工性质: 'nature',
		'应发奖金（元）': 'yf',
		'应扣税额（元）': 'yk',
		'实发奖金（元）': 'sf',
		备注: 'memo'
	}

	// 补偿金
	const subBranchBcj = {
		姓名: 'userName',
		身份证号: 'idCardNumber',
		职位: 'duty',
		用工性质: 'nature',
		入司时间: 'hireDate',
		补偿基数: 'bcjs',
		补偿系数: 'bcxs',
		应发金额: 'yf',
		个税: 'yk',
		实际补偿金额: 'sf',
		备注: 'memo'
	}

	// 工资
	function ExcelGz(results) {
		let data = tool.parsedExcelData(results, 1, 1)
		console.log('gzData', data)
		let tableData = tool.transferExcelData(subBranchGz, data)
		console.log('gzTable', tableData)
		if (tableData?.length) {
			formData.value.gzList = formData.value.gzList.concat(tableData).map((item) => {
				return {
					...item,
					ym: formData.value.ym
				}
			})
		}
	}
	function ExcelJj(results) {
		let data = tool.parsedExcelData(results, 1, 1)
		let tableData = tool.transferExcelData(subBranchJj, data)
		if (tableData?.length) {
			formData.value.jjList = formData.value.jjList.concat(tableData).map((item) => {
				return {
					...item,
					ym: formData.value.ym
				}
			})
		}
	}

	// 补偿金
	function ExcelBcj(results) {
		let data = tool.parsedExcelData(results, 1, 1)
		console.log('bcjData', data)
		let tableData = tool.transferExcelData(subBranchBcj, data)
		console.log('bcjTable', tableData)
		if (tableData?.length) {
			formData.value.bcjList = formData.value.bcjList.concat(tableData).map((item) => {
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
