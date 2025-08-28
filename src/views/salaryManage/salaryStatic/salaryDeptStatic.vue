<template>
	<div class="app-container style-fmt">
		<el-form inline>
			<el-form-item label="统计维度">
				<el-select v-model="form.reportType" placeholder="" @change="tableRef.refresh(true)">
					<el-option v-for="item in ['社保维度', '公积金维度', '汇总维度']" :value="item"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="数据来源">
				<el-select v-model="form.dataSource" placeholder="" @change="tableRef.refresh(true)">
					<el-option label="预览工资数据" value="preview"></el-option>
					<el-option label="封存工资数据" value="salary"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="所属年月">
				<el-date-picker
					@change="tableRef.refresh(true)"
					type="month"
					:clearable="false"
					placeholder="请选择日期"
					v-model="form.yearMonth"
					value-format="YYYYMM"
				></el-date-picker>
			</el-form-item>

			<el-form-item>
				<el-button type="success" @click="toStatic">生成报表</el-button>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>

				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JKTable ref="tableRef" :isPageable="false" :columns="Columuns" :loadData="loadData"> </JKTable>
	</div>
</template>

<script setup>
	import {} from '@/views/salaryManage/utils/constant'
	import salaryApi from '@/api/hr/salary/salaryApi'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	const form = reactive({
		searchKey: '',
		reportType: '汇总维度',
		dataSource: 'preview'
	})
	const tableRef = ref(null)

	const Columuns = [
		{
			label: '成本归属部门',
			prop: 'dept'
		},
		{
			label: '所属年月',
			prop: 'yearMonth',
			width: '130'
		},
		{
			label: '缴纳人数|月度发薪人数',
			prop: 'payNum',
			width: '250'
		},
		{
			label: '工资|薪酬',
			prop: 'gz'
		},
		{
			label: '个人承担|社会保险',
			prop: 'ins',
			width: '200'
		},
		{
			label: '单位成本|单位实际成本|住房公积金',
			prop: 'gjj',
			width: '250'
		},
		{
			label: '注册补贴',
			prop: 'register'
		},

		{
			label: '员工福利',
			prop: 'welfare'
		},
		{
			label: '外业补贴',
			prop: 'field'
		},

		{
			label: '合计',
			prop: 'subTotal',
			width: '120'
		}
	]

	function loadData(parameter) {
		return salaryApi
			.genCostReport(
				Object.assign(parameter, {
					...form
				})
			)
			.then((ret) => {
				let res = ret.data
				res.forEach((item) => {
					item.payNum = item.payNum.toFixed(2)
					item.gz = item.gz.toFixed(2)
					item.ins = item.ins.toFixed(2)
					item.gjj = item.gjj.toFixed(2)
					item.register = item.register.toFixed(2)
					item.welfare = item.welfare.toFixed(2)
					item.field = item.field.toFixed(2)
					item.subTotal = item.subTotal.toFixed(2)
				})
				return res
			})
	}
	async function toStatic() {
		const ret = await salaryApi.genCost({ yearMonth: form.yearMonth, dataSource: form.dataSource })
		if (ret.code == 200) {
			Swall('success', '生成成功')
			tableRef.value.refresh(true)
		}
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
			if (key == 'yearMonth') {
				form[key] = moment().format('YYYYMM')
			}
			if (key == 'reportType') {
				form[key] = '汇总维度'
			}
			if (key == 'dataSource') {
				form[key] = 'preview'
			}
		})
		tableRef.value.refresh()
	}
	onMounted(() => {
		form.yearMonth = moment().format('YYYYMM')
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped></style>
