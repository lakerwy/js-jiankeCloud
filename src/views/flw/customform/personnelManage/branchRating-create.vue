<template>
	<JkFormArea type="flow" title="分公司评级填报" :formData="formData" :disabled="isDisabled">
		<h4>基本信息</h4>
		<JkForm>
			<tr>
				<JkFormItem label="填报季度（近三年未填报）" required>
					<el-select v-model="formData.fillSeason" filterable @change="setQuarterList">
						<el-option v-for="item in yearOption" :value="item" :key="item">{{ item }}</el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="分公司名称" required>
					<el-select v-model="formData.branchName" filterable value-key="id" @change="setDepartmentItems">
						<el-option v-for="item in parList" :key="item.id" :label="item.name" :value="item"></el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="区域">
					<el-select v-model="formData.area" placeholder="全部区域" clearable>
						<el-option
							v-for="(item, index) in subAreaList"
							:key="index"
							:label="item.label"
							:value="item.label"
						></el-option>
					</el-select>
				</JkFormItem>
				<JkFormItem label="区域经理" required>
					<el-select
						clearable
						filterable
						v-model="formData.areaManager"
						style="width: 100%"
						value-key="value"
						@change="
							(val) => {
								formData.areaManager = val.label
								formData.areaManagerId = val.value
							}
						"
					>
						<el-option
							v-for="(item, index) in regionalManagerOptions"
							:key="index"
							:label="item.label"
							:value="item"
						></el-option>
					</el-select>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="经营范围">
					<el-input v-model="formData.branchScope"></el-input>
				</JkFormItem>
			</tr>
			<tr>
				<JkFormItem label="总分">
					<el-input v-model="formData.totalScore" disabled></el-input>
				</JkFormItem>
				<JkFormItem label="级别">
					<el-input v-model="formData.level" disabled></el-input>
				</JkFormItem>
			</tr>
		</JkForm>
		<h4>承包合同应缴承包保底技术服务费评分</h4>
		<JkNewTable class="tableArea mb-4" size="small" v-model="tableData" :columns="ColumnA"></JkNewTable>
		<h4>区域发展部和经营管理部评分</h4>
		<JkNewTable class="tableArea mb-4" size="small" v-model="tableData" :columns="ColumnB"></JkNewTable>
		<h4>承包总年数评分</h4>
		<JkNewTable class="tableArea mb-4" size="small" v-model="tableData" :columns="ColumnC"></JkNewTable>
		<h4>承包期内实际签订合同额评分</h4>
		<JkNewTable class="tableArea mb-4" size="small" v-model="tableData" :columns="ColumnD"></JkNewTable>
		<h4>近三年实缴技术服务费考核评分</h4>
		<JkNewTable class="tableArea mb-4" size="small" v-model="formData.ejson" :columns="ColumnE"></JkNewTable>
		<h4>人员情况评分</h4>
		<div class="table-container" style="margin-bottom: 0">
			<table class="table-layout">
				<tbody>
					<tr>
						<JkFormItem label="国家注册工程师最低标准人数" required>
							<el-input-number min="0" precision="0" :controls="false" v-model="formData.fGjzcgcsNum"></el-input-number>
						</JkFormItem>
					</tr>
					<tr>
						<JkFormItem label="高级工程师最低标准人数" required>
							<el-input-number min="0" precision="0" :controls="false" v-model="formData.fgjgcsNum"></el-input-number>
						</JkFormItem>
						<JkFormItem label="工程师最低标准人数" required>
							<el-input-number min="0" precision="0" :controls="false" v-model="formData.fgcsNum"></el-input-number>
						</JkFormItem>
						<JkFormItem label="助理工程师最低标准人数" required>
							<el-input-number min="0" precision="0" :controls="false" v-model="formData.fzlgcsNum"></el-input-number>
						</JkFormItem>
					</tr>
				</tbody>
			</table>
		</div>
		<JkNewTable
			class="tableArea mb-4 tableE"
			size="small"
			v-model="formData.fjson"
			:columns="ColumnF"
			:span-method="objectSpanMethod"
		></JkNewTable>
		<h4>招投标部评分</h4>
		<JkNewTable class="tableArea mb-4" size="small" v-model="tableData" :columns="ColumnG"></JkNewTable>
		<h4>技术质量中心/总承包（时代智能建造公司）评分</h4>
		<JkNewTable class="tableArea mb-4" size="small" v-model="tableData" :columns="ColumnH"></JkNewTable>
		<h4>加分与扣分</h4>
		<JkNewTable class="tableArea mb-4" size="small" v-model="tableData" :columns="ColumnI"></JkNewTable>
	</JkFormArea>
</template>

<script setup lang="jsx">
	import branchRatingApi from '@/api/personnelManage/branchRatingApi'
	import branchAreaApi from '@/api/personnelManage/branchAreaApi'
	import processApi from '@/api/flw/processApi'
	import tool from '@/utils/tool'
	import { useFlwCreate } from '@/utils/hooks/useFlwCreate'
	import { useBranchColumn, NumberFormat, isNullValid } from '@/views/flw/customform/personnelManage/useBranchColumn'
	import moment from 'moment'
	import { processCopy } from '@/utils/index'

	const subAreaList = tool.dictList('REGION')
	const regionalManagerOptions = tool.dictList('SUBMANAGER')
	const yearOption = ref([])
	async function setYearOption() {
		let res = await branchRatingApi.getQuarterList()
		if (res.code == 200) {
			yearOption.value = res.data
			if (!formData.value.fillSeason) formData.value.fillSeason = yearOption.value[0]
		}
	}
	// const nowYear = moment().subtract(1, 'year').format('YYYY')
	const nowYear = computed(() => {
		return moment(formData.value.fillSeason?.substring(0, 4)).subtract(1, 'year').format('YYYY')
	})
	const tableData = ref([{}])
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
	const auditorObj = reactive({
		isQyjl: false,
		isJygl: false,
		isZtb: false,
		isSj: false,
		isSG: false
	})
	const { snowflake, initData, getData, formRef, resetForm, isDisabled } = useFlwCreate(props, submitApi)
	const isCurrentActivityName = inject('isCurrentActivityName', () => {})
	function setIsDisabled() {
		try {
			auditorObj.isQyjl = isCurrentActivityName('区域经理')
			auditorObj.isJygl = isCurrentActivityName('经营管理部')
			auditorObj.isZtb = isCurrentActivityName('招投标')
			auditorObj.isSG = isCurrentActivityName('施工')
			auditorObj.isSj = isCurrentActivityName('设计')
			auditorObj.isSjSG = isCurrentActivityName('设计+施工')
		} catch (error) {
			console.log(error)
		}
	}
	function setQuarterList() {
		let oldYear = nowYear.value - 2 + '年 - ' + (nowYear.value - 1) + '年'
		formData.value.ejson = [
			{ year: oldYear, weight: 10, sjAmount: 160, yjAmount: 160 },
			{ year: nowYear.value + '年', weight: 15, sjAmount: 80, yjAmount: 80 }
		]
	}
	watch(
		() => props.value,
		(newVal, oldVal) => {
			formData.value = { ...props.value }
			if (!formData.value.ajsfwfRate) formData.value.ajsfwfRate = 10
			if (!formData.value.ejson?.length > 0) {
				setQuarterList()
			}
			if (!formData.value.fjson?.length > 0) formData.value.fjson = []
			setIsDisabled()
		},
		{ immediate: true }
	)
	const { ColumnA, ColumnB, ColumnC, ColumnD, ColumnE, ColumnF, ColumnG, ColumnH, ColumnI } = useBranchColumn({
		formData,
		auditorObj
	})
	watch(
		() => formData.value.ejson,
		(newVal, oldVal) => {
			if (formData.value.ejson?.length) {
				let eweightScore = 0
				formData.value.ejson.forEach((item, index) => {
					if (item.year.includes(nowYear.value) && (item.sjAmount == 0 || item.yjAmount == 0)) {
						formData.value.ejson[index].baseScore = 80
					} else {
						formData.value.ejson[index].baseScore =
							item.sjAmount && item.yjAmount ? NumberFormat((item.sjAmount / item.yjAmount) * 100) : ''
					}
					if (item.baseScore) {
						formData.value.ejson[index].weightScore = NumberFormat((item.baseScore * item.weight) / 100)
						eweightScore += formData.value.ejson[index].weightScore
					}
				})
				formData.value.eweightScore = NumberFormat(eweightScore)
			}
		},
		{ immediate: true, deep: true }
	)
	watchEffect(() => {
		let temp = 0
		if (formData.value.aweightScore) temp += formData.value.aweightScore
		if (formData.value.bweightScore) temp += formData.value.bweightScore
		if (formData.value.cweightScore) temp += formData.value.cweightScore
		if (formData.value.dweightScore) temp += formData.value.dweightScore
		if (formData.value.eweightScore) temp += formData.value.eweightScore
		if (formData.value.fweightScore) temp += formData.value.fweightScore
		if (formData.value.gweightScore) temp += formData.value.gweightScore
		if (formData.value.hweightScore) temp += formData.value.hweightScore
		if (formData.value.iaddScore) temp += formData.value.iaddScore
		if (formData.value.isubtractScore) temp -= formData.value.isubtractScore
		formData.value.totalScore = NumberFormat(temp)
		if (formData.value.totalScore >= 90) {
			formData.value.level = 'A'
		} else if (formData.value.totalScore >= 80) {
			formData.value.level = 'B'
		} else if (formData.value.totalScore >= 60) {
			formData.value.level = 'C'
		} else {
			formData.value.level = 'D'
		}
	})
	/*-------------流程代码开始-------------*/
	const formDataFmt = ref({})
	let rules = [
		{ label: '填报季度', prop: 'fillSeason' },
		{ label: '分公司名称', prop: 'branchName' },
		{ label: '当年应缴承包保底额', prop: 'ayjbdeAmount' },
		{ label: '技术服务费', prop: 'ajsfwfRate' },
		{ label: '已完成的承包年数', prop: 'cywccbYear' },
		{ label: '当期考核日期范围', prop: 'dkhFrom' },
		{ label: '所在区域当期应考核标准', prop: 'dykhbzAmount' },
		{ label: '高级工程师最低标准人数', prop: 'fgjgcsNum' },
		{ label: '工程师最低标准人数', prop: 'fgcsNum' },
		{ label: '国家注册工程师最低标准人数', prop: 'fGjzcgcsNum' },
		{ label: '助理工程师最低标准人数', prop: 'fzlgcsNum' },
		{ label: '评分类型', prop: 'htype' }
	]
	let EtableRules = [
		{ label: '技术服务费实缴额', prop: 'sjAmount' },
		{ label: '所在区域承包保底应缴总额', prop: 'yjAmount' }
	]
	function submitApi() {
		return new Promise(async (resolve, reject) => {
			let tempRules = [...rules]
			if (auditorObj.isQyjl) {
				tempRules = tempRules.concat([
					{ label: '区域发展部评分', prop: 'bfzbScore' },
					{ label: '区域经理评分', prop: 'bjlScore' }
				])
			}
			if (auditorObj.isJygl) {
				tempRules = tempRules.concat([{ label: '经营管理部评分', prop: 'bglbScore' }])
			}
			if (auditorObj.isZtb) {
				tempRules = tempRules.concat([{ label: '招投标部评分-基础分值', prop: 'gbaseScore' }])
			}
			if (auditorObj.isSj) {
				tempRules = tempRules.concat([{ label: '技术质量中心评分', prop: 'hjszlzxScore' }])
			}
			if (auditorObj.isSG) {
				tempRules = tempRules.concat([{ label: '时代智能建造公司评分', prop: 'hznjzgsScore' }])
			}
			tool.checkRequired(tempRules, formData.value)
			for (const item of formData.value.ejson) {
				tool.checkRequired(EtableRules, item)
			}
			formDataFmt.value = {
				...formData.value
			}
			resolve(formDataFmt.value)
		})
	}
	// 调用后台提交数据接口
	async function handelBusiness(value) {
		// eslint-disable-next-line no-async-promise-executor
		return new Promise(async (resolve, reject) => {
			formData.value.processInstanceId = value
			let formTemp = {
				...formData.value,
				ejson: JSON.stringify(formData.value.ejson),
				fjson: JSON.stringify(formData.value.fjson)
			}
			delete formTemp.dtimeRange
			delete formTemp.isShow
			const ret = isDisabled.value ? await branchRatingApi.edit(formTemp) : await branchRatingApi.add(formTemp)
			if (ret.code == 200) {
				resolve()
			} else {
				// await processApi.processEnd([{ id: value }])
				await processCopy(isDisabled.value, value)
			}
		})
	}
	/*-------------流程代码结束-------------*/
	function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
		//定义需要合并的列字段，有哪些列需要合并，就自定义添加字段即可
		const fields = ['fbaseScore', 'fweight', 'fweightScore']
		// 判断只合并定义字段的列数据
		if (fields.includes(column.property)) {
			return tool.calculateRowspan(row, rowIndex, column.property, formData.value.fjson)
		}
	}
	const parList = ref([])
	async function getPartnerList() {
		const ret = await branchRatingApi.getBranchList({
			fillSeason: formData.value.fillSeason
		})
		if (ret.code == 200) {
			parList.value = ret.data
		}
	}
	const subUserObj = ref({
		fgjgcsNum: 0,
		fgcsNum: 0,
		fzlgcsNum: 0,
		fGjzcgcsNum: 0
	})
	async function getSubUserlist() {
		const ret = await branchRatingApi.getBranchEmpList({
			branchId: formData.value.branchId || '',
			branchName: formData.value.branchName || '',
			orgId: formData.value.orgId || ''
		})
		if (ret.code == 200) {
			let temp = ret.data?.filter((v) => v.highTitleLever && !['无', '其他'].includes(v.highTitleLever))
			formData.value.fjson = temp.map((v) => {
				return {
					name: v.name,
					highTitleLever: v.highTitleLever,
					highTitleProfession: v.highTitleProfession,
					highTitleNo: v.highTitleNo
				}
			})
			subUserObj.value.fgjgcsNum = formData.value.fjson.filter(
				(v) => v.highTitleLever == '高级工程师' || v.highTitleLever == '正高级工程师'
			).length
			subUserObj.value.fgcsNum = formData.value.fjson.filter((v) => v.highTitleLever == '工程师').length
			subUserObj.value.fzlgcsNum = formData.value.fjson.filter((v) => v.highTitleLever == '助理工程师').length
			subUserObj.value.fGjzcgcsNum = formData.value.fjson.filter((v) => v.highTitleNo && v.highTitleNo !== '—').length
		}
	}
	watchEffect(() => {
		if (
			!isDisabled.value &&
			isNullValid(formData.value.fgjgcsNum) &&
			isNullValid(formData.value.fgcsNum) &&
			isNullValid(formData.value.fGjzcgcsNum) &&
			isNullValid(formData.value.fzlgcsNum)
		) {
			formData.value.fbaseScore = NumberFormat(
				100 +
					(subUserObj.value.fgjgcsNum - formData.value.fgjgcsNum) * 4 +
					(subUserObj.value.fgcsNum - formData.value.fgcsNum) * 2 +
					(subUserObj.value.fGjzcgcsNum - formData.value.fGjzcgcsNum) * 5 +
					(subUserObj.value.fzlgcsNum - formData.value.fzlgcsNum)
			)
		}
	})
	function setDepartmentItems(item) {
		formData.value.branchName = item.name
		formData.value.branchId = item.id
		formData.value.orgId = item.orgId
		formData.value.areaManager = regionalManagerOptions.find((i) => i.value == item.regionalManager)?.label
		formData.value.areaManagerId = item.regionalManager
		formData.value.area = item.region
		if (formData.value.branchName) {
			getSubUserlist()
			getAareaRate()
			getScopeData()
		}
	}
	// 根据分公司获取区域修正系数
	async function getAareaRate() {
		let ret = await branchAreaApi.getByBranch({
			branchId: formData.value.branchId || '',
			branchName: formData.value.branchName || '',
			orgId: formData.value.orgId || ''
		})
		formData.value.aareaRate = ''
		if (ret.code == 200) {
			formData.value.aareaRate = ret.data?.areaRate
		}
	}
	async function getScopeData() {
		const ret = await branchRatingApi.getBranchScope({
			branchId: formData.value.branchId || '',
			branchName: formData.value.branchName || '',
			orgId: formData.value.orgId || ''
		})
		if (ret.code == 200 && ret.data) {
			formData.value.branchScope = ret.data.branchScope
			formData.value.ajsfwfRate = ret.data.ajsfwfRate
			let ejson = JSON.parse(ret.data.ejson).map((v) => {
				return {
					...v,
					memo: ''
				}
			})
			formData.value.ejson = ejson
		}
	}
	onBeforeMount(() => {
		nextTick(async () => {
			await setYearOption()
			await getPartnerList()
			if (formData.value.branchName && !isDisabled.value) {
				getSubUserlist()
				getAareaRate()
				getScopeData()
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
	.tableE {
		:deep().el-table {
			border-top: 0;
		}
	}
</style>
