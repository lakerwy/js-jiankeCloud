<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default">
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border @row-dblclick="(row) => toEdit(row.id, 'see')">
			<el-table-column label="登记日期" prop="optDate" width="120"> </el-table-column>
			<el-table-column label="姓名" prop="emp"> </el-table-column>
			<el-table-column label="部门" prop="dept"> </el-table-column>
			<el-table-column label="职位" prop="position"> </el-table-column>
			<el-table-column label="入职日期" prop="hireDate" width="120"> </el-table-column>
			<el-table-column label="联系方式" prop="phone"> </el-table-column>
			<el-table-column label="办公室/工位" prop="office"> </el-table-column>
			<el-table-column label="办公设备" prop="officeEquipment"> </el-table-column>
			<el-table-column label="办公用品" prop="officeSupply" width="120"> </el-table-column>
			<el-table-column label="操作" width="180">
				<template v-if="showEdit" #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row.id, 'see')" class="op_button_css"
						>查看</el-button
					>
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
		<el-drawer v-model="drawer" :with-header="false" :size="1100">
			<div style="padding: 20px 0 0 45px">
				<div>
					<el-button type="primary" class="el-icon-circle-check" @click="save" v-if="actionType !== 'see'">
						保存</el-button
					>
					<el-button type="warning" @click="actionType = 'see'" v-if="actionType !== 'see' && actionType !== ''">
						取消</el-button
					>
					<el-button
						type="primary"
						class="el-icon-circle-check"
						@click="actionType = 'edit'"
						v-show="actionType == 'see'"
					>
						编辑</el-button
					>
					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
				</div>
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>入职员工信息</h2>
					</div>
					<div class="pra-line"></div>
					<el-form ref="vForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">姓名</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="detail.emp"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">部门</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="detail.dept"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">职位</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="detail.position"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">联系方式</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="detail.phone"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">登记日期</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="detail.optDate"
												placeholder="选择日期"
												format="YYYY-MM-DD"
												class="time-picker"
												value-format="YYYY-MM-DD HH:mm:ss"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">入职日期</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="detail.hireDate"
												placeholder="选择日期"
												format="YYYY-MM-DD"
												class="time-picker"
												value-format="YYYY-MM-DD HH:mm:ss"
											></el-date-picker>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">办公室/工位</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="detail.office"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">办公设备</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="detail.officeEquipment"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">办公用品</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="detail.officeSupply"></el-input>
										</td>
									</tr>
									<tr></tr>
								</tbody>
							</table>
						</div>
					</el-form>
				</div>
			</div>
		</el-drawer>
	</div>
</template>

<script setup>
	import onboardingApi from '@/api/hr/onboardingApi'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import _ from 'lodash'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import { timeFmt } from '@/utils'
	import tool from '@/utils/tool'

	const userInfo = tool.data.get('USER_INFO')
	const showEdit = ref(false)
	if (userInfo.firstOrgName === '人力资源中心' || userInfo.orgName === '软件技术中心') {
		showEdit.value = true
	}
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		timeRange: ''
	})
	const tableList = ref()
	const getTableList = async () => {
		const ret = await onboardingApi.page({
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.optDate = v.optDate && moment(v.optDate).format('YYYY-MM-DD')
				v.hireDate = v.hireDate && moment(v.hireDate).format('YYYY-MM-DD')
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await onboardingApi.delete([{ id }])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch((error) => {
				ElMessage.warning('已取消操作')
			})
	}
	function reset() {
		form.value = {
			keyWord: '',
			timeRange: ''
		}
		query()
	}

	async function toEdit(id, type) {
		actionType.value = type
		drawer.value = true
		await getDetail(id)
	}
	async function getDetail(id) {
		const ret = await onboardingApi.detail({ id })
		if (ret.code == 200) {
			detail.value = { ...ret.data }
			nextTick(() => {})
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
	const detail = ref({
		id: null,
		optDate: null,
		emp: null,
		dept: null,
		position: null,
		hireDate: null,
		phone: null,
		office: null,
		officeEquipment: null,
		officeSupply: null
	})
	const drawer = ref(false)

	const actionType = ref()
	function add() {
		resetInfo()
		actionType.value = ''
		drawer.value = true
	}
	const save = async () => {
		const ret =
			actionType.value == 'edit' ? await onboardingApi.edit(detail.value) : await onboardingApi.add(detail.value)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			drawer.value = false
			query()
		}
	}
	function resetInfo() {
		Object.keys(detail.value).forEach((key) => {
			detail.value[key] = null
			if (key == 'id') {
				detail.value[key] = undefined
			}
		})
	}
	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
