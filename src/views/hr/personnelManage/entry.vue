<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="所属区域">
				<el-select v-model="form.region" placeholder="全部区域" clearable>
					<el-option
						v-for="(item, index) in subAreaList2"
						:key="index"
						:label="item.label"
						:value="item.value"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="分公司">
				<el-select v-model="form.orgName" placeholder="" filterable value-key="id">
					<el-option v-for="item in parList" :key="item.id" :label="item.name" :value="item.name"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" plain @click="exportExcel">导出Excel</el-button>
			</el-form-item>
		</el-form>
		<el-tabs v-model="form.excelType" class="demo-tabs" @tab-change="tabChange">
			<el-tab-pane label="月度统计" name="month"></el-tab-pane>
			<el-tab-pane label="年度统计" name="year"></el-tab-pane>
		</el-tabs>

		<!-- 月度统计 -->
		<template v-if="form.excelType === 'month'">
			<el-form-item label="时间">
				<el-date-picker v-model="form.YM" value-format="YYYY-MM" type="month" placeholder="" style="width: 120px" />
			</el-form-item>
			<JkNewTable
				ref="tableRef"
				:columns="monthColumns"
				:queryApi="gzApi.monthTotal"
				:queryParms="form"
				:headerWidthObj="{ 16: 30, 17: 30, 20: 30, 21: 30 }"
				show-summary
				:summary-method="(v) => tool.getSummaries(v, sumCol)"
			></JkNewTable>
		</template>

		<!-- 年度统计 -->
		<template v-else>
			<el-form-item label="时间">
				<el-date-picker v-model="form.YM" value-format="YYYY" type="year" placeholder="" style="width: 120px" />
			</el-form-item>
			<el-tabs v-model="form.reportType" class="demo-tabs" @tab-change="TypeChange">
				<el-tab-pane
					v-for="(item, index) in yearOption"
					:key="index"
					:label="item.label"
					:name="item.name"
				></el-tab-pane>
			</el-tabs>

			<JkNewTable
				ref="tableRef"
				:columns="yearColumuns"
				:queryApi="gzApi.yearReport"
				:queryParms="form"
				show-summary
				:summary-method="(v) => tool.getSummaries(v, yearSumCol)"
			></JkNewTable>
		</template>
	</div>
</template>

<script setup lang="jsx">
	import gzApi from '@/api/hr/personnelManage/gzApi'
	import { subAreaList2 } from '@/utils/constants'
	import partnerApi from '@/api/info/partnerApi'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { yearAllColumns } from './entry.js'
	import { useTableColumns } from './useTableColumns'
	// -----------------------检索部分--------------------------
	const yearOption = [
		{ label: '应发工资人数（人）', name: '1' },
		{ label: '实发工资人数（人）', name: '2' },
		{ label: '应发工资总额（元）', name: '3' },
		{ label: '实发工资总额（元）', name: '4' },
		{ label: '实缴五险人数（人）', name: '5' },
		{ label: '实缴五险总额（元）', name: '6' },
		{ label: '实缴公积金人数（人）', name: '7' },
		{ label: '实缴公积金总额（元）', name: '8' },
		{ label: '实发奖金金额（元）', name: '9' },

		{ label: '应发补偿金人数（人）', name: '10' },
		{ label: '实发补偿金人数（人）', name: '11' },
		{ label: '应发补偿金总额（元）', name: '12' },
		{ label: '实发补偿金（元）', name: '13' }
	]
	const form = reactive({
		excelType: 'month',
		searchKey: '',
		YM: moment().format('YYYY-MM')
	})
	const isYearNum = computed(() => {
		return form.reportType && ['1', '2', '5', '7'].includes(form.reportType)
	})
	function tabChange(val) {
		if (val === 'year') {
			form.reportType = '1'
			form.YM = moment().format('YYYY')
		} else {
			form.YM = moment().format('YYYY-MM')
			delete form.reportType
		}
	}
	function TypeChange(val) {
		query()
	}
	const tableRef = ref()
	const sumCol = [
		'gzYfNum',
		'gzSfNum',
		'yfGzTotal',
		'insTotal',
		'gjjTotal',
		'gzTaxTotal',
		'sfGzTotal',
		'jjYfNum',
		'jjSfNum',
		'yfJjTotal',
		'jjTaxTotal',
		'sfJjTotal',
		'yjWxNum',
		'sjWxNum',
		'yjWxTotal',
		'sjWxTotal',
		'yjGjjNum',
		'sjGjjNum',
		'yjGjjTotal',
		'sjGjjTotal'
	]

	function query() {
		tableRef.value.getList()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			if (!['excelType', 'YM', 'reportType'].includes(key)) form[key] = ''
		})
		tableRef.value.getList(true)
	}
	const yearSumCol = [
		'num1',
		'num2',
		'num3',
		'num4',
		'num5',
		'num6',
		'num7',
		'num8',
		'num9',
		'num10',
		'num11',
		'num12',
		'avgTotal'
	]

	const { monthColumns } = useTableColumns({})
	const yearColumuns = computed(() => {
		let temp = [
			{
				label: '序号',
				type: 'index',
				width: 60,
				align: 'center',
				notExport: true,
				fixed: 'left'
			},
			{
				label: '所属区域',
				prop: 'region',
				width: 120
			},
			{
				label: '分公司',
				prop: 'orgName',
				width: 120
			}
		]
		if (form.reportType == '9') {
			temp.push({
				label: '实发奖金金额（元）',
				align: 'center',
				child: [
					{
						label: '应发人数',
						prop: 'num1'
					},
					{
						label: '实发人数',
						prop: 'num2'
					},
					{
						label: '应发奖金合计',
						prop: 'num3'
					},
					{
						label: '应扣税额',
						prop: 'num4'
					},
					{
						label: '实发奖金',
						prop: 'num5'
					}
				]
			})
		} else {
			temp.push({
				label: '应发工资人数（人）',
				align: 'center',
				renderHeader: ({ column, $index }) => {
					let temp = yearOption.filter((item) => item.name == form.reportType)
					return temp[0].label
				},
				child: [
					{
						label: '1月',
						prop: 'num1'
					},
					{
						label: '2月',
						prop: 'num2'
					},
					{
						label: '3月',
						prop: 'num3'
					},
					{
						label: '4月',
						prop: 'num4'
					},
					{
						label: '5月',
						prop: 'num5'
					},
					{
						label: '6月',
						prop: 'num6'
					},
					{
						label: '7月',
						prop: 'num7'
					},
					{
						label: '8月',
						prop: 'num8'
					},
					{
						label: '9月',
						prop: 'num9'
					},
					{
						label: '10月',
						prop: 'num10'
					},
					{
						label: '11月',
						prop: 'num11'
					},
					{
						label: '12月',
						prop: 'num12'
					},
					{
						label: '平均人数',
						renderHeader: ({ column, $index }) => {
							return isYearNum.value ? '平均人数' : '小计'
						},
						prop: 'avgTotal'
					}
				]
			})
		}
		return temp
	})
	// -----------------------检索部分结束--------------------------
	const parList = ref([])
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records.filter((v) => v.partnerType == '分公司（注册）' || v.partnerType == '分公司')
		}
	}
	async function exportExcel() {
		if (form.excelType == 'month') {
			tableRef.value.toExcel(`湖北建科国际工程有限公司分公司${moment(form.YM).format('YYYY年MM月')}工资总额统计表`)
		} else {
			let ret = await gzApi.yearTotal({
				YM: form.YM,
				searchKey: form.searchKey,
				region: form.region,
				orgName: form.orgName
			})
			if (ret.code == 200 && ret.data.length) {
				tool.exportTabelExcel(yearAllColumns, ret.data, `湖北建科国际工程有限公司分公司${form.YM}年度工资总额统计表`)
			}
		}
	}
	onBeforeMount(() => {
		nextTick(async () => {
			await getPartnerList()
		})
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
