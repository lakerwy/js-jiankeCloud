<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<DrawerExcelUpload :mapInfo="mapInfo" :importApi="branchAreaApi.doImport" @toSucess="query"
					>导入Excel</DrawerExcelUpload
				>
			</el-form-item>
		</el-form>
		<div class="mb-4">
			<div class="chart-box" id="chart-Trend"></div>
		</div>
		<JkNewTable ref="tableRef" v-model="tableList" :columns="Columuns" @sort-change="sortChange"></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea
				width="500"
				title="区域经济修正系数"
				type="work"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息</h4>
				<jk-form>
					<tr>
						<jk-form-item label="分公司名称" required>
							<el-select
								v-model="formData.branchName"
								placeholder="请选择"
								clearable
								filterable
								value-key="id"
								@change="
									(val) => {
										formData.branchName = val.name
										formData.branchId = val.id
									}
								"
							>
								<el-option v-for="item in parList" :key="item.id" :label="item.name" :value="item"></el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="分公司所在城市" required>
							<el-input placeholder="" v-model="formData.branchCity"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="分公司上一年度所在市GDP（万亿元）" required>
							<el-input-number :controls="false" v-model="formData.branchCityGdp"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="武汉市上一季度市GDP（万亿元）" required>
							<el-input-number :controls="false" v-model="formData.wuhanCityGdp"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="直接系数">
							<el-input placeholder="" v-model="formData.directRate" disabled></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="调整系数">
							<el-input placeholder="" v-model="formData.adjustRate" disabled></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="区域经济修正系数">
							<el-input placeholder="" v-model="formData.areaRate" disabled></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import DrawerExcelUpload from '../components/DrawerExcelUpload.vue'
	import branchAreaApi from '@/api/personnelManage/branchAreaApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { useChart } from '@/utils/hooks/useChart'
	import echartsOptions from './regionalOption'
	import { NumberFormat } from '@/views/flw/customform/personnelManage/useBranchColumn'

	const { initEcharts } = useChart()
	// -----------------------检索部分--------------------------
	const form = reactive({
		searchKey: '',
		sortField: 'areaRate',
		sortOrder: 'ASCEND'
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '分公司名称',
			prop: 'branchName',
			width: 100
		},
		{
			label: '分公司所在城市',
			prop: 'branchCity'
		},
		{
			label: '分公司上一年度所在市GDP（万亿元）',
			prop: 'branchCityGdp'
		},
		{
			label: '武汉市上一年度市GDP（万亿元）',
			prop: 'wuhanCityGdp'
		},
		{
			label: '直接系数',
			prop: 'directRate'
		},
		{
			label: '调整系数',
			prop: 'adjustRate'
		},
		{
			label: '区域经济修正系数',
			prop: 'areaRate',
			sortable: 'custom'
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'edit')}>
							编辑
						</ElButton>
						<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
							删除
						</ElButton>
					</div>
				)
			}
		}
	])
	async function query() {
		let res = await branchAreaApi.getList(form)
		if (res.code == 200) {
			const { areaRate, branchAreaList, branchCityGdp, xaxis } = res.data
			tableList.value = branchAreaList
			echartsOptions.recordOption.xAxis.data = xaxis
			echartsOptions.recordOption.series[0].data = branchCityGdp
			echartsOptions.recordOption.series[1].data = areaRate
			initEcharts('chart-Trend', echartsOptions.recordOption)
		}
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		query()
	}
	const { del } = useDelete(branchAreaApi.delete, query)
	const tableList = ref([])
	function sortChange(data) {
		if (data.order == 'descending') {
			form.sortField = data.prop
			form.sortOrder = 'DESCEND'
		} else {
			form.sortField = data.prop
			form.sortOrder = 'ASCEND'
		}
		query()
	}
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	watchEffect(() => {
		if (formData.value.branchCityGdp && formData.value.wuhanCityGdp) {
			formData.value.directRate = NumberFormat(formData.value.wuhanCityGdp / formData.value.branchCityGdp, 4)
		}
		if (formData.value.directRate < 0.6) {
			formData.value.adjustRate = 1.2
		} else if (formData.value.directRate < 1.2) {
			formData.value.adjustRate = 1
		} else if (formData.value.directRate < 1.5) {
			formData.value.adjustRate = 0.95
		} else if (formData.value.directRate < 2) {
			formData.value.adjustRate = 0.9
		} else if (formData.value.directRate < 3) {
			formData.value.adjustRate = 0.65
		} else if (formData.value.directRate < 4) {
			formData.value.adjustRate = 0.5
		} else if (formData.value.directRate < 7) {
			formData.value.adjustRate = 0.4
		} else if (formData.value.directRate < 10) {
			formData.value.adjustRate = 0.31
		} else if (formData.value.directRate < 13) {
			formData.value.adjustRate = 0.22
		} else {
			formData.value.adjustRate = ''
		}
		formData.value.areaRate = ''
		if (formData.value.directRate && formData.value.adjustRate) {
			formData.value.areaRate = NumberFormat(formData.value.directRate * formData.value.adjustRate, 4)
		}
	})
	function add() {
		actionType.value = 'add'
		drawer.value = true
	}
	async function toEdit(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
	}
	const rules = [
		{ label: '分公司名称', prop: 'branchName' },
		{ label: '分公司所在城市', prop: 'branchCity' },
		{ label: '分公司上一年度所在市GDP（万亿元）', prop: 'branchCityGdp' },
		{ label: '武汉市上一季度市GDP（万亿元）', prop: 'wuhanCityGdp' }
	]
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		if (!formData.value.adjustRate) {
			return Swall('error', '直接系数>13.无法计算调整系数，请确认直接系数后再提交')
		}
		const ret =
			actionType.value == 'edit' ? await branchAreaApi.edit(formDataFmt) : await branchAreaApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
			actionType.value = 'see'
			getPartnerList()
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	// -----------------------抽屉部分结束--------------------------
	const parList = ref([])
	async function getPartnerList() {
		const ret = await branchAreaApi.getBranchList()
		if (ret.code == 200) {
			parList.value = ret.data
		}
	}
	const mapInfo = {
		分公司名称: 'branchName',
		分公司所在城市: 'branchCity',
		'分公司上一年度所在市GDP（万亿元）': 'branchCityGdp',
		'武汉市上一年度市GDP（万亿元）': 'wuhanCityGdp',
		直接系数: 'directRate',
		调整系数: 'adjustRate',
		区域经济修正系数: 'areaRate'
	}
	onMounted(() => {
		getPartnerList()
		query()
		initEcharts('chart-Trend', echartsOptions.recordOption)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.chart-title {
		color: #999999;
		font-size: 16px;
	}
	.chart-box {
		height: 233px;
		width: 100%;
		border: 1px solid #dfdfdf;
	}
</style>
