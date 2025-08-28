<template>
	<div class="app-container style-fmt">
		<el-form inline>
			<el-form-item label="">
				<el-input placeholder="关键词" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="">
				<el-input placeholder="工资发放公司" v-model="form.company"></el-input>
			</el-form-item>
			<el-form-item label="">
				<el-input placeholder="一级部门" v-model="form.firstOrgName"></el-input>
			</el-form-item>
			<el-form-item label="">
				<el-date-picker
					v-model="form.timeRange"
					type="monthrange"
					value-format="YYYYMM"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>

				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData" size="small"> </JKTable>
	</div>
</template>

<script setup>
	import {} from '@/views/salaryManage/utils/constant'
	import salaryApi from '@/api/hr/salary/salaryApi'
	const form = reactive({
		searchKey: ''
	})
	const tableRef = ref(null)

	const Columuns = [
		{
			label: '所属月份',
			prop: 'yearMonth'
		},
		{
			label: '工资发放公司',
			prop: 'company',
			width: '130'
		},
		{
			label: '部门',
			prop: 'firstOrgName',
			width: '130'
		},
		{
			label: '姓名',
			prop: 'userName'
		},
		{
			label: '员工类型',
			prop: 'userType'
		},
		{
			label: '身份证',
			prop: 'idCardNumber',
			width: '150'
		},
		{
			label: '工资结构',
			align: 'center',
			child: [
				{
					label: '基本工资',
					prop: 'basicAmount'
				},
				{
					label: '岗位工资',
					prop: 'postAmount'
				},
				{
					label: '考核工资',
					prop: 'meritAmount'
				}
			]
		},
		{
			label: '绩效工资',
			align: 'center',
			child: [
				{
					label: '绩效系数',
					prop: 'meritRate'
				},
				{
					label: '实发绩效',
					prop: 'realMeritAmount'
				}
			]
		},
		{
			label: '附加工资',
			align: 'center',
			child: [
				{
					label: '注册补贴',
					prop: 'registerAmount'
				},
				{
					label: '工龄工资',
					prop: 'workAgeAmount'
				},
				{
					label: '全勤奖',
					prop: 'fullAmount'
				},
				{
					label: '讲师津贴',
					prop: 'teacherAmount'
				},
				{
					label: '值班补贴',
					prop: 'dutyAmount'
				}
			]
		},
		{
			label: '考勤扣款',
			align: 'center',
			child: [
				{
					label: '病假',
					prop: 'sickAmount'
				},
				{
					label: '事假',
					prop: 'workAmount'
				},
				{
					label: '迟到',
					prop: 'lateAmount'
				},
				{
					label: '旷工',
					prop: 'minerAmount'
				},
				{
					label: '产假',
					prop: 'materAmount'
				}
			]
		},
		{
			label: '当月入离职未满勤扣款',
			prop: 'inOutAmount'
		},
		{
			label: '税前补发补扣',
			align: 'center',
			child: [
				{
					label: '其他税前补发',
					prop: 'addAmount',
					width: '100'
				},
				{
					label: '其他税前补扣',
					prop: 'minusAmount',
					width: '100'
				}
			]
		},
		{
			label: '公积金差额',
			prop: 'gjjDiffAmount'
		},
		{
			label: '应发工资',
			prop: 'grossPayAmount'
		},
		{
			label: '个人社保扣款',
			align: 'center',
			child: [
				{
					label: '养老',
					prop: 'ynPer'
				},
				{
					label: '医疗',
					prop: 'ylPer'
				},
				{
					label: '大额医疗',
					prop: 'ylSale'
				},
				{
					label: '失业',
					prop: 'syPer'
				},
				{
					label: '小计',
					prop: 'per'
				}
			]
		},
		{
			label: '个人公积金扣款',
			prop: 'sysPer',
			width: '120'
		},
		{
			label: '专项附加扣除项',
			align: 'center',
			child: [
				{
					label: '赡养老人',
					prop: 'taxSy'
				},
				{
					label: '子女教育',
					prop: 'taxZn'
				},
				{
					label: '房贷利息',
					prop: 'taxFd'
				},
				{
					label: '住房租金',
					prop: 'taxZf'
				},
				{
					label: '继续教育',
					prop: 'taxJy'
				},
				{
					label: '婴幼儿照护',
					prop: 'taxZh'
				}
			]
		},
		{
			label: '员工福利扣税额',
			prop: 'empWelfareAmount',
			width: '110'
		},
		{
			label: '外业补助扣税额',
			prop: 'outerAmount',
			width: '110'
		},
		{
			label: '其他税后补发',
			prop: 'lastAddAmount',
			width: '110'
		},
		{
			label: '其他税后补扣',
			prop: 'lastMinusAmount',
			width: '100'
		},
		{
			label: '本月应纳税所得额',
			prop: 'taxIncomeAmount',
			width: '120'
		},
		{
			label: '累计应纳税所得额',
			prop: 'ljTaxIncomeAmount',
			width: '120'
		},
		{
			label: '累计税额',
			prop: 'ljTaxAmount',
			width: '120'
		},
		{
			label: '已缴累计税额',
			prop: 'haveLjTaxAmount',
			width: '120'
		},
		{
			label: '本月应扣税额',
			prop: 'monthTaxAmount',
			width: '120'
		},
		{
			label: '实发工资',
			prop: 'realPayAmount',
			width: '120'
		}
	]

	function loadData(parameter) {
		return salaryApi
			.searchPage(
				Object.assign(parameter, {
					...form,
					timeRange: undefined,
					fromYearMonth: form.timeRange && form.timeRange[0],
					toYearMonth: form.timeRange && form.timeRange[1]
				})
			)
			.then((ret) => {
				let res = ret.data
				res.records.forEach((item) => {})
				return res
			})
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.refresh()
	}
	onMounted(() => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped></style>
