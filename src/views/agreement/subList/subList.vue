<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline @submit.native.prevent>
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
				<el-button v-if="hasPerm('EDITABLE-SUB')" type="primary" @click="add">新增</el-button>
				<el-button type="primary" plain :loading="excelLoding" @click="toExcel">导出Excel</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<el-table
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			@row-dblclick="(row) => toEdit(row, 'see')"
			class="tableAuto"
		>
			<el-table-column label="分包合同编号" prop="contractNo" width="130" show-overflow-tooltip fixed>
			</el-table-column>
			<el-table-column label="分包合同名称" prop="projectName" show-overflow-tooltip> </el-table-column>
			<el-table-column label="甲方" prop="firstparty" show-overflow-tooltip> </el-table-column>
			<el-table-column label="乙方" prop="counterparty" show-overflow-tooltip> </el-table-column>
			<el-table-column label="分包类型" prop="secondLevel"> </el-table-column>
			<el-table-column label="合同金额(元)" prop="contractAmount"> </el-table-column>
			<el-table-column label="责任部门" prop="companyOrDepartment" show-overflow-tooltip> </el-table-column>
			<el-table-column label="责任人" prop="owner"> </el-table-column>
			<el-table-column label="合同盖章日期" prop="sealDate"> </el-table-column>
			<el-table-column label="归档日期" prop="filingDate"> </el-table-column>
			<el-table-column label="原件归档" prop="isFiling"> </el-table-column>
			<el-table-column label="审批状态" fixed="right">
				<template #default="scope">
					<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
						scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
					}}</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="180" fixed="right">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
						>查看</el-button
					>
					<el-button
						size="small"
						type="primary"
						@click="del(scope.row.id)"
						class="op_button_css"
						v-if="hasPerm('HETONG_EDITE')"
						>删除</el-button
					>
				</template>
			</el-table-column>
		</el-table>
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
		<el-drawer v-model="drawer" :with-header="false" :size="1100" destroy-on-close @closed="resetSubInfo" :zIndex="9">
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
						v-if="hasPerm('HETONG_EDITE')"
					>
						编辑</el-button
					>

					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
					<!-- <el-button
            style="margin-top: 17px"
            type="primary"
            @click="resetSubInfo"
            v-show="actionType !== 'see'"
          >
            重置</el-button
          > -->
				</div>
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>分包合同详情</h2>
						<div>
							<p style="margin-top: 25px">分包合同编号： {{ subInfo.contractNo || '--' }}</p>
						</div>
					</div>
					<div class="pra-line"></div>
					<h4>基本信息 Basic Information</h4>
					<el-form ref="vForm" label-position="top" label-width="80px" size="large" :disabled="actionType == 'see'">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同名称</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="subInfo.projectName"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">甲方</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="subInfo.firstparty"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">乙方</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="subInfo.counterparty"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">分包类型</div>
										</td>
										<td colspan="2">
											<el-select v-model="subInfo.secondLevel" placeholder="">
												<el-option
													v-for="item in projectOptions"
													:key="item.value"
													:label="item.label + '分包'"
													:value="item.label + '分包'"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">责任部门</div>
										</td>
										<td colspan="2">
											<el-select
												value-key="id"
												placeholder=""
												clearable
												filterable
												style="width: 100%"
												v-model="subInfo.companyOrDepartment"
												@change="setParterItem"
											>
												<el-option
													v-for="(item, index) in parList"
													:key="index"
													:label="item.name"
													:value="item"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">责任人</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="subInfo.owner"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell required">
											<div class="static-content-item">合同金额</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="subInfo.contractAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同盖章日期</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="subInfo.sealDate"
												placeholder="选择日期"
												style="width: 128px"
												size="default"
												format="YYYY-MM-DD"
												class="time-picker"
												value-format="YYYY-MM-DD HH:mm:ss"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">归档日期</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="subInfo.filingDate"
												placeholder="选择日期"
												style="width: 100%"
												size="default"
												format="YYYY-MM-DD"
												class="time-picker"
												value-format="YYYY-MM-DD HH:mm:ss"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">原件归档</div>
										</td>
										<td>
											<el-select value-key="" placeholder="" clearable filterable v-model="subInfo.isFiling">
												<el-option
													v-for="(item, index) in isFileOptions"
													:key="index"
													:label="item.label"
													:value="item.label"
												></el-option>
											</el-select>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">费用性质</div>
										</td>
										<td>
											<el-select v-model="subInfo.expenseNature" placeholder="" @change="changeNature">
												<el-option
													v-for="item in subNatureOptions"
													:key="item.value"
													:label="item.label"
													:value="item.value"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">其他</div>
										</td>
										<td colspan="8">
											<el-input type="text" clearable v-model="subInfo.expenseNatureMemo"></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
						<h4>源合同信息 Source Contract Information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同名称</div>
										</td>
										<td colspan="7">
											<el-select
												value-key="id"
												placeholder=""
												clearable
												style="width: 100%"
												filterable
												remote
												:filter-method="queryLazy"
												v-model="subInfo.mainContractName"
												@change="setItems"
											>
												<el-option
													v-for="(item, index) in selsetList"
													:key="index"
													:label="item.projectName"
													:value="item"
												></el-option>
											</el-select>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同编号</div>
										</td>
										<td colspan="2">
											<el-input disabled type="text" clearable v-model="subInfo.mainContractNo"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同金额</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="subInfo.mainContractAmount"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">工程类别</div>
										</td>
										<td colspan="2">
											<el-input clearable disabled resize="none" v-model="subInfo.mainContractSecondLevel"></el-input>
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
										<JkFormItem label="合同扫描件">
											<XnNewUpload v-model="subInfo.attachments"></XnNewUpload>
										</JkFormItem>
									</tr>
								</tbody>
							</table>
						</div>
						<h4>其它信息 Other information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">原件份数</div>
										</td>
										<td colspan="2">
											<el-input clearable v-model="subInfo.copys"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">页次</div>
										</td>
										<td colspan="5">
											<el-input clearable resize="none" v-model="subInfo.page"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">备注</div>
										</td>
										<td colspan="8">
											<el-input type="textarea" clearable rows="5" resize="none" v-model="subInfo.note"></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>

						<processTable :commentList="commentList" />
					</el-form>
				</div>
			</div>
		</el-drawer>
	</div>
	<ProcessDetail ref="processDetailRef" />
</template>

<script setup>
	import processTable from '@/views/flw/customform/components/processTable.vue'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import subcontractApi from '@/api/crm/subcontractApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { isFileOptions, subNatureOptions } from '@/utils/argConstants'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import { timeFmt } from '@/utils'
	import partnerApi from '@/api/info/partnerApi'
	import hetongApi from '@/api/crm/hetongApi'
	import processApi from '@/api/flw/processApi'
	import { processStatus } from '@/utils/constants'
	import tool from '@/utils/tool'

	const processDetailRef = ref()
	const projectOptions = tool.dictList('PROJECTTYPE')
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		timeRange: []
	})
	const subInfo = ref({
		contractNo: '',
		projectName: '',
		firstparty: '',
		counterparty: '',
		secondLevel: '',
		companyOrDepartment: '',
		owner: '',
		contractAmount: '',
		sealDate: null,
		filingDate: null,
		isFiling: '',
		hetongId: '',
		mainContractNo: '',
		mainContractAmount: '',
		mainContractName: '',
		attachments: '',
		copys: 1,
		page: 4,
		note: ''
	})
	const tableList = ref()
	const actionType = ref()
	const parList = ref([])
	const drawer = ref(false)
	// 列表部分
	const getTableList = async () => {
		const ret = await subcontractApi.limitPage({
			startSealDate: timeFmt(form.value.timeRange && form.value.timeRange[0]),
			endSealDate: timeFmt(form.value.timeRange && form.value.timeRange[1]),
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.sealDate = v.sealDate && moment(v.sealDate).format('YYYY-MM-DD')
				v.filingDate = v.filingDate && moment(v.filingDate).format('YYYY-MM-DD')

				return v
			})
			queryParms.total = ret.data.total
		}
	}
	const selsetList = ref([])
	async function queryLazy(query) {
		const ret = await hetongApi.page({
			searchKey: query,
			size: 20,
			current: 0
		})
		if (ret.code == 200) {
			selsetList.value = ret.data.records
		}
	}
	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await subcontractApi.delete([{ id }])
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
	function expenseNatureFmt(row, column, cellValue, index) {
		switch (cellValue) {
			case '1':
				return '经营费'
			case '2':
				return '分包费'
			case '3':
				return '居间费'
			default:
				return '其他'
		}
	}

	const excelLoding = ref(false)
	const toExcel = async () => {
		let expList
		excelLoding.value = true
		const ret = await subcontractApi.page({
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
			excelLoding.value = false
		}
		const tHeader = [
			'分包合同编号',
			'分包合同名称',
			'甲方',
			'乙方',
			'分包类型',
			'分包合同金额(元)',
			'责任部门',
			'责任人',
			'合同盖章日期',
			'归档日期',
			'原件归档',
			'源合同名称',
			'源合同编号',
			'源合同金额',
			'源合同工程类别',
			'费用性质'
		]
		const filterVal = [
			'contractNo',
			'projectName',
			'firstparty',
			'counterparty',
			'secondLevel',
			'contractAmount',
			'companyOrDepartment',
			'owner',
			'sealDate',
			'filingDate',
			'isFiling',
			'mainContractName',
			'mainContractNo',
			'mainContractAmount',
			'mainContractSecondLevel',
			'expenseNature'
		]
		const dictMap = { expenseNature: expenseNatureFmt }
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	function add() {
		actionType.value = ''
		resetSubInfo()
		drawer.value = true
	}
	function setParterItem(item) {
		subInfo.value.companyOrDepartment = item.name
		subInfo.value.owner = item.contact
	}

	// && hasPerm('EDITABLE-SUB'

	async function toEdit(row, type) {
		if (row.status == processStatus.COMPLETED) {
			actionType.value = type
			drawer.value = true
			await getSubContractById(row.id)
			await getCommentList(row)
		} else {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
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
	watch(
		() => subInfo.value.filingDate,
		(newVal, oldVal) => {
			nextTick(() => {
				subInfo.value.isFiling = newVal ? '是' : '否'
			})
		}
	)
	async function getSubContractById(id) {
		const ret = await subcontractApi.detail({ id })
		if (ret.code == 200) {
			subInfo.value = { ...ret.data }
		}
	}
	const commentList = ref([])
	provide('tableList', commentList)
	// 业务表单查看流转记录
	async function getCommentList(row) {
		if (row.processInstanceId) {
			const ret = await processApi.processDetail({ id: row.processInstanceId })

			commentList.value = ret.commentList
		}
	}

	const save = async () => {
		if (!subInfo.value.contractAmount) {
			Swal({
				icon: 'error',
				text: '请补全合同金额',
				button: false,
				timer: 1000
			})
			return
		}
		if (actionType.value !== 'edit') {
			subInfo.value.contractNo = 'FB'
		}
		const ret =
			actionType.value == 'edit' ? await subcontractApi.edit(subInfo.value) : await subcontractApi.add(subInfo.value)
		if (ret.code == 200) {
			Swal({
				icon: 'success',
				text: '保存成功',
				button: false,
				timer: 1000
			})
			drawer.value = false
			resetSubInfo()
			getTableList()
		}
	}
	function setItems(item) {
		nextTick(() => {
			subInfo.value.hetongId = item.id
			subInfo.value.mainContractName = item.projectName
			subInfo.value.mainContractNo = item.contractNo
			subInfo.value.mainContractAmount = item.contractAmount
			subInfo.value.mainContractSecondLevel = item.secondLevel
		})
	}

	function changeNature(item) {
		console.log('item', item)
		if (item != 4) {
			subInfo.value.expenseNatureMemo = ''
		}
	}
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records
		}
	}

	function resetSubInfo() {
		subInfo.value = {
			contractNo: '',
			projectName: '',
			firstparty: '',
			counterparty: '',
			secondLevel: '',
			companyOrDepartment: '',
			owner: '',
			contractAmount: '',
			sealDate: null,
			filingDate: null,
			isFiling: '',
			hetongId: '',
			mainContractNo: '',
			mainContractAmount: '',
			mainContractSecondLevel: '',
			attachments: '',
			copys: 1,
			page: 4,
			note: ''
		}
	}
	provide('childDisabled', actionType)
	onMounted(async () => {
		query()
		await getPartnerList()
		await queryLazy()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
