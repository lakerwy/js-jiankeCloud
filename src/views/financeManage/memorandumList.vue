<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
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
			<el-table-column label="流水号" prop="sn"> </el-table-column>
			<!-- <el-table-column label="业务伙伴" prop="partnerName"> </el-table-column> -->
			<el-table-column label="业务伙伴" prop="partnerNo"> </el-table-column>
			<el-table-column label="合同名称" prop="contractName" show-overflow-tooltip> </el-table-column>
			<el-table-column label="合同编号" prop="contractNo"> </el-table-column>
			<el-table-column label="合作人" prop="partner" show-overflow-tooltip> </el-table-column>
			<el-table-column label="登记人" prop="opt"> </el-table-column>
			<el-table-column label="登记时间" prop="optDate"> </el-table-column>
			<el-table-column label="申请日期" prop="applyDate"> </el-table-column>
			<el-table-column label="最后签批日期" prop="finalDate"> </el-table-column>
			<el-table-column label="财务签收日期" prop="signDate"> </el-table-column>
			<el-table-column label="执行注销标志" prop="cancelMark"> </el-table-column>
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
		<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="resetInfo">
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
						v-if="actionType == 'see'"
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
					<h4>备忘录登记单 MemorandumList Registration</h4>
					<el-form ref="vForm" label-position="top" label-width="80px" size="large" :disabled="actionType == 'see'">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">类别</div>
										</td>
										<td colspan="7">
											<el-radio-group v-model="subInfo.type" size="small" @change="resetTypeInfo">
												<el-radio label="合作伙伴备忘录"></el-radio>
												<el-radio label="项目备忘录"></el-radio>
												<el-radio label="其它备忘录"></el-radio>
											</el-radio-group>
										</td>
									</tr>
									<!-- 合作伙伴开始 -->
									<tr v-show="subInfo.type == '合作伙伴备忘录'">
										<td class="table-cell">
											<div class="static-content-item">业务伙伴</div>
										</td>
										<td colspan="7">
											<el-select
												value-key="id"
												placeholder=""
												clearable
												filterable
												style="width: 100%"
												v-model="subInfo.partnerNo"
												@change="setParItems"
											>
												<el-option
													v-for="(item, index) in parList"
													:key="index"
													:label="item.name"
													:value="item"
												></el-option>
											</el-select>
										</td>
										<!-- <td class="table-cell">
											<div class="static-content-item">伙伴编号</div>
										</td>
										<td>
											<el-input type="text" clearable disabled v-model="subInfo.partnerNo"></el-input>
										</td> -->
									</tr>
									<!-- 合作伙伴结束 -->
									<!-- 项目备忘录开始 -->
									<tr v-show="subInfo.type == '项目备忘录'">
										<td class="table-cell">
											<div class="static-content-item">合同编号</div>
										</td>
										<td>
											<el-select
												value-key="id"
												placeholder=""
												clearable
												filterable
												:filter-method="queryLazy"
												v-model="subInfo.contractNo"
												style="width: 100%"
												@change="setArgItems"
											>
												<el-option
													v-for="(item, index) in selsetList"
													:key="index"
													:label="item.contractNo"
													:value="item"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同名称</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="subInfo.contractName"></el-input>
										</td>
									</tr>
									<tr v-show="subInfo.type == '项目备忘录'">
										<td class="table-cell">
											<div class="static-content-item">合作人</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="subInfo.partner"></el-input>
										</td>
									</tr>
									<!-- 项目备忘录结束 -->
									<tr>
										<td class="table-cell">
											<div class="static-content-item">申请日期</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="subInfo.applyDate"
												placeholder="选择日期"
												size="large"
												class="time-picker"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">最后签批日期</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="subInfo.finalDate"
												placeholder="选择日期"
												:clearable="false"
												size="large"
												class="time-picker"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">财务签收日期</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="subInfo.signDate"
												placeholder="选择日期"
												size="large"
												class="time-picker"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">执行注销标志</div>
										</td>
										<td>
											<el-select v-model="subInfo.cancelMark" value-key="" placeholder="" clearable filterable>
												<el-option
													v-for="item in cancelMarkOptions"
													:key="item.label"
													:label="item.label"
													:value="item.label"
												>
												</el-option>
											</el-select>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">备注</div>
										</td>
										<td colspan="7">
											<el-input type="textarea" clearable :rows="4" v-model="subInfo.note"></el-input>
										</td>
									</tr>

									<tr>
										<td class="table-cell">
											<div class="static-content-item">扫描件</div>
										</td>
										<td colspan="7">
											<XnNewUpload v-model="subInfo.attach" ref="XnNewUploadRef"></XnNewUpload>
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
	import notesApi from '@/api/crm/notesApi'
	import hetongApi from '@/api/crm/hetongApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import { ElMessageBox } from 'element-plus'
	import tool from '@/utils/tool'
	import partnerApi from '@/api/info/partnerApi'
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
		const ret = await notesApi.page({
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.optDate = v.optDate && moment(v.optDate).format('YYYY-MM-DD')
				v.applyDate = v.applyDate && moment(v.applyDate).format('YYYY-MM-DD')
				v.finalDate = v.finalDate && moment(v.finalDate).format('YYYY-MM-DD')
				v.signDate = v.signDate && moment(v.signDate).format('YYYY-MM-DD')
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	// autoInput自带方法
	const restaurants = ref()
	function querySearch(queryString, cb) {
		var restaurants = restaurants.value
		var results = queryString ? restaurants.filter(this.createFilter(queryString)) : restaurants
		// 调用 callback 返回建议列表的数据
		cb(results)
	}
	function createFilter(queryString) {
		return (restaurant) => {
			return restaurant.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0
		}
	}
	function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await notesApi.delete([{ id }])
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
	}
	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		query()
	}
	async function toExcel() {
		let expList
		const ret = await notesApi.page({
			searchKey: form.value.keyWord || undefined
		})
		if (ret.code == 200) {
			expList = ret.data.records.map((v) => {
				v.optDate = v.optDate && moment(v.optDate).format('YYYY-MM-DD')
				v.applyDate = v.applyDate && moment(v.applyDate).format('YYYY-MM-DD')
				v.finalDate = v.finalDate && moment(v.finalDate).format('YYYY-MM-DD')
				v.signDate = v.signDate && moment(v.signDate).format('YYYY-MM-DD')
				return v
			})
		}

		const tHeader = [
			'流水号',
			'业务伙伴',
			'合同名称',
			'合同编号',
			'合作人',
			'登记人',
			'登记时间',
			'申请日期',
			'最后签批日期',
			'财务签收日期',
			'执行注销标志',
			'备注'
		]
		const filterVal = [
			'sn',
			'partnerNo',
			'contractName',
			'contractNo',
			'partner',
			'opt',
			'optDate',
			'applyDate',
			'finalDate',
			'signDate',
			'cancelMark',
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
		const ret = await notesApi.detail({ id })
		if (ret.code == 200) {
			const { projectName } = ret.data.hetongInfo ?? {}
			const { partnerName } = ret.data.partnerInfo ?? {}
			subInfo.value = {
				...ret.data,
				projectName,
				partnerName
			}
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
		type: '1',
		partnerNo: '',
		partnerName: '',
		contractNo: '',
		projectName: '',
		partner: '',
		applyDate: '',
		finalDate: '',
		signDate: '',
		cancelMark: '',
		note: ''
	})
	const drawer = ref(false)
	// 设置文件
	function setAttachment(obj) {
		subInfo.value.attachments = obj
	}
	function resetTypeInfo() {
		subInfo.value.partnerNo = ''
		subInfo.value.contractNo = ''
		subInfo.value.contractName = ''
	}
	function add() {
		resetInfo()
		actionType.value = ''
		drawer.value = true
	}
	async function save() {
		if (actionType.value !== 'edit') {
			subInfo.value.sn = 'BWL'
		}
		subInfo.value.opt = userInfo.value.name
		const ret = actionType.value == 'edit' ? await notesApi.edit(subInfo.value) : await notesApi.add(subInfo.value)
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
	const selsetList = ref([])
	const argList = ref([])
	async function getHetongList() {
		queryLazy()
	}
	async function queryLazy(query = '') {
		subInfo.value.contractNo = query
		const ret = await hetongApi.page({
			current: 1,
			size: 20,
			contractNo: query
		})
		if (ret.code == 200) {
			selsetList.value = ret.data.records
		}
	}
	function setArgItems(item) {
		nextTick(() => {
			subInfo.value.contractNo = item.contractNo
			subInfo.value.contractName = item.projectName
		})
	}
	const cancelMarkOptions = ref([
		{
			label: '已注销'
		},
		{
			label: '未注销'
		}
	])
	// 获取全部伙伴列表
	const parList = ref([])
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records
		}
	}
	function setParItems(item) {
		nextTick(() => {
			// subInfo.value.partnerName = item.name
			subInfo.value.partnerNo = item.name
		})
	}
	function resetInfo() {
		Object.keys(subInfo.value).forEach((key) => {
			subInfo.value[key] = null
			if ((key = 'id')) {
				subInfo.value[key] = undefined
			}
			if ((key = 'type')) {
				subInfo.value[key] = '1'
			}
		})
	}
	onMounted(() => {
		query()
		getHetongList()
		getPartnerList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
