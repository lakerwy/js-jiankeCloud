<template>
	<div class="app-container style-fmt">
		<a-form :model="form" layout="inline" style="margin-bottom: 20px">
			<a-form-item title="">
				<a-input v-model:value="form.keyWord" placeholder="请输入关键词"></a-input>
			</a-form-item>
			<a-form-item>
				<a-button type="primary" @click="query">查询</a-button>
			</a-form-item>
			<a-form-item>
				<a-button type="primary" plain @click="toExcel">导出Excel</a-button>
			</a-form-item>
			<a-form-item> <a-button type="primary" @click="add">新增</a-button></a-form-item>
			<a-form-item> <a-button @click="reset">重置</a-button></a-form-item>
		</a-form>
		<a-table :data-source="tableList" border size="small" :pagination="false" :customRow="rowClick" bordered>
			<a-table-column title="CA号" data-index="sn"> </a-table-column>
			<a-table-column title="名称" data-index="unitName"> </a-table-column>
			<a-table-column title="公共资源交易中心平台" data-index="issuer"> </a-table-column>
			<a-table-column title="申请日期" data-index="applyDate"> </a-table-column>
			<a-table-column title="有效期" data-index="indate"> </a-table-column>
			<a-table-column title="CA锁保管人" data-index="keeper"> </a-table-column>
			<a-table-column title="申请人" data-index="applicant"> </a-table-column>
			<a-table-column title="申请人手机" data-index="applicantPhone"> </a-table-column>
			<a-table-column title="状态" data-index="status"> </a-table-column>
			<a-table-column title="操作" width="180">
				<template #default="{ record }">
					<span>
						<a-button size="small" type="primary" @click="toEdit(record.id, 'see')" style="margin-right: 10px"
							>查看</a-button
						>
						<a-popconfirm title="确定删除?" ok-text="确定" cancel-text="取消" @confirm="del(record.id)">
							<a href="#"> <a-button size="small" type="primary" class="op_button_css">删除</a-button></a>
						</a-popconfirm>
					</span>
				</template>
			</a-table-column>
		</a-table>
		<!-- 分页器 -->
		<a-pagination
			:current="queryParms.page"
			:total="queryParms.total"
			:show-size-changer="true"
			@showSizeChange="sizeChange"
			@change="pageChange"
		/>
		<a-drawer v-model:visible="drawer" :with-header="false" width="1100" @closed="resetInfo">
			<div style="padding: 10px 0 0 30px">
				<div style="margin-bottom: 10px">
					<a-button type="primary" style="margin-right: 10px" @click="save" v-if="actionType !== 'see'"> 保存</a-button>
					<a-button
						type="warning"
						style="margin-right: 10px"
						@click="actionType = 'see'"
						v-if="actionType !== 'see' && actionType !== ''"
					>
						取消</a-button
					>
					<a-button type="primary" style="margin-right: 10px" @click="actionType = 'edit'" v-if="actionType == 'see'">
						编辑</a-button
					>
					<a-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</a-button>
				</div>
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>CA登记表</h2>
						<div>
							<p style="margin-top: 25px">SN: {{ subInfo.sn || '--' }}</p>
						</div>
					</div>
					<div class="pra-line"></div>
					<h4>基本信息 Basic Information</h4>
					<a-form ref="vForm" :model="subInfo">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">归属单位</div>
										</td>
										<td colspan="3">
											<a-input
												:disabled="actionType == 'see'"
												v-model:value="subInfo.unitName"
												size="large"
												:bordered="false"
												allowClear
											/>

											<!-- <a-input :bordered="false"  size="large" clearable v-model="subInfo.unitName"></a-input> -->
										</td>
										<td class="table-cell">
											<div class="static-content-item">发行机构</div>
										</td>
										<td colspan="3">
											<a-input
												:disabled="actionType == 'see'"
												:bordered="false"
												size="large"
												clearable
												v-model:value="subInfo.issuer"
											></a-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">CA锁保管人</div>
										</td>
										<td colspan="3">
											<a-input
												:disabled="actionType == 'see'"
												:bordered="false"
												size="large"
												clearable
												v-model:value="subInfo.keeper"
											></a-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">网址</div>
										</td>
										<td colspan="3">
											<a-input
												:disabled="actionType == 'see'"
												:bordered="false"
												size="large"
												clearable
												v-model:value="subInfo.url"
											></a-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">申请人</div>
										</td>
										<td>
											<a-input
												:disabled="actionType == 'see'"
												:bordered="false"
												size="large"
												clearable
												v-model:value="subInfo.applicant"
											></a-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">申请人手机</div>
										</td>
										<td>
											<a-input
												:disabled="actionType == 'see'"
												:bordered="false"
												size="large"
												clearable
												v-model:value="subInfo.applicantPhone"
											></a-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">申请人邮箱</div>
										</td>
										<td colspan="3">
											<a-input
												:disabled="actionType == 'see'"
												:bordered="false"
												size="large"
												clearable
												v-model:value="subInfo.applicantEmail"
											></a-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">申请日期</div>
										</td>
										<td>
											<a-date-picker
												:disabled="actionType == 'see'"
												v-model:value="subInfo.applyDate"
												:getPopupContainer="(triggerNode) => triggerNode.parentNode"
												:bordered="false"
												value-format="YYYY-MM-DD"
												style="width: 100%"
											/>
											<!-- <el-date-picker
												type="date"
												v-model="subInfo.applyDate"
												placeholder="选择日期"
												size="default"
												class="time-picker"
												style="width: 100%"
												value-format="YYYY-MM-DD"
											></el-date-picker> -->
										</td>
										<td class="table-cell">
											<div class="static-content-item">有效期</div>
										</td>
										<td>
											<a-date-picker
												:disabled="actionType == 'see'"
												v-model:value="subInfo.indate"
												:getPopupContainer="(triggerNode) => triggerNode.parentNode"
												:bordered="false"
												value-format="YYYY-MM-DD"
												style="width: 100%"
											/>
										</td>
										<td class="table-cell">
											<div class="static-content-item">状态</div>
										</td>
										<td>
											<a-input
												:disabled="actionType == 'see'"
												:bordered="false"
												size="large"
												clearable
												v-model:value="subInfo.status"
											></a-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">法人锁密码</div>
										</td>
										<td>
											<a-input
												:disabled="actionType == 'see'"
												:bordered="false"
												size="large"
												clearable
												v-model:value="subInfo.password"
											></a-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">CA登录账号</div>
										</td>
										<td>
											<a-input
												:disabled="actionType == 'see'"
												:bordered="false"
												size="large"
												clearable
												v-model:value="subInfo.account1"
											></a-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">CA密码</div>
										</td>
										<td>
											<a-input
												:disabled="actionType == 'see'"
												:bordered="false"
												size="large"
												clearable
												v-model:value="subInfo.password1"
											></a-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">注册登录账号</div>
										</td>
										<td>
											<a-input
												:disabled="actionType == 'see'"
												:bordered="false"
												size="large"
												clearable
												v-model:value="subInfo.account2"
											></a-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">注册登录密码</div>
										</td>
										<td>
											<a-input
												:disabled="actionType == 'see'"
												:bordered="false"
												size="large"
												clearable
												v-model:value="subInfo.password2"
											></a-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">备注</div>
										</td>
										<td colspan="7">
											<a-textarea
												:disabled="actionType == 'see'"
												placeholder=""
												size="default"
												clearable
												:bordered="false"
												v-model:value="subInfo.note"
												:auto-size="{ minRows: 2, maxRows: 5 }"
											></a-textarea>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</a-form>
				</div>
			</div>
		</a-drawer>
	</div>
</template>

<script setup>
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import calocksApi from '@/api/crm/calocksApi'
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

	async function getTableList() {
		const ret = await calocksApi.page({
			searchKey: form.value.keyWord,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.applyDate = v.applyDate && moment(v.applyDate).format('YYYY-MM-DD')
				v.indate = v.indate && moment(v.indate).format('YYYY-MM-DD')
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	async function del(id) {
		const ret = await calocksApi.delete([{ id }])
		if (ret.code == 200) {
			Swal({
				icon: 'success',
				text: '操作成功',
				button: false,
				timer: 1000
			})
			query()
		}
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
			'CA号',
			'名称',
			'公共资源交易中心平台',
			'申请日期',
			'有效期',
			'CA锁保管人',
			'申请人',
			'申请人手机',
			'状态'
		]
		const filterVal = [
			'sn',
			'unitName',
			'issuer',
			'applyDate',
			'indate',
			'keeper',
			'applicant',
			'applicantPhone',
			'status'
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
		const ret = await calocksApi.detail({ id })
		if (ret.code == 200) {
			subInfo.value = { ...ret.data }
		}
	}
	function query() {
		queryParms.page = 1
		getTableList()
	}
	function sizeChange(current, pageSize) {
		queryParms.page = 1
		queryParms.size = pageSize
		getTableList()
	}
	function pageChange(e) {
		queryParms.page = e
		getTableList()
	}
	const rowClick = (columns, index) => {
		return {
			onDblclick: () => {
				toEdit(columns.id, 'see')
			} // 点击表头行
		}
	}
	// 抽屉部分
	const subInfo = ref({
		sn: '',
		unitName: '',
		issuer: '',
		keeper: '',
		url: '',
		applicant: '',
		applicantPhone: '',
		applicantEmail: '',
		applyDate: '',
		indate: '',
		status: '',
		password: '',
		account1: '',
		password1: '',
		account2: '',
		password2: '',
		note: ''
	})
	const drawer = ref(false)
	// 设置文件
	function setAttachment(obj) {
		subInfo.value.attachments = obj
	}

	function add() {
		resetInfo()
		actionType.value = ''
		drawer.value = true
	}
	async function save() {
		if (actionType.value !== 'edit') {
			subInfo.value.sn = 'CA'
		}
		const ret = actionType.value == 'edit' ? await calocksApi.edit(subInfo.value) : await calocksApi.add(subInfo.value)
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
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
