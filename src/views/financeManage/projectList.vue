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
			<el-table-column label="流水号" prop="sn"> </el-table-column>
			<el-table-column label="合同名称" prop="contractName" show-overflow-tooltip> </el-table-column>
			<el-table-column label="责任部门" prop="companyOrDepartment"> </el-table-column>
			<el-table-column label="合同编号" prop="contractNo"> </el-table-column>
			<el-table-column label="登记人" prop="opt"> </el-table-column>
			<el-table-column label="登记时间" prop="optDate"> </el-table-column>
			<el-table-column label="收款时间" prop="collectDate"> </el-table-column>
			<el-table-column label="收款金额" prop="collectAmount"> </el-table-column>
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
			layout="total, prev, pager, next"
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
							<p>SN： {{ subInfo.sn || '--' }}</p>
						</div>
					</div>
					<div class="pra-line"></div>
					<el-form ref="vForm" label-position="top" label-width="80px" size="large" :disabled="actionType == 'see'">
						<h4>合同收款登记单 Contract Collection Registration</h4>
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
												clearable
												placeholder="请输入合同编号"
												ref="mySelect"
												remote
												filterable
												:remote-method="remoteMethod"
												v-model="subInfo.contractNo"
												style="width: 100%"
												@change="setItems"
											>
												<el-option
													v-for="(item, index) in selsetList"
													:key="index"
													:label="item.label"
													:value="item.value"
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
											<div class="static-content-item">应收金额</div>
										</td>
										<td>
											<el-input type="text" disabled clearable v-model="subInfo.shouldAmount"> </el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">已收金额</div>
										</td>
										<td>
											<el-input type="text" clearable disabled v-model="subInfo.haveAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">未收金额</div>
										</td>
										<td>
											<el-input
												type="text"
												clearable
												disabled
												:model-value="subInfo.shouldAmount - subInfo.haveAmount || null"
											></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">收款时间</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="subInfo.collectDate"
												placeholder="选择日期"
												size="default"
												class="time-picker"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">收款金额</div>
										</td>
										<td colspan="5">
											<el-input type="text" clearable v-model="subInfo.collectAmount"></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>

						<h4>附件信息 Attachment information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同扫描件</div>
										</td>
										<td colspan="7">
											<XnNewUpload  v-model="subInfo.attachments"></XnNewUpload >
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
	import contractrrApi from '@/api/crm/contractrrApi'
	import hetongApi from '@/api/crm/hetongApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'
	import { ElMessage, ElMessageBox } from 'element-plus'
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
		const ret = await contractrrApi.page({
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.collectDate = v.collectDate && moment(v.collectDate).format('YYYY-MM-DD')
				v.optDate = v.optDate && moment(v.optDate).format('YYYY-MM-DD')
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	const selsetList = ref([])
	async function remoteMethod(query) {
		const ret = await hetongApi.page({
			contractNo: query || undefined,
			size: 30,
			current: 0
		})
		if (ret.code == 200) {
			selsetList.value = ret.data.records.map((item) => ({
				label: item.contractNo,
				value: item
			}))
		}
	}

	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await contractrrApi.delete([{ id }])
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
	const mySelect = ref()
	async function getDetail(id) {
		const ret = await contractrrApi.detail({ id })
		if (ret.code == 200) {
			nextTick(() => {
				const { projectName, contractAmount, shouldAmount, haveAmount } = ret.data.hetongInfo ?? {}
				subInfo.value = {
					...ret.data,
					projectName,
					contractAmount,
					shouldAmount,
					haveAmount
				}
				Upload.value.getFileById(subInfo.value.attachments)
			})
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
	const subInfo = ref({
		sn: '',
		opt: '',
		optDate: '',
		projectName: '',
		contractAmount: '',
		shouldAmount: '',
		haveAmount: '',
		contractNo: null,
		collectDate: null,
		attachments: ''
	})
	const drawer = ref(false)

	// 设置文件
	function setAttachments(val, refName) {
		subInfo.value[`${refName}`] = val
	}
	function add() {
		// resetInfo()
		actionType.value = ''
		drawer.value = true
	}
	async function save() {
		if (actionType.value !== 'edit') {
			subInfo.value.sn = 'SK'
		}
		subInfo.value.opt = userInfo.value.name
		const ret =
			actionType.value == 'edit' ? await contractrrApi.edit(subInfo.value) : await contractrrApi.add(subInfo.value)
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
	// 获取全部合同列表

	function setItems(item) {
		subInfo.value.projectName = item.projectName
		subInfo.value.contractNo = item.contractNo
		subInfo.value.contractAmount = item.contractAmount
		subInfo.value.shouldAmount = item.shouldAmount
		subInfo.value.haveAmount = item.haveAmount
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
		remoteMethod()
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
