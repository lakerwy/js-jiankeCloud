<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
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
				<el-button v-if="hasPerm('EDITABLE-DIS')" type="primary" @click="add">新增</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			table-layout="auto"
			@row-dblclick="(row) => toEdit(row, 'see')"
		>
			<el-table-column label="登记日期" prop="createTime" width="130"> </el-table-column>
			<el-table-column label="合同编号" prop="contractNo" width="130"> </el-table-column>
			<el-table-column label="合同名称" prop="contractName" width="200" show-overflow-tooltip> </el-table-column>
			<el-table-column label="合同甲方" prop="partyA" width="200" show-overflow-tooltip> </el-table-column>
			<el-table-column label="甲方代表" prop="behalfA" width="100"> </el-table-column>
			<el-table-column label="合同乙方" prop="partyB" width="100" show-overflow-tooltip> </el-table-column>
			<el-table-column label="乙方代表" prop="behalfB" width="100"> </el-table-column>
			<el-table-column label="经办部门" prop="dept" width="100"> </el-table-column>
			<el-table-column label="经办人" prop="operator" width="100"> </el-table-column>
			<el-table-column label="合同盖章日期" prop="sealDate" width="150"> </el-table-column>
			<el-table-column label="原件归档" prop="isFill" width="150"> </el-table-column>
			<el-table-column label="归档日期" prop="filingDate" width="150"> </el-table-column>
			<el-table-column label="有效期" prop="indate" width="150"> </el-table-column>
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
						v-if="scope.row.status == processStatus.COMPLETED"
						@click="del(scope.row.id)"
						class="op_button_css"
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
		<el-drawer v-model="drawer" :with-header="false" :size="1100" destroy-on-close @closed="resetInfo">
			<div style="padding: 10px 0 0 30px">
				<div style="margin-bottom: 10px">
					<el-button
						type="primary"
						class="el-icon-circle-check"
						@click="save"
						v-if="actionType !== 'see' && hasPerm('EDITABLE-DIS')"
					>
						保存</el-button
					>
					<el-button type="warning" @click="actionType = 'see'" v-if="actionType !== 'see' && actionType !== ''">
						取消</el-button
					>
					<el-button
						type="primary"
						class="el-icon-circle-check"
						@click="actionType = 'edit'"
						v-show="actionType == 'see' && hasPerm('EDITABLE-DIS')"
					>
						编辑</el-button
					>

					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
				</div>
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>购销合同详情</h2>
						<div>
							<p style="margin-top: 25px">合同编号： {{ saleInfo.contractNo || '--' }}</p>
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
											<el-input type="text" clearable v-model="saleInfo.contractName"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同甲方</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="saleInfo.partyA"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">甲方代表</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="saleInfo.behalfA"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">甲方电话</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="saleInfo.phoneA"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">甲方地址</div>
										</td>
										<td colspan="3">
											<el-input type="text" clearable v-model="saleInfo.addressA"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同乙方</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="saleInfo.partyB"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">乙方代表</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="saleInfo.behalfB"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">乙方电话</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="saleInfo.phoneB"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">乙方地址</div>
										</td>
										<td colspan="3">
											<el-input type="text" clearable v-model="saleInfo.addressB"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同摘要</div>
										</td>
										<td colspan="7">
											<el-input type="textarea" rows="5" clearable resize="none" v-model="saleInfo.brief"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同金额</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="saleInfo.amount">
												<template #suffix> 元 </template>
											</el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同盖章日期</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												class="time-picker"
												v-model="saleInfo.sealDate"
												placeholder="选择日期"
												style="width: 128px"
												size="default"
												format="YYYY-MM-DD"
												value-format="YYYY-MM-DD HH:mm:ss"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">原件归档</div>
										</td>
										<td>
											<el-select value-key="" placeholder="" clearable filterable v-model="saleInfo.isFill">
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
												class="time-picker"
												type="date"
												v-model="saleInfo.filingDate"
												placeholder="选择日期"
												style="width: 100%"
												size="default"
												format="YYYY-MM-DD"
												value-format="YYYY-MM-DD HH:mm:ss"
											></el-date-picker>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">合同有效期</div>
										</td>
										<td colspan="2">
											<el-input type="text" clearable v-model="saleInfo.indate"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">经办部门</div>
										</td>
										<td colspan="2">
											<el-input type="text" clearable v-model="saleInfo.dept"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">经办人</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="saleInfo.operator"></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
						<h4>附件 Attachment</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<JkFormItem label="附件上传">
										<XnNewUpload v-model="saleInfo.attachments"></XnNewUpload>
									</JkFormItem>
								</tbody>
							</table>
						</div>
						<h4>其它 Other information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">原件份数</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="saleInfo.copys"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">总页数</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="saleInfo.page"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">存档位置</div>
										</td>
										<td colspan="3">
											<el-input type="text" clearable v-model="saleInfo.location"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">备注</div>
										</td>
										<td colspan="7">
											<el-input type="textarea" rows="5" clearable resize="none" v-model="saleInfo.note"></el-input>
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
	<ProcessDetail ref="processDetailRef" />
</template>

<script setup>
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { isFileOptions } from '@/utils/argConstants'
	import pursalecontractApi from '@/api/crm/pursalecontractApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import moment from 'moment'

	import { Swall } from '@/utils/common'
	import { timeFmt } from '@/utils/index'
	import { processStatus } from '@/utils/constants'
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
		const ret = await pursalecontractApi.page({
			startSealDate: timeFmt(form.value.timeRange && form.value.timeRange[0]),
			endSealDate: timeFmt(form.value.timeRange && form.value.timeRange[1]),
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.createTime = v.createTime && moment(v.createTime).format('YYYY-MM-DD')
				v.filingDate = v.filingDate && moment(v.filingDate).format('YYYY-MM-DD')
				v.sealDate = v.sealDate && moment(v.sealDate).format('YYYY-MM-DD')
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
				const ret = await pursalecontractApi.delete([{ id }])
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
			timeRange: []
		}
		query()
	}
	const toExcel = async () => {
		let expList
		const ret = await pursalecontractApi.page({
			startSealDate: timeFmt(form.value.timeRange && form.value.timeRange[0]),
			endSealDate: timeFmt(form.value.timeRange && form.value.timeRange[1]),
			searchKey: form.value.keyWord || undefined
		})
		if (ret.code == 200) {
			expList = ret.data.records.map((v) => {
				v.createTime = v.createTime && moment(v.createTime).format('YYYY-MM-DD')
				v.filingDate = v.filingDate && moment(v.filingDate).format('YYYY-MM-DD')
				v.sealDate = v.sealDate && moment(v.sealDate).format('YYYY-MM-DD')
				return v
			})
		}
		const obj = {
			createTime: '登记日期',
			contractNo: '合同编号',
			contractName: '合同名称',
			amount: '合同金额',
			partyA: '合同甲方',
			behalfA: '甲方代表',
			partyB: '合同乙方',
			behalfB: '乙方代表',
			dept: '经办部门',
			operator: '经办人',
			sealDate: '合同盖章日期',
			isFill: '原件归档',
			filingDate: '归档日期',
			indate: '有效期'
		}

		const dictMap = {}
		const data = expList.map((v) => Object.keys(obj).map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: Object.values(obj),
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	const processDetailRef = ref()
	async function toEdit(row, type) {
		// actionType.value = type
		// drawer.value = true
		// await getDetail(row.id)

		// && hasPerm('EDITABLE-DIS')
		if (row.status == processStatus.COMPLETED) {
			actionType.value = type
			drawer.value = true
			await getDetail(row.id)
		} else {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		}
	}
	async function getDetail(id) {
		const ret = await pursalecontractApi.detail({ id })
		if (ret.code == 200) {
			saleInfo.value = { ...ret.data }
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
	const saleInfo = ref({
		contractNo: '',
		contractName: '',
		partyA: '',
		behalfA: '',
		phoneA: '',
		addressA: '',
		partyB: '',
		behalfB: '',
		phoneB: '',
		addressB: '',
		brief: '',
		amount: '',
		sealDate: null,
		isFill: '',
		filingDate: null,
		indate: null,
		dept: '',
		operator: '',
		copys: null,
		page: null,
		location: null,
		note: null,
		attachments: ''
	})
	const drawer = ref(false)
	const actionType = ref()
	function add() {
		resetInfo()
		actionType.value = ''
		drawer.value = true
	}
	const save = async () => {
		if (actionType.value !== 'edit') {
			saleInfo.value.contractNo = 'JK'
		}
		const ret =
			actionType.value == 'edit'
				? await pursalecontractApi.edit(saleInfo.value)
				: await pursalecontractApi.add(saleInfo.value)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			drawer.value = false
			getTableList()
		}
	}
	function resetInfo() {
		Object.keys(saleInfo.value).forEach((key) => {
			saleInfo.value[key] = null
		})
	}
	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';

	// :deep().tableAuto.el-table .cell {
	// 	white-space: nowrap !important;
	// }
</style>
