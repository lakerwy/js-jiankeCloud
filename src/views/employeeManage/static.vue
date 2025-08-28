<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-date-picker
					:clearable="false"
					value-format="YYYY"
					v-model="form.year"
					type="year"
					@change="query"
					placeholder="选择年份"
				/>
			</el-form-item>
			<el-form-item>
				<el-select clearable v-model="form.firstOrgId" filterable placeholder="请选择部门" @change="query">
					<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.id"></el-option>
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-select clearable v-model="form.userId" filterable placeholder="请选择人员" @change="query" width="160px">
					<el-option
						v-for="item in allUserList"
						:key="item.id"
						:label="item.name + ' - ' + item.firstOrgName"
						:value="item.id"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<!-- <el-button type="primary" @click="query">查询</el-button> -->
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
			</el-form-item>
		</el-form>
		<el-table
			table-layout="auto"
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			default-expand-all
			:key="Math.random()"
		>
			<el-table-column label="序号" type="index" width="60"></el-table-column>
			<el-table-column label="所属一级部门" prop="firstOrgName"></el-table-column>
			<el-table-column label="人员姓名" prop="userName" />
			<el-table-column label="所属子级部门" prop="orgName"></el-table-column>

			<template v-for="item in 4">
				<el-table-column
					:label="`第${item == 1 ? '一' : item == 2 ? '二' : item == 3 ? '三' : '四'}季度评级`"
					align="center"
				>
					<template #default="scope">
						<el-tag type="success" v-if="scope.row[`seasonLevel${item}`]">{{ scope.row[`seasonLevel${item}`] }}</el-tag>
						<!-- <el-tag class="ml-2" type="info" v-if="scope.row[`seasonScore${item}`]">{{
							scope.row[`seasonScore${item}`]
						}}</el-tag> -->
					</template></el-table-column
				>
			</template>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
	</div>
</template>

<script setup>
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import performanceApi from '@/api/employee/performanceApi'
	const allUserList = tool.data.get('allUserList')
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	const userInfo = ref(tool.data.get('USER_INFO'))

	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		orgId: '',
		userId: '',
		year: moment().format('YYYY')
	})
	const tableList = ref([])
	async function getTableList() {
		const ret = await performanceApi.pageList({
			// orgId: hasPerm('STATIC_ALL') ? '' : userInfo.value.firstOrgId,
			// userId: hasPerm('STATIC_ALL') ? null : userInfo.value.id,
			...form.value,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	async function toExcel() {
		let expList
		const ret = await performanceApi.pageList({
			...form.value
		})
		if (ret.code == 200) {
			expList = ret.data.records.map((v) => {
				for (let item = 1; item <= 4; item++) {
					if (v[`seasonLevel${item}`]) {
						v[`season${item}`] = v[`seasonLevel${item}`]
					}
				}
				return v
			})
		}

		const tHeader = ['部门名称', '人员姓名', '第一季度评级', '第二季度评级', '第三季度评级', '第四季度评级']
		const filterVal = ['firstOrgName', 'userName', 'season1', 'season2', 'season3', 'season4']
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
	function sizeChange(e) {
		queryParms.page = 1
		queryParms.size = e
		getTableList()
	}
	function pageChange(e) {
		queryParms.page = e
		getTableList()
	}

	function reset() {
		form.value = {
			year: moment().format('YYYY'),
			firstOrgId: null,
			userId: null
		}

		query()
	}

	onMounted(async () => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
