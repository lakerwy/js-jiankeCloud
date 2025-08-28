<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-select filterable v-model="form.firstOrgId" placeholder="请选择部门" clearable @change="query">
					<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.id"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-date-picker
					v-model="form.year"
					value-format="YYYY"
					:clearable="false"
					type="year"
					@change="query"
					placeholder="选择年份"
				/>
			</el-form-item>
			<el-form-item>
				<el-select v-model="form.season" placeholder="" @change="query">
					<el-option
						v-for="item in seasonOptions"
						:key="item.value"
						:label="item.label"
						:value="item.value"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增人员</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
			</el-form-item>
			<br />
			<el-form-item :label="`${!isOpenTarget ? '开启' : '关闭'}目标填报`" size="large">
				<el-switch
					v-model="isOpenTarget"
					@change="
						(val) => {
							changeTarget(val, 'IS_ENABLE_TARGET')
						}
					"
				/>
			</el-form-item>
			<el-form-item :label="`${!isOpenScore ? '开启' : '关闭'}绩效评估`" size="large">
				<el-switch
					v-model="isOpenScore"
					@change="
						(val) => {
							changeTarget(val, 'IS_ENABLE_SCORE')
						}
					"
				/>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border :key="Math.random()" :headerCellStyle="{ backgroundColor: '#f5f5f5' }">
			<el-table-column label="序号" type="index" width="60"> </el-table-column>
			<el-table-column label="人员姓名" prop="userName" show-overflow-tooltip> </el-table-column>
			<el-table-column label="年度" prop="year"> </el-table-column>
			<el-table-column label="季度" prop="seasonName"> </el-table-column>
			<el-table-column label="所属一级部门" prop="firstOrgName"> </el-table-column>
			<el-table-column label="所属子级部门" prop="orgName"> </el-table-column>
			<el-table-column label="可删除目标" prop="delTask" width="100" align="center">
				<template #default="scope">
					<el-switch
						v-model="scope.row.delTask"
						active-value="1"
						inactive-value="0"
						@change="(val) => toggleTask(scope.row, val, 'delTask')"
					/>
				</template>
			</el-table-column>
			<el-table-column label="可删除评分" prop="delPerformance" width="100" align="center">
				<template #default="scope">
					<el-switch
						v-model="scope.row.delPerformance"
						active-value="1"
						inactive-value="0"
						@change="(val) => toggleTask(scope.row, val, 'delPerformance')"
					/>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="180">
				<template #default="scope">
					<el-button size="small" type="primary" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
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

		<a-drawer v-model:visible="drawer" title="新增季度考核人员" :width="550" @close="resetInfo" destroy-on-close>
			<el-form label-width="80px" label-position="top" style="margin-top: -20px">
				<el-form-item label="年度">
					<el-date-picker
						v-model="formData.year"
						value-format="YYYY"
						:clearable="false"
						type="year"
						style="width: 87%"
						placeholder="选择年份"
					/>
				</el-form-item>
				<el-form-item label="季度">
					<el-select v-model="formData.season" placeholder="" style="width: 87%">
						<el-option
							v-for="item in seasonOptions"
							:key="item.value"
							:label="item.label"
							:value="item.value"
						></el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="" prop="sex">
					<el-button type="primary" size="small" @click="openUserSelector">添加人员</el-button>
				</el-form-item>
				<el-form-item label="" prop="sex">
					<a-tag type="info" v-for="item in formData.empAssInfoList" style="margin: 0 10px 10px 0">{{
						item.name
					}}</a-tag>
				</el-form-item>
				<el-form-item style="float: right">
					<el-button class="mb-4" type="primary" @click="save">保存</el-button>
				</el-form-item>
			</el-form>
		</a-drawer>
		<user-selector-plus ref="userSelectorRef" @getCallBack="getCallBack" />
	</div>
</template>

<script setup>
	import participantsApi from '@/api/employee/participantsApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessageBox, ElMessage } from 'element-plus'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import userSelectorPlus from '@/components/TwicePack/personSelect.vue'
	import { seasonFmt, seasonOptions } from '@/utils/constants'
	import configCheckApi from '@/api/dev/configCheckApi'
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	const userSelectorRef = ref()
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		searchKey: null,
		year: moment().format('YYYY'),
		season: null
	})
	const tableList = ref()
	async function getTableList() {
		const ret = await participantsApi.page({
			...form.value,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.seasonName = seasonFmt.value[v.season]
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await participantsApi.delete([{ id }])
				if (ret.code == 200) {
					Swal({
						icon: 'success',
						text: '操作成功',
						button: false,
						timer: 1000
					})
					query()
				}
			})
			.catch(() => {})
	}
	async function toExcel() {
		let expList
		const ret = await participantsApi.page({
			...form.value
		})
		if (ret.code == 200) {
			expList = ret.data.records.map((v) => {
				v.seasonName = seasonFmt.value[v.season]
				return v
			})
		}
		const tHeader = ['人员姓名', '年度', '季度', '所属一级部门']
		const filterVal = ['userName', 'year', 'seasonName', 'firstOrgName']
		const dictMap = {}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	const isOpenTarget = ref(false)
	const isOpenScore = ref(false)
	async function changeTarget(configValue, configKey) {
		const ret = await configCheckApi.setConfig({ configKey, configValue })
		if (ret.code == 200) {
			ElMessage.success('操作成功')
		}
	}
	async function getConfigByKey() {
		const targetResult = await configCheckApi.getConfigByKey({ configKey: 'IS_ENABLE_TARGET' })
		const scoreResult = await configCheckApi.getConfigByKey({ configKey: 'IS_ENABLE_SCORE' })
		if (targetResult.code == 200 && scoreResult.code == 200) {
			isOpenTarget.value = JSON.parse(targetResult.data)
			isOpenScore.value = JSON.parse(scoreResult.data)
		}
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
	// 抽屉部分
	const formData = ref({
		empAssInfoList: []
	})
	const drawer = ref(false)

	function add() {
		const { value } = tool.getCurrentQuarter()
		formData.value.season = value
		formData.value.year = moment().format('YYYY')
		drawer.value = true
	}
	function openUserSelector() {
		userSelectorRef.value.openRoleUserSelector(formData.value.empAssInfoList)
	}
	function getCallBack(val) {
		nextTick(() => {
			formData.value.empAssInfoList = [...val].map((v) => {
				v.userId = v.id
				v.userName = v.name
				v.firstOrgId = v.firstOrgId
				v.firstOrgName = v.firstOrgName
				return v
			})
		})
	}
	async function save() {
		const ret = await participantsApi.add(formData.value)
		if (ret.code == 200) {
			await Swal({
				icon: 'success',
				text: '保存成功',
				button: false,
				timer: 1000
			})
			drawer.value = false
			resetInfo()
			query()
		}
	}
	function resetInfo() {
		Object.keys(formData.value).forEach((key) => {
			formData.value[key] = null
			if ((key = 'id')) {
				formData.value[key] = undefined
			}
			if ((key = 'empAssInfoList')) {
				formData.value[key] = []
			}
		})
	}
	function reset() {
		form.value = {
			searchKey: null,
			year: moment().format('YYYY'),
			season: null
		}
		const { value } = tool.getCurrentQuarter()
		form.value.season = value
		query()
	}
	async function toggleTask(row, val, type) {
		const ret = await participantsApi.delFlag({
			id: row.id,
			delFlag: type,
			delFlagValue: val
		})
		if (ret.code == 200) {
			Swall('success', '操作成功')
		}
	}
	onMounted(() => {
		const { value } = tool.getCurrentQuarter()
		form.value.season = value
		getConfigByKey()
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
