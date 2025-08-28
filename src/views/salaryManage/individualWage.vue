<template>
	<div>
		<el-form :model="form" inline>
			<el-form-item>
				<el-date-picker
					class="time-picker"
					type="month"
					placeholder="请选择日期"
					v-model="form.yearMonth"
					value-format="YYYYMM"
					@change="query()"
				></el-date-picker>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query()">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			size="small"
			max-height="600"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			class="tableAuto"
			table-layout="auto"
		>
			<el-table-column v-for="item in indexColumns" v-bind="getColumnProps(item)">
				<template v-if="item.child && item.child.length > 0">
					<el-table-column v-for="i in item.child" v-bind="getColumnProps(i)"></el-table-column>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<!-- <el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/> -->
	</div>
	<CheckSecondPwd @ok="toCheck"></CheckSecondPwd>
</template>

<script setup>
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import monthApi from '@/api/hr/salary/monthApi'
	import { getColumnProps } from './utils/constant'
	import useWatermark from './utils/useWatermark'
	useWatermark()
	const indexColumns = [
		{
			title: '序号',
			align: 'center',
			type: 'index',
			width: '60'
		},
		{
			title: '所属月份',
			dataIndex: 'yearMonth'
		},
		{
			title: '部门',
			dataIndex: 'firstOrgName',
			width: '130'
		},
		{
			title: '姓名',
			dataIndex: 'userName'
		},
		{
			title: '身份证',
			dataIndex: 'idCardNumber',
			showOverflowTooltip: true
		},
		{
			title: '工资结构',
			align: 'center',
			child: [
				{
					title: '基本工资',
					dataIndex: 'basicAmount'
				},
				{
					title: '岗位工资',
					dataIndex: 'postAmount'
				},
				{
					title: '考核工资',
					dataIndex: 'meritAmount'
				}
			]
		},
		{
			title: '绩效工资',
			align: 'center',
			child: [
				{
					title: '绩效系数',
					dataIndex: 'meritRate'
				},
				{
					title: '实发绩效',
					dataIndex: 'realMeritAmount'
				}
			]
		},
		{
			title: '附加工资',
			align: 'center',
			child: [
				{
					title: '注册补贴',
					dataIndex: 'registerAmount'
				},
				{
					title: '工龄工资',
					dataIndex: 'workAgeAmount'
				},
				{
					title: '全勤奖',
					dataIndex: 'fullAmount'
				},
				{
					title: '讲师津贴',
					dataIndex: 'teacherAmount'
				},
				{
					title: '值班补贴',
					dataIndex: 'dutyAmount'
				}
			]
		},
		{
			title: '考勤扣款',
			align: 'center',
			child: [
				{
					title: '病假',
					dataIndex: 'sickAmount'
				},
				{
					title: '事假',
					dataIndex: 'workAmount'
				},
				{
					title: '迟到',
					dataIndex: 'lateAmount'
				},
				{
					title: '旷工',
					dataIndex: 'minerAmount'
				},
				{
					title: '产假',
					dataIndex: 'materAmount'
				}
			]
		},
		{
			title: '当月入离职未满勤扣款',
			dataIndex: 'inOutAmount'
		},
		{
			title: '税前补发补扣',
			align: 'center',
			child: [
				{
					title: '其他税前补发',
					dataIndex: 'addAmount',
					width: '100'
				},
				{
					title: '其他税前补扣',
					dataIndex: 'minusAmount',
					width: '100'
				}
			]
		},
		{
			title: '应发工资',
			dataIndex: 'grossPayAmount'
		},
		{
			title: '个人社保扣款',
			align: 'center',
			child: [
				{
					title: '养老',
					dataIndex: 'ynPer'
				},
				{
					title: '医疗',
					dataIndex: 'ylPer'
				},
				{
					title: '大额医疗',
					dataIndex: 'ylSale'
				},
				{
					title: '失业',
					dataIndex: 'syPer'
				},
				{
					title: '小计',
					dataIndex: 'per'
				}
			]
		},
		{
			title: '个人公积金扣款',
			dataIndex: 'sysPer',
			width: '120'
		},
		{
			title: '专项附加扣除项',
			align: 'center',
			child: [
				{
					title: '赡养老人',
					dataIndex: 'taxSy'
				},
				{
					title: '子女教育',
					dataIndex: 'taxZn'
				},
				{
					title: '房贷利息',
					dataIndex: 'taxFd'
				},
				{
					title: '住房租金',
					dataIndex: 'taxZf'
				},
				{
					title: '继续教育',
					dataIndex: 'taxJy'
				},
				{
					title: '婴幼儿照护',
					dataIndex: 'taxZh'
				}
			]
		},
		{
			title: '员工福利扣税额',
			dataIndex: 'empWelfareAmount',
			width: '110'
		},
		{
			title: '外业补助扣税额',
			dataIndex: 'outerAmount',
			width: '110'
		},
		{
			title: '其他税后补发',
			dataIndex: 'lastAddAmount',
			width: '110'
		},
		{
			title: '其他税后补扣',
			dataIndex: 'lastMinusAmount',
			width: '100'
		},
		{
			title: '累计税额',
			dataIndex: 'ljTaxAmount',
			width: '120'
		},
		{
			title: '已缴累计税额',
			dataIndex: 'haveLjTaxAmount',
			width: '120'
		},
		{
			title: '本月应扣税额',
			dataIndex: 'monthTaxAmount',
			width: '120'
		},
		{
			title: '实发工资',
			dataIndex: 'realPayAmount',
			width: '120'
		}
	]
	const props = defineProps({
		type: {
			type: String,
			default: ''
		}
	})
	const form = reactive({
		searchKey: '',
		yearMonth: moment().format('YYYYMM')
	})

	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})

	const tableList = ref()

	async function getTableList(val) {
		let parms = {
			...form
		}
		const ret = await monthApi.empSalary(parms)
		if (ret.code == 200) {
			tableList.value = [{ ...ret.data }]
		}
	}
	// -----------------------检索部分结束--------------------------
	// 抽屉部分

	function reset() {
		Object.keys(form).forEach((key) => {
			if (key == 'yearMonth') {
				form[key] = moment().format('YYYYMM')
			} else {
				form[key] = ''
			}
		})
		query()
	}

	async function toExcel(v) {
		let expList
		const tHeader = []
		const filterVal = []
		const ret = await monthApi.page({
			...form
		})
		expList = ret.data.records
		Object.keys(indexObj).forEach((key) => {
			tHeader.push(key)
			filterVal.push(indexObj[key])
		})
		const dictMap = {}
		let data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}

	function query(val) {
		queryParms.page = 1
		getTableList(val)
	}

	// function sizeChange(e) {
	// 	queryParms.page = 1
	// 	queryParms.size = e
	// 	getTableList()
	// }
	// function pageChange(e) {
	// 	queryParms.page = e
	// 	getTableList()
	// }
	function toCheck() {
		query()
	}
</script>

<style lang="scss" scoped></style>
