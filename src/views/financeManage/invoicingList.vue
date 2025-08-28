<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<!-- <el-button type="primary" plain @click="toExcel">导出Excel</el-button> -->
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border @row-dblclick="(row) => toEdit(row.id, 'see')">
			<el-table-column label="流水号" prop="sn"> </el-table-column>
			<el-table-column label="合同名称" prop="contractName" show-overflow-tooltip> </el-table-column>
			<el-table-column label="合同编号" prop="contractNo"> </el-table-column>
			<el-table-column label="登记人" prop="opt"> </el-table-column>
			<el-table-column label="登记时间" prop="optDate"> </el-table-column>
			<el-table-column label="开票时间" prop="makeTime"> </el-table-column>
			<el-table-column label="开票金额" prop="makeAmount"> </el-table-column>
			<el-table-column label="操作" width="180">
				<template #default="scope">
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
		<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="resetInfo" destroy-on-close>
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
						v-show="actionType == 'see'"
					>
						编辑</el-button
					>
					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
				</div>
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>登记单详情</h2>
						<div>
							<p style="margin-top: 25px">SN： {{ subInfo.sn || '--' }}</p>
						</div>
					</div>
					<div class="pra-line"></div>
					<h4>合同开票登记单 Contract Invoicing Registration</h4>
					<el-form ref="vForm" label-position="top" label-width="80px" size="large" :disabled="actionType == 'see'">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同编号</div>
										</td>
										<td colspan="2">
											<el-select
												value-key="id"
												placeholder=""
												clearable
												filterable
												:filter-method="queryLazy"
												v-model="subInfo.contractNo"
												style="width: 100%"
												@change="setItems"
											>
												<el-option
													v-for="(item, index) in selsetList"
													:key="index"
													:label="item.contractNo + ' 合同金额' + item.contractAmount + '元'"
													:value="item"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同名称</div>
										</td>
										<td colspan="4">
											<el-input type="text" disabled clearable v-model="subInfo.projectName"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同金额</div>
										</td>
										<td>
											<el-input type="text" disabled clearable v-model="subInfo.contractAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">应开票金额</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="subInfo.shouldAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">已开票金额</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="subInfo.invoiceAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">未开票金额</div>
										</td>
										<td>
											<el-input
												type="text"
												clearable
												disabled
												:model-value="subInfo.shouldAmount - subInfo.invoiceAmount || null"
											></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">开票时间</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="subInfo.makeTime"
												placeholder="选择日期"
												style="width: 100%"
												size="default"
												class="time-picker"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">开票金额</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="subInfo.makeAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">票号(或备注)</div>
										</td>
										<td colspan="3">
											<el-input type="text" clearable v-model="subInfo.note"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">发票扫描件</div>
										</td>
										<td colspan="7">
											<XnNewUpload v-model="subInfo.attachments"></XnNewUpload>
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
	import invoiceregisterApi from '@/api/crm/invoiceregisterApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'
	import hetongApi from '@/api/crm/hetongApi'
	const userInfo = ref(tool.data.get('USER_INFO'))
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: ''
	})
	const actionType = ref()
	const tableList = ref()
	const Upload = ref()
	async function getTableList() {
		const ret = await invoiceregisterApi.page({
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.optDate = v.optDate && moment(v.optDate).format('YYYY-MM-DD')
				v.makeTime = v.makeTime && moment(v.makeTime).format('YYYY-MM-DD')
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await invoiceregisterApi.delete([{ id }])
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
			'伙伴名称',
			'伙伴类型',
			'所属大区',
			'伙伴状态',
			'阶段',
			'大区经理',
			'协同客服',
			'主要联系人',
			'职务',
			'伙伴性质',
			'伙伴分级',
			'重要程度'
		]
		const filterVal = [
			'partnerName',
			'partnerType',
			'area',
			'partnerStatus',
			'stages',
			'manager',
			'cservice',
			'contact',
			'duty',
			'character',
			'degree',
			'importance'
		]
		const dictMap = {}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}

	async function toEdit(id, type) {
		actionType.value = type
		drawer.value = true
		await getDetail(id)
	}
	async function getDetail(id) {
		const ret = await invoiceregisterApi.detail({ id })
		if (ret.code == 200) {
			const { projectName, contractAmount, shouldAmount, invoiceAmount } = ret.data.hetongInfo ?? {}
			subInfo.value = {
				...ret.data,
				projectName,
				contractAmount,
				shouldAmount,
				invoiceAmount
			}
			nextTick(() => {
				Upload.value.getFileById(subInfo.value.attachments)
			})
		}
	}
	// 获取全部合同列表
	const argList = ref([])

	const selsetList = ref([])
	async function queryLazy(query = '') {
		const ret = await hetongApi.page({
			searchKey: query,
			size: 20,
			current: 0
		})
		if (ret.code == 200) {
			selsetList.value = ret.data.records
		}
	}
	function setItems(item) {
		nextTick(() => {
			subInfo.value.projectName = item.projectName
			subInfo.value.contractNo = item.contractNo
			subInfo.value.contractAmount = item.contractAmount
			subInfo.value.shouldAmount = item.shouldAmount
			subInfo.value.invoiceAmount = item.invoiceAmount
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
	// 抽屉部分
	const subInfo = ref({
		sn: '',
		contractNo: '',
		projectName: '',
		contractAmount: '',
		shouldAmount: '',
		invoiceAmount: '',
		makeTime: '',
		makeAmount: '',
		note: '',
		attachments: ''
	})
	const drawer = ref(false)
	// 设置文件
	function setAttachments(val, refName) {
		subInfo.value[`${refName}`] = val
	}
	function add() {
		resetInfo()
		actionType.value = ''
		drawer.value = true
	}
	async function save() {
		if (actionType.value !== 'edit') {
			subInfo.value.sn = 'KP'
		}
		subInfo.value.opt = userInfo.value.name
		const ret =
			actionType.value == 'edit'
				? await invoiceregisterApi.edit(subInfo.value)
				: await invoiceregisterApi.add(subInfo.value)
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
	}
	function resetInfo() {
		Object.keys(subInfo.value).forEach((key) => {
			subInfo.value[key] = null
			if ((key = 'id')) {
				subInfo.value[key] = undefined
			}
		})
	}
	onMounted(() => {
		query()
		queryLazy()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
