<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline >
			<el-form-item>
				<el-date-picker
					v-model="form.timeRange"
					type="daterange"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border @row-dblclick="(row) => toEdit(row.id, 'see')">
			<el-table-column label="登记年份" prop="registerYear" width="90"> </el-table-column>
			<el-table-column label="合同编号" prop="contractNo" width="130"> </el-table-column>
			<el-table-column label="协议名称" prop="protocolName" show-overflow-tooltip> </el-table-column>
			<el-table-column label="甲方" prop="firstParty" show-overflow-tooltip> </el-table-column>
			<el-table-column label="合同相对方" prop="counterparty" show-overflow-tooltip> </el-table-column>
			<el-table-column label="负责人公司/部门" prop="companyOrDepartment" width="130"> </el-table-column>
			<el-table-column label="项目负责人" prop="owner"> </el-table-column>
			<el-table-column label="合同类型" prop="contractType"> </el-table-column>
			<el-table-column label="经办人" prop="agent"> </el-table-column>
			<el-table-column label="合同盖章日期" prop="sealDate" width="120"> </el-table-column>
			<el-table-column label="合同归档日期" prop="filingDate" width="120"> </el-table-column>
			<el-table-column label="有效期" prop="indate"> </el-table-column>
			<el-table-column label="是否到期" prop="isExpired"> </el-table-column>
			<el-table-column label="备注" prop="note" show-overflow-tooltip> </el-table-column>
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
		<el-drawer v-model="drawer" destroy-on-close :with-header="false" :size="1100" @closed="resetInfo">
			<div style="padding: 20px 0 0 35px">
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
						<h2>合作协议详情</h2>
						<div>
							<p style="margin-top: 25px">协议编号： {{ cooperInfo.contractNo || '--' }}</p>
						</div>
					</div>
					<div class="pra-line"></div>
					<h4>基本信息 Basic Information</h4>
					<el-form ref="vForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">协议名称</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="cooperInfo.protocolName"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">甲方</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="cooperInfo.firstParty"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">乙方</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="cooperInfo.counterparty"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">协议类型</div>
										</td>
										<td>
											<el-select value-key="" placeholder="" clearable filterable v-model="cooperInfo.contractType">
												<el-option
													v-for="(item, index) in contractTypeOptions"
													:key="index"
													:label="item.label"
													:value="item.label"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">责任单位</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="cooperInfo.companyOrDepartment"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">责任人</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="cooperInfo.owner"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">有效期至</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="cooperInfo.indate"
												placeholder="选择日期"
												format="YYYY-MM-DD"
												class="time-picker"
												value-format="YYYY-MM-DD HH:mm:ss"
											></el-date-picker>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">经办人</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="cooperInfo.agent"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同盖章日期</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="cooperInfo.sealDate"
												placeholder="选择日期"
												format="YYYY-MM-DD"
												class="time-picker"
												value-format="YYYY-MM-DD HH:mm:ss"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">是否归档</div>
										</td>
										<td>
											<el-select value-key="" placeholder="" clearable filterable v-model="cooperInfo.isFiling">
												<el-option
													v-for="(item, index) in isFileOptions"
													:key="index"
													:label="item.label"
													:value="item.label"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">归档日期</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="cooperInfo.filingDate"
												placeholder="选择日期"
												format="YYYY-MM-DD"
												class="time-picker"
												value-format="YYYY-MM-DD HH:mm:ss"
											></el-date-picker>
										</td>
									</tr>
									<tr></tr>
								</tbody>
							</table>
						</div>
						<h4>附件信息 Attachment information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">附件上传</div>
										</td>
										<td>
											<XnNewUpload  v-model="cooperInfo.attachments"></XnNewUpload >
										</td>
									</tr>
								</tbody>
							</table>
						</div>
						<h4>附其它信息 Other information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<td class="table-cell">
										<div class="static-content-item">备注</div>
									</td>
									<td colspan="8">
										<el-input type="textarea" clearable rows="5" resize="none" v-model="cooperInfo.note"></el-input>
									</td>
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
	import cooperationApi from '@/api/crm/cooperationApi'
	import { contractTypeOptions, isFileOptions } from '@/utils/argConstants'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import _ from 'lodash'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import { timeFmt } from '@/utils'

	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		timeRange: []
	})
	const tableList = ref()
	const Upload = ref()
	const getTableList = async () => {
		const ret = await cooperationApi.page({
			startSealDate: timeFmt(form.value.timeRange && form.value.timeRange[0]),
			endSealDate: timeFmt(form.value.timeRange && form.value.timeRange[1]),
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				// v.contractType = _.keyBy(contractTypeOptions, 'value')[v.contractType]?.label
				v.sealDate = v.sealDate && moment(v.sealDate).format('YYYY-MM-DD')
				v.filingDate = v.filingDate && moment(v.filingDate).format('YYYY-MM-DD')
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
				const ret = await cooperationApi.delete([{ id }])
				if (ret.code == 200) {
					Swal({
						icon: 'success',
						text: '操作成功',
						button: false,
						timer: 1000
					})
					this.query()
				}
			})
			.catch((error) => {
				ElMessage.warning('已取消操作')
			})
	}
	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		query()
	}
	const toExcel = async () => {
		let expList
		const ret = await cooperationApi.page({
			startSealDate: timeFmt(form.value.timeRange && form.value.timeRange[0]),
			endSealDate: timeFmt(form.value.timeRange && form.value.timeRange[1]),
			searchKey: form.value.keyWord || undefined
		})
		if (ret.code == 200) {
			expList = ret.data.records.map((v) => {
				v.sealDate = v.sealDate && moment(v.sealDate).format('YYYY-MM-DD')
				v.filingDate = v.filingDate && moment(v.filingDate).format('YYYY-MM-DD')
				return v
			})
		}
		const tHeader = [
			'登记年份',
			'合同编号',
			'协议名称',
			'甲方',
			'合同相对方',
			'负责人公司',
			'项目负责人',
			'合同类型',
			'经办人',
			'合同盖章日期',
			'合同归档日期',
			'有效期',
			'是否到期',
			'备注'
		]
		const filterVal = [
			'registerYear',
			'contractNo',
			'protocolName',
			'firstParty',
			'counterparty',
			'companyOrDepartment',
			'owner',
			'contractType',
			'agent',
			'sealDate',
			'filingDate',
			'indate',
			'isExpired',
			'note'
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
		const ret = await cooperationApi.detail({ id })
		if (ret.code == 200) {
			cooperInfo.value = { ...ret.data }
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
	const cooperInfo = ref({
		contractNo: null,
		partnerName: null,
		firstParty: null,
		counterparty: null,
		companyOrDepartment: null,
		contractType: null,
		owner: null,
		indate: null,
		agent: null,
		sealDate: null,
		isFiling: null,
		filingDate: null,
		attachments: null
	})
	const drawer = ref(false)
	function setAttach(val, refName) {
		cooperInfo.value[`${refName}`] = val
	}
	const actionType = ref()
	function add() {
		resetInfo()
		actionType.value = ''
		drawer.value = true
	}
	const save = async () => {
		if (actionType.value !== 'edit') {
			cooperInfo.value.contractNo = 'HX'
		}
		cooperInfo.value.registerYear = new Date().getFullYear()
		const ret =
			actionType.value == 'edit'
				? await cooperationApi.edit(cooperInfo.value)
				: await cooperationApi.add(cooperInfo.value)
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
		Object.keys(cooperInfo.value).forEach((key) => {
			cooperInfo.value[key] = null
			if ((key = 'id')) {
				cooperInfo.value[key] = undefined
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
