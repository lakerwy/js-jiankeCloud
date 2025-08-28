<template>
	<JkFormArea type="flow" title="人员资质使用/结算" :sn="formData.sn" :disabled="isDisabled">
		<h4>基本信息</h4>
		<JkForm>
			<tr>
				<JkFormItem label="日期">
					<el-input v-model="formData.applyTime" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="流水号">
					<el-input v-model="formData.sn" disabled></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="类型" required>
					<el-select v-model="formData.applyType" placeholder="请选择">
						<el-option value="人员资质使用"></el-option>
						<el-option value="人员资质结算"></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="备注">
					<el-input v-model="formData.memo"></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
		<template v-if="formData.applyType == '人员资质结算'">
			<h4>结算资质用途</h4>
			<JkForm>
				<tr>
					<JkFormItem label="结算资质用途" required>
						<el-select v-model="formData.jsJsonNames" multiple clearable filterable @change="setItems">
							<el-option
								v-for="(item, index) in partList"
								:key="index"
								:label="item.useName"
								:value="item.useName"
							></el-option>
						</el-select>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="结算的人员姓名">
						<el-input v-model="formData.jsUser" disabled></el-input>
					</JkFormItem>
				</tr>
			</JkForm>
		</template>
		<template v-else>
			<h4>
				导入信息
				<el-button
					class="float-right"
					style="margin-left: 16px"
					size="default"
					type="text"
					@click="tool.downloadFileById('1949634859822542850')"
					>下载模版</el-button
				>
			</h4>
			<JkForm>
				<tr>
					<JkFormItem label="资质部导入" required>
						<XnNewUpload v-model="formData.zzbAttach" :limitNumber="1" :onExcelUpload="ExcelGz" isCovered></XnNewUpload>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="人资下载">
						<div class="h-[40px] leading-10 text-blue-400">
							<el-text
								v-if="isDisabled"
								class="ml-3 cursor-pointer"
								type="primary"
								@click="tool.exportTabelExcel(ColumnA, formData.certUseList)"
								>下载文档</el-text
							>
							<el-text v-else class="ml-3" type="info">下载文档</el-text>
						</div>
					</JkFormItem>
				</tr>
				<tr>
					<JkFormItem label="人资导入" required>
						<el-form :disabled="!isGoal">
							<XnNewUpload
								v-model="formData.rzAttach"
								:limitNumber="1"
								:onExcelUpload="ExcelRz"
								isCovered
							></XnNewUpload>
						</el-form>
					</JkFormItem>
				</tr>
			</JkForm>
			<h4>本次新增人员资质使用</h4>
			<el-tabs v-model="activeTab">
				<el-tab-pane label="注册类" name="注册类">
					<JkNewTable
						class="tableArea mb-4"
						size="small"
						:model-value="formData.certUseList?.filter((v) => v.type == '注册证书')"
						:columns="ColumnA"
					></JkNewTable>
				</el-tab-pane>
				<el-tab-pane label="职称类" name="职称类">
					<JkNewTable
						class="tableArea mb-4"
						size="small"
						:model-value="formData.certUseList?.filter((v) => v.type == '职称证书')"
						:columns="ColumnB"
					></JkNewTable>
				</el-tab-pane>
				<el-tab-pane label="培训类" name="培训类">
					<JkNewTable
						class="tableArea mb-4"
						size="small"
						:model-value="formData.certUseList?.filter((v) => v.type == '培训证书')"
						:columns="ColumnC"
					></JkNewTable>
				</el-tab-pane>
			</el-tabs>
		</template>
	</JkFormArea>
</template>

<script setup>
	import personnelUseApi from '@/api/hr/personnelUseApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { useQuaColumns, errorListAlert } from './useQuaColumns.jsx'
	import { processCopy } from '@/utils/index'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import { ElMessageBox } from 'element-plus'

	const tableData = ref([])
	const activeTab = ref('注册类')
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
	const del = async (id) => {
		// 确认对话框
		try {
			await ElMessageBox.confirm('确定删除吗?', '提示', {
				confirmButtonText: '确定',
				cancelButtonText: '取消',
				type: 'warning'
			})
			formData.value.certUseList = formData.value?.certUseList.filter((item) => item.id !== id)
			Swall('success', '操作成功')
		} catch (error) {
			console.log(error)
		}
	}
	const { ColumnA, ColumnB, ColumnC } = useQuaColumns({ del, isCreate: true })
	/*--isGoal,isShowAttach验证是否该节点审批人--*/
	const isGoal = ref(false)
	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	function setIsDisabled(val) {
		try {
			isGoal.value = isCurrentActivityName('人资导入')
		} catch (error) {
			console.log(error)
		}
	}
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			setIsDisabled()
		},
		{ deep: true, immediate: true }
	)
	/*-------------流程代码开始-------------*/
	const formDataFmt = ref({})
	let rules = [{ label: '类型', prop: 'applyType' }]
	function submitApi() {
		return new Promise((resolve, reject) => {
			if (formData.value.applyType == '人员资质使用') {
				rules = rules.concat([{ label: '资质部导入', prop: 'zzbAttach' }])
			}
			if (formData.value.applyType == '人员资质结算') {
				rules = rules.concat([{ label: '结算资质用途', prop: 'jsJson' }])
			}
			tool.checkRequired(rules, formData.value)
			formDataFmt.value = {
				...formData.value
			}
			if (formDataFmt.value.jsJson && Array.isArray(formDataFmt.value.jsJson)) {
				formDataFmt.value.jsJson = JSON.stringify(formDataFmt.value.jsJson)
			}
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			let formTemp = { ...formDataFmt.value }
			const ret = isDisabled.value ? await personnelUseApi.edit(formTemp) : await personnelUseApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	/*-------------流程代码结束-------------*/
	// 工资
	const subBranchGz = {
		id: 'id',
		资质用途: 'useName',
		人员姓名: 'name',
		身份证号码: 'idNumber',
		使用资质名称: 'certType',
		级别: 'level',
		专业: 'major',
		专业名称: 'major',
		'类别/工种': 'level',
		证书编号: 'certNo',
		'授予（批准）时间': 'certSealNo',
		有效期: 'validity',
		注册单位: 'unit',
		发证单位: 'unit',
		所在单位名称: 'empDeptName',
		证书所在单位: 'certUnit',
		发证日期: 'issueDate',
		在职状态: 'userStatus',
		审批状态: 'applyStatus',
		工资发放状态: 'gzStatus',
		社保缴纳状态: 'insStatus',
		公积金缴纳状态: 'gjjStatus',
		工资发放单位: 'gzFfUnit',
		社保发放单位: 'insFfUnit',
		公积金发放单位: 'gjjFfUnit',
		预警状态: 'warnStatus'
	}
	async function ExcelGz(results) {
		let data = tool.parsedExcelData(results, 1, 1)
		console.log('gzData', data)
		let tableData = tool.transferExcelData(subBranchGz, data)
		console.log('gzTable', tableData)
		let ret = await personnelUseApi.zzbCheck({
			certList: tableData
		})
		if (ret.code === 200) {
			if (ret.data.errCount) {
				let errorList = ret.data.resultList.filter((item) => item.errMsg)
				await errorListAlert(errorList)
			}
			formData.value.certUseList = ret.data.resultList
				.filter((item) => !item.errMsg)
				.map((item) => {
					return {
						...item,
						certNo: item.certNo || item.certSealNo
					}
				})
		}
	}
	async function ExcelRz(results) {
		let data = tool.parsedExcelData(results, 1)
		let tableData = tool.transferExcelData(subBranchGz, data)
		let ret = await personnelUseApi.rzCheck({
			hrCertUseApplyId: formData.value.businessKey,
			certList: tableData
		})
		if (ret.code === 200) {
			let errorList = ret.data.filter((item) => item.errMsg)
			if (errorList?.length) {
				await errorListAlert(errorList)
			}
			formData.value.certUseList = ret.data.filter((item) => !item.errMsg)
		}
	}
	// 获取结算资质用途
	const partList = ref([])
	async function getSettleUse() {
		let res = await personnelUseApi.useList()
		if (res.code == 200) {
			partList.value = res.data
			if (Array.isArray(formData.value.jsJson) && formData.value.jsJson.length) {
				partList.value = partList.value.concat(formData.value.jsJson)
			}
		}
	}
	function setItems(val) {
		if (!val?.length) return
		let temp = val.map((item) => {
			return partList.value.filter((v) => v.useName == item)[0]
		})
		formData.value.jsUser = temp.map((v) => v.jsUser).join('、')
		formData.value.jsJson = JSON.stringify(temp)
	}
	onMounted(() => {
		getSettleUse()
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
