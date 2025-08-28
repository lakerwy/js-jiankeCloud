<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-date-picker
					v-model="timeRange"
					type="daterange"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				></el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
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
			<el-table-column label="流水号" prop="sn"> </el-table-column>
			<el-table-column label="项目名称" prop="projectName" show-overflow-tooltip> </el-table-column>
			<el-table-column label="项目地点" prop="location"> </el-table-column>
			<el-table-column label="项目类型" prop="type"> </el-table-column>
			<el-table-column label="所属部门" prop="dept"> </el-table-column>
			<el-table-column label="项目负责人" prop="projectHeader"> </el-table-column>
			<el-table-column label="登记人" prop="opt"> </el-table-column>
			<el-table-column label="中标时间" prop="bidDate"> </el-table-column>
			<el-table-column label="中标金额(万元)" prop="bidPrice"> </el-table-column>
			<el-table-column label="联合体金额(万元)" prop="amount" width="140"> </el-table-column>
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

		<el-drawer v-model="drawer" :with-header="false" :size="1130" @closed="subInfo = {}" :destroy-on-close="true">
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
						<h2>开标登记单</h2>
						<div>
							<p style="margin-top: 25px">流水号 {{ subInfo.sn || '--' }}</p>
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
										<td class="table-cell required">
											<div class="static-content-item">项目名称</div>
										</td>
										<td colspan="5">
											<el-select
												value-key="id"
												placeholder=""
												clearable
												ref="mySelect"
												remote
												filterable
												:remote-method="remoteMethod"
												v-model="subInfo.projectName"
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
											<div class="static-content-item">招标编号</div>
										</td>
										<td colspan="2">
											<div
												class="text-blue-400 cursor-pointer text-center"
												@click="toFlow(projectDetail.processInstanceId)"
											>
												{{ subInfo.bidNo }}
											</div>
											<!-- <el-input type="text" clearable disabled v-model="subInfo.bidNo"></el-input> -->
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">项目类型</div>
										</td>
										<td colspan="7">
											<el-input type="text" disabled clearable v-model="subInfo.type"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">中标情况</div>
										</td>
										<td colspan="2">
											<el-radio-group v-model="subInfo.states" style="width: 200px" size="small">
												<el-radio label="已中标">已中标</el-radio>
												<el-radio label="未中标">未中标</el-radio>
											</el-radio-group>
										</td>

										<td class="table-cell">
											<div class="static-content-item">中标时间</div>
										</td>
										<td colspan="2">
											<el-date-picker
												type="date"
												v-model="subInfo.bidDate"
												placeholder="选择日期"
												size="default"
												class="time-picker"
												style="width: 100%"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">所属部门</div>
										</td>
										<td colspan="2">
											<el-input type="text" disabled clearable v-model="subInfo.dept"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">中标金额</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="subInfo.bidPrice"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">联合体金额</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="subInfo.amount"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">中标公示网址</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="subInfo.url"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">备注</div>
										</td>
										<td colspan="7">
											<el-input
												placeholder=""
												size="default"
												clearable
												type="textarea"
												v-model="subInfo.note"
												:rows="5"
											></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">中标通知书</div>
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

		<ProcessDetail ref="processDetailRef" style="z-index: 9999" />
	</div>
</template>

<script setup>
	import carboncopyApi from '@/api/flw/carboncopyApi'
	import projectApi from '@/api/info/projectApi'
	import bidopenApi from '@/api/crm/bidopenApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { timeFmt } from '@/utils'
	import _ from 'lodash'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'

	const userInfo = ref(tool.data.get('USER_INFO'))
	const carbonUsers = tool.dictList('BIDO_PERSON')
	// 设计、施工、EPC
	// 抄送 王利民、滦州、李亮
	// const userList = ['1666651354027307009', '1666651366635384834', '1666651353905672193']
	const userList = _.map(carbonUsers, 'value')

	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: ''
	})
	const timeRange = ref([])

	const actionType = ref()
	const tableList = ref()
	const selsetList = ref()
	const Upload = ref()
	async function getTableList() {
		const ret = await bidopenApi.page({
			searchKey: form.value.keyWord || undefined,
			startBidDate: timeFmt(timeRange.value && timeRange.value[0]),
			endBidDate: timeFmt(timeRange.value && timeRange.value[1]),
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.bidDate = v.bidDate && moment(v.bidDate).format('YYYY-MM-DD')
				v.optDate = v.optDate && moment(v.optDate).format('YYYY-MM-DD')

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
				const ret = await bidopenApi.delete([{ id }])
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

	async function remoteMethod(query) {
		const ret = await projectApi.page({
			searchKey: query,
			size: 20,
			current: 1
		})
		if (ret.code == 200) {
			nextTick(() => {
				selsetList.value = ret.data.records.map((item) => ({
					label: item.name,
					value: item
				}))
			})
		}
	}
	function setItems(item) {
		subInfo.value.projectName = item.name
		subInfo.value.projectId = item.id
		subInfo.value.bidNo = item.sn
		subInfo.value.dept = item.dept
		subInfo.value.type = item.type?.replace(/\[|\]/g, '')

		subInfo.value.typeArray = subInfo.value.type?.split(',') || []
		projectDetail.value.processInstanceId = item.processInstanceId
	}
	function reset() {
		form.value = {
			keyWord: ''
		}
		timeRange.value = []
		query()
	}
	async function toExcel() {
		let expList
		const ret = await bidopenApi.page({
			searchKey: form.value.keyWord || undefined,
			startBidDate: timeFmt(timeRange.value && timeRange.value[0]),
			endBidDate: timeFmt(timeRange.value && timeRange.value[1])
		})
		if (ret.code == 200) {
			expList = ret.data.records.map((v) => {
				v.bidDate = v.bidDate && moment(v.bidDate).format('YYYY-MM-DD')
				v.optDate = v.optDate && moment(v.optDate).format('YYYY-MM-DD')
				return v
			})
		}
		const obj = {
			sn: '流水号',
			projectName: '项目名称',
			location: '项目地点',
			type: '项目类型',
			dept: '所属部门',
			projectHeader: '项目负责人',
			opt: '登记人',
			bidDate: '中标时间',
			bidPrice: '中标金额(万元)',
			amount: '联合体金额(万元)',
			note: '备注'
		}
		const dictMap = {}
		const data = expList.map((v) => Object.keys(obj).map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: Object.values(obj),
			data,
			filename: `开标登记-${moment().format('YYYYMMDD')}`
		})
	}
	async function toEdit(id, type) {
		actionType.value = type
		drawer.value = true
		await getDetail(id)
	}
	async function getDetail(id) {
		const ret = await bidopenApi.detail({ id })
		if (ret.code == 200) {
			subInfo.value = { ...ret.data }
			subInfo.value.typeArray = subInfo.value.type?.split(',') || []
			statesPre.value = ret.data?.states
			await getProjectDetail(subInfo.value?.projectId)
		}
	}

	async function getProjectDetail(projectId) {
		const ret = await projectApi.detail({ id: projectId })
		if (ret.code == 200) {
			projectDetail.value = { ...ret.data }

			subInfo.value.bidNo = subInfo.value.bidNo || ret.data?.sn
		}
	}

	const processDetailRef = ref()
	async function toFlow(processInstanceId) {
		if (processInstanceId) {
			processDetailRef.value.onOpen({ id: processInstanceId })
		} else {
			Swall('error', '流程不存在')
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
		projectName: '',
		projectId: '',
		bidNo: '',
		type: '',
		states: '',
		bidPrice: '',
		bidDate: '',
		dept: '',
		url: '',
		note: '',
		attachments: ''
	})
	// 立项详情
	const statesPre = ref('')
	const projectDetail = ref({})

	const drawer = ref(false)

	function add() {
		// resetInfo()
		actionType.value = ''
		drawer.value = true
	}

	async function save() {
		if (actionType.value !== 'edit') {
			subInfo.value.sn = 'KB'
		}
		subInfo.value.opt = userInfo.value.name
		if (!subInfo.value.projectName) {
			Swall('error', '请补全必填信息')
			return
		}

		// if (!projectDetail.value?.id) {
		// 	Swall('error', '立项信息有误')
		// 	return
		// }

		let isCarbon = false
		if (subInfo.value.typeArray?.some((item) => item === '设计') && projectDetail.value?.isLead == '1') {
			isCarbon = true
		}

		if (subInfo.value.typeArray?.some((item) => item === '施工' || item === 'EPC')) {
			isCarbon = true
		}

		const ret = actionType.value == 'edit' ? await bidopenApi.edit(subInfo.value) : await bidopenApi.add(subInfo.value)
		if (ret.code == 200) {
			if (isCarbon && statesPre.value != '已中标' && subInfo.value.states == '已中标') {
				await carboncopyApi.add({
					processInstanceId: projectDetail.value?.processInstanceId,
					userList: userList
				})
			}
			await Swal({
				icon: 'success',
				text: '保存成功',
				button: false,
				timer: 1000
			})
			drawer.value = false
			query()
		} else {
			Swall('error', ret.msg)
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
		remoteMethod()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
