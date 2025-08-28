<template>
	<div class="app-container style-fmt" id="watermark-area">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input placeholder="搜索预算单位名称" v-model="form.searchKey"></el-input>
			</el-form-item>

			<el-form-item label="">
				<el-select placeholder="全部数据类型" v-model="form.dataType">
					<el-option label="预算数据" value="预算数据"></el-option>
					<el-option label="经营数据" value="经营数据"></el-option>
					<el-option label="完成占比" value="完成占比"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:spanProps="spanProps"
			:queryApi="execApi.page"
			:queryParms="form"
			isSpanMethod
			hasToExcel
			hasPage
		></JkNewTable>
	</div>
</template>

<script setup lang="jsx">
	import execApi from '@/api/finance/execApi'
	import { doImport, getRatioTag } from '@/views/financeManage/financial/financial'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { formatNumber } from '@/views/flw/customform/paymentOrder/fundCom'
	import useWatermark from '@/utils/hooks/useWatermark'
	useWatermark()

	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))

	// -----------------------检索部分--------------------------
	const form = reactive({
		searchKey: ''
	})
	const tableRef = ref()
	const spanProps = ['showIndex', 'orgName']
	// 某单位某列“完成占比”=该单位该列经营数据/进度预算数据*100%，
	// 其中“完成占比”≤100%，显示为绿色，
	// 否则“完成占比”>100%，显示为红色，
	// 百分比计算需四舍五入为整数
	const Columuns = ref([
		{
			label: '序号',
			prop: 'showIndex',
			fixed: 'left',
			width: 60,
			align: 'center'
		},
		{
			label: '预算单位',
			prop: 'orgName',
			fixed: 'left',
			showOverflowTooltip: true,
			width: 200
		},
		{
			label: '数据类型',
			prop: 'dataType',
			width: 120
		},
		{
			label: '新签合同金额',
			prop: 'newContractAmount',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.newContractAmount)
			}
		},
		{
			label: '回款金额',
			prop: 'recAmount',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.recAmount)
			}
		},
		{
			label: '项目成本',
			prop: 'projectCost',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.projectCost)
			}
		},
		{
			label: '专业分包（经营费）',
			prop: 'proSubAmount',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.proSubAmount)
			}
		},
		{
			label: '劳务分包',
			prop: 'laborSubAmount',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.laborSubAmount)
			}
		},
		{
			label: '部门费用小计',
			prop: 'deptFeeAmount',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.deptFeeAmount)
			}
		},
		{
			label: '人力成本',
			prop: 'laborCost',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.laborCost)
			}
		},
		{
			label: '招待费',
			prop: 'enterAmount',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.enterAmount)
			}
		},
		{
			label: '交通费',
			prop: 'trafficAmount',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.trafficAmount)
			}
		},
		{
			label: '评审费、中标服务费',
			prop: 'eabAmount',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.eabAmount)
			}
		},
		{
			label: '办公费及其他',
			prop: 'officeAmount',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.officeAmount)
			}
		},
		{
			label: '集团管理费',
			prop: 'jtManageAmount',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.jtManageAmount)
			}
		},

		{
			label: '税费支出',
			prop: 'taxAmount',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.taxAmount)
			}
		},
		{
			label: '经营结余',
			prop: 'operatingRest',
			render: (h, scope) => {
				return getRatioTag(scope.row.dataType == '完成占比', scope.row.operatingRest)
			}
		}
	])
	function query() {
		tableRef.value.getList()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.getList(true)
	}
	console.log('list', tableRef.value)

	const { del } = useDelete(execApi.delete, query)

	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------

	function resetInfo() {}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
