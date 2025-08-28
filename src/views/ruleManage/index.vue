<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input v-model="form.title" placeholder="请输入标题"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add" v-if="hasPerm('RULE_ACTION')">新增</el-button>
				<!-- <el-button type="primary" plain @click="toExcel">导出Excel</el-button> -->
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			:key="Math.random()"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			@row-dblclick="(row) => toEdit(row.id, 'see')"
		>
			<el-table-column label="序号" prop="indexSort" width="60" align="center"> </el-table-column>
			<el-table-column label="制度标题" prop="title" show-overflow-tooltip> </el-table-column>
			<el-table-column label="部门" prop="orgName" show-overflow-tooltip> </el-table-column>
			<el-table-column label="发布时间" prop="getDate"> </el-table-column>
			<el-table-column label="描述" prop="memo"> </el-table-column>
			<el-table-column label="负责人" prop="manager"> </el-table-column>
			<el-table-column label="操作" width="180">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row.id, 'see')" class="op_button_css"
						>查看</el-button
					>
					<el-button
						size="small"
						type="primary"
						@click="del(scope.row.id)"
						class="op_button_css"
						v-if="hasPerm('RULE_ACTION')"
						>删除</el-button
					>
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
		<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="formData = {}" :destroy-on-close="true">
			<div style="padding: 10px 0 0 30px">
				<div style="margin-bottom: 10px">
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
						v-if="actionType == 'see' && hasPerm('RULE_ACTION')"
					>
						编辑</el-button
					>
					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
				</div>
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>制度归档登记单</h2>
						<!-- <div>
							<p style="margin-top: 25px">流水号 {{ formData.sn || '--' }}</p>
						</div> -->
					</div>
					<div class="pra-line"></div>
					<h4>基本信息 Basic Information</h4>
					<el-form ref="vForm" label-position="top" label-width="80px" size="large" :disabled="actionType == 'see'">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell requiredFixed">
											<div class="static-content-item">制度名称</div>
										</td>
										<td colspan="7">
											<el-input placeholder="" v-model="formData.title"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">部门名称</div>
										</td>
										<td colspan="7">
											<el-select
												value-key="id"
												clearable
												filterable
												v-model="formData.orgName"
												@change="setItems"
												placeholder="请选择部门"
											>
												<el-option
													v-for="item in alldeptDictionary"
													:key="item.id"
													:label="item.name"
													:value="item"
												></el-option>
											</el-select>
										</td>
									</tr>
									<tr>
										<td class="table-cell requiredFixed">
											<div class="static-content-item">负责人</div>
										</td>
										<td colspan="3">
											<el-input clearable v-model="formData.manager"></el-input>
										</td>
										<td class="table-cell requiredFixed">
											<div class="static-content-item">发布时间</div>
										</td>
										<td colspan="3">
											<el-date-picker
												class="time-picker"
												type="date"
												v-model="formData.getDate"
												placeholder="选择日期"
												style="width: 100%"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
									</tr>
									<tr>
										<td class="table-cell requiredFixed">
											<div class="static-content-item">附件信息</div>
										</td>
										<td colspan="7">
											<XnNewUpload v-model="formData.attachment"></XnNewUpload>
										</td>
									</tr>
									<tr>
										<td class="table-cell requiredFixed">
											<div class="static-content-item">描述</div>
										</td>
										<td colspan="7">
											<el-input type="textarea" rows="4" clearable v-model="formData.memo"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell requiredFixed">
											<div class="static-content-item">序号</div>
										</td>
										<td colspan="7">
											<el-input v-model="formData.indexSort"></el-input>
										</td>
									</tr>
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
	import adminRoleApi from '@/api/info/adminRoleApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	const userInfo = ref(tool.data.get('USER_INFO'))
	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		title: ''
	})
	const actionType = ref()
	const tableList = ref()
	const selsetList = ref()
	const Upload = ref()
	async function getTableList() {
		const ret = await adminRoleApi.page({
			title: form.value.title,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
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
				const ret = await adminRoleApi.delete([{ id }])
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
	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		query()
	}
	function toExcel() {
		let expList = tableList.value
		const tHeader = [
			'流水号',
			'项目名称',
			'立项编号',
			'项目类型',
			'所属部门',
			'中标时间',
			'登记人',
			'登记时间',
			'中标情况',
			'中标金额(万元)'
		]
		const filterVal = ['sn', 'projectName', 'bidNo', 'type', 'dept', 'bidDate', 'opt', 'optDate', 'states', 'bidPrice']
		const dictMap = {}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	function setItems(items) {
		nextTick(() => {
			formData.value.orgId = items.id
			formData.value.orgName = items.name
		})
	}
	async function toEdit(id, type) {
		actionType.value = type
		drawer.value = true
		await getDetail(id)
	}
	async function getDetail(id) {
		const ret = await adminRoleApi.detail({ id })
		if (ret.code == 200) {
			formData.value = { ...ret.data }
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
	const formData = ref({})
	const drawer = ref(false)

	function add() {
		// resetInfo()
		actionType.value = ''
		drawer.value = true
	}
	async function save() {
		try {
			let checkArrary = ['title', 'manager', 'getDate', 'attachment', 'memo', 'indexSort']
			tool.checkRequired(checkArrary, formData.value)
			const ret =
				actionType.value == 'edit' ? await adminRoleApi.edit(formData.value) : await adminRoleApi.add(formData.value)
			if (ret.code == 200) {
				await Swal({
					icon: 'success',
					text: '保存成功',
					button: false,
					timer: 1000
				})
				drawer.value = false
				query()
			}
		} catch (error) {}
	}
	function resetInfo() {
		Object.keys(formData.value).forEach((key) => {
			formData.value[key] = null
			if ((key = 'id')) {
				formData.value[key] = undefined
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
