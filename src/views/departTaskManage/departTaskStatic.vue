<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-date-picker v-model="form.assYear" type="year" @change="query" placeholder="选择年份" />
			</el-form-item>
			<el-form-item>
				<!-- <el-button type="primary" @click="query">查询</el-button> -->
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
			</el-form-item>
		</el-form>
		<h3>
			总分=集团经营业绩得分（15%）+年度重点工作任务得分（80%）+部门协作得分（5%）+综合项（加减分）<br />
			<!-- ①考核得分≥90 分：总排名为前三名的考核结果为S（标杆），其余为A（优秀）；<br />
			②80 分≤考核得分＜90分：考核结果为A（优秀）；<br />
			③70 分≤考核得分＜80 分：考核结果为B（胜任）； <br />
			④60 分≤考核得分＜70分：考核结果为C（需改进）； <br />
			⑤考核得分＜60 分：考核结果为D（不合格）。 -->
		</h3>
		<el-table
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			default-expand-all
			:key="Math.random()"
		>
			<el-table-column label="排名" type="index" width="60"></el-table-column>
			<el-table-column label="部门名称" prop="orgName"></el-table-column>
			<el-table-column label="集团经营业绩绩点分(15分)" prop="jtScore" />
			<el-table-column label="年度任务分(80分)" prop="ndScore" />
			<el-table-column label="部门协同分(5分)" prop="xtScore" />
			<el-table-column label="部门综合分" prop="khScore" />
			<el-table-column label="总分" prop="totalScore" />
			<el-table-column label="绩效等级" prop="star" />
		</el-table>
	</div>
</template>

<script setup>
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import deptAssApi from '@/api/info/deptAssApi'

	const userInfo = ref(tool.data.get('USER_INFO'))

	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		assYear: moment().format('YYYY')
	})
	const tableList = ref([])
	async function getTableList() {
		const ret = await deptAssApi.yearReport({
			orgId: hasPerm('STATIC_ALL') ? '' : userInfo.value.firstOrgId,
			assYear: moment(form.value.assYear).format('YYYY'),
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.map((v, index) => {
				v.ndScore = Number(v.ndScore).toFixed(2)
				v.totalScore = Number(v.totalScore).toFixed(2)
				v.star = starFmt(v.totalScore, index + 1)
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	function starFmt(score, num) {
		if (score >= 90 && num <= 3) {
			return 'S'
		} else if (score >= 80) {
			return 'A'
		} else if (score >= 70) {
			return 'B'
		} else if (score >= 60) {
			return 'C'
		} else {
			return 'D'
		}
	}
	function toExcel() {
		let expList = tableList.value
		const tHeader = [
			'部门名称',
			'集团经营业绩绩点分（15分）',
			'年度任务分（80分）',
			'部门协同分（5分）',
			'部门综合分',
			'总分',
			'绩效等级'
		]
		const filterVal = ['orgName', 'jtScore', 'ndScore', 'xtScore', 'khScore', 'totalScore', 'star']
		const dictMap = {}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}

	function query() {
		queryParms.page = 1
		getTableList()
	}
	onMounted(async () => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
