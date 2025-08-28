<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词" @keyup.enter.native="query" clearable></el-input>
			</el-form-item>
			<el-form-item label="">
				<el-input
					v-model="form.projectLeader"
					placeholder="项目负责人"
					@keyup.enter.native="query"
					clearable
				></el-input>
			</el-form-item>
			<el-form-item label="">
				<el-input
					v-model="form.companyOrDepartment"
					placeholder="项目来源"
					@keyup.enter.native="query"
					clearable
				></el-input>
			</el-form-item>
			<el-form-item label="">
				<el-input v-model="form.note" placeholder="备注" @keyup.enter.native="query" clearable></el-input>
			</el-form-item>
			<el-form-item>
				<el-date-picker
					v-model="form.timeRange"
					type="daterange"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker> </el-form-item
			><br />
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" v-if="hasPerm('DRAW_ADD')" @click="add">新增</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<div></div>
		<el-table
			:data="tableList"
			border
			:key="Math.random()"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			@row-dblclick="(row) => toEdit(row.id, 'see')"
			@row-click="(row) => getViewTable(row)"
		>
			<el-table-column label="受理单号" prop="sn"> </el-table-column>
			<el-table-column label="受理时间" prop="optDate"> </el-table-column>
			<el-table-column label="受理人" prop="opt"> </el-table-column>
			<el-table-column label="项目(合同)名称" prop="projectName" show-overflow-tooltip> </el-table-column>
			<el-table-column label="项目类别" prop="secondLevel"> </el-table-column>
			<el-table-column label="项目来源" prop="companyOrDepartment"> </el-table-column>
			<el-table-column label="发送人" prop="sender"> </el-table-column>
			<el-table-column label="项目负责人" prop="projectLeader"> </el-table-column>
			<el-table-column label="设计阶段" prop="designStage"> </el-table-column>
			<el-table-column label="备注" prop="note" show-overflow-tooltip> </el-table-column>
			<el-table-column label="受理状态" prop="status">
				<template #default="scope">
					<el-select
						v-if="usercategory == 'DEPT'"
						v-model="scope.row.status"
						placeholder=""
						@change="changeStatus(scope.row.id, scope.row.status)"
					>
						<el-option value="受理中"></el-option>
						<el-option value="已办结"></el-option>
						<el-option value="已取消"></el-option>
					</el-select>
					<span v-else>{{ scope.row.status }}</span>
				</template>
			</el-table-column>
			<!-- 分公司不可操作 v-if="usercategory == 'DEPT'"  -->
			<el-table-column label="操作" width="220">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row.id, 'see')" class="op_button_css"
						>查看</el-button
					>
					<!-- 旧的流程 1674588959370481665 -->
					<!-- 新的流程 1735501283990704129 -->
					<el-button
						v-if="hasPerm('JIAOSHEN')"
						size="small"
						type="primary"
						@click="toTask(scope.row, '1735501283990704129')"
						class="op_button_css"
						>校审</el-button
					>
					<el-button
						v-if="hasPerm('CHUTU')"
						size="small"
						type="primary"
						@click="toTask(scope.row, '1674592452277293057')"
						class="op_button_css"
						>出图</el-button
					>
					<el-button
						v-if="hasPerm('DRAW_ADD')"
						size="small"
						type="primary"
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
			layout="total, prev, pager, jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>

		<!-- 校审， 出图 -->
		<el-tabs v-model="activeName" class="demo-tabs" style="margin-top: 50px">
			<el-tab-pane name="jiaoshen" label="校审记录">
				<JiaoshenView ref="jiaoshenRef"></JiaoshenView>
			</el-tab-pane>
			<el-tab-pane name="chutu" label="出图记录">
				<ChutuView ref="chutuRef"></ChutuView>
			</el-tab-pane>
		</el-tabs>
		<el-drawer
			v-model="drawer"
			:with-header="false"
			:size="1100"
			:destroy-on-close="true"
			@closed="resetInfo"
			style="overflow-y: auto"
		>
			<JkFormArea
				@save="save"
				:type="usercategory == 'DEPT' ? 'work' : 'flow'"
				title="图审受理单"
				:formData="formData"
				:disabled="actionType == 'see'"
				v-model="actionType"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="项目名称" colspan="5">
							<el-select
								value-key="id"
								placeholder=""
								clearable
								ref="mySelect"
								remote
								filterable
								:remote-method="getHetongList"
								v-model="formData.projectName"
								style="width: 100%"
								@change="setItems"
							>
								<el-option
									v-for="(item, index) in argList"
									:key="index"
									:label="item.projectNameLevel"
									:value="item"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="项目编号">
							<el-input type="text" clearable disabled v-model="formData.projectNo"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="项目类别">
							<el-input type="text" clearable v-model="formData.secondLevel" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="项目来源">
							<el-input disabled type="text" clearable v-model="formData.companyOrDepartment"></el-input>
						</jk-form-item>
						<jk-form-item label="送审人">
							<el-input type="text" clearable v-model="formData.sender"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="项目负责人">
							<el-input type="text" clearable v-model="formData.projectLeader"></el-input>
						</jk-form-item>
						<jk-form-item label="设计阶段" required>
							<el-select placeholder="" clearable filterable v-model="formData.designStage" style="width: 100%">
								<el-option
									v-for="(item, index) in mapStageOptions"
									:key="index"
									:label="item.label"
									:value="item.label"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="设计人" required>
							<el-select v-model="formData.designer" clearable filterable value-key="id" style="width: 100%">
								<el-option
									v-for="item in allUserList"
									filterable
									value-key="id"
									:key="item.id"
									:label="`${item.name} - ${item.positionName}`"
									:value="item.id"
								>
								</el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注">
							<el-input type="textarea" rows="3" clearable v-model="formData.remark"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>校审记录 Review Records</h4>
				<div class="table-container">
					<a-table size="small" :dataSource="formData.bizAuditListsList" bordered :pagination="false">
						<a-table-column title="序号">
							<template #default="{ index }">
								{{ index + 1 }}
							</template>
						</a-table-column>
						<a-table-column title="校审单号" data-index="sn">
							<template #default="{ record }">
								<div class="sn-Style">
									<span @click="handleDetail(record.id)">{{ record.sn }}</span>

									<el-tag style="cursor: pointer; margin-left: 10px" @click="doPaste(record.id)">复制链接</el-tag>
								</div>
							</template>
						</a-table-column>
						<a-table-column title="专业类别" data-index="profession"></a-table-column>
						<a-table-column title="校审人" data-index="reader"></a-table-column>
						<a-table-column title="审定次数" data-index="counts"></a-table-column>
						<a-table-column title="终审时间" data-index="auditTime"></a-table-column>
						<a-table-column title="当前状态" data-index="status">
							<template #default="{ record }">
								<el-select v-model="record.status" @change="updateAuditListsStatus(record.id, record.status)">
									<el-option label="校审中" value="0"></el-option>
									<el-option label="校审通过" value="1"></el-option>
									<el-option label="已撤回" value="2"></el-option>
									<el-option label="已拒绝" value="3"></el-option>
									<el-option label="已终止" value="4"></el-option>
								</el-select>
								<!-- {{ record.status == '1' ? '校审通过' : '校审中' }} -->
							</template>
						</a-table-column>
					</a-table>
				</div>
				<h4>附件信息 Attachment Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="送审图上传">
							<XnBigUplpad v-model="formData.reviewAttachments"></XnBigUplpad>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="审定图上传">
							<XnBigUplpad v-model="formData.validatedAttachments"></XnBigUplpad>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="其他资料上传">
							<XnBigUplpad v-model="formData.otherAttachments"></XnBigUplpad>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
	<startProcess ref="startProcessRef" />
</template>

<script setup>
	import useClipboard from 'vue-clipboard3'
	import hetongApi from '@/api/crm/hetongApi'
	import drawingApi from '@/api/info/drawingApi'
	import mapRegisterApi from '@/api/info/mapRegisterApi'
	import { processStatus, designerDict } from '@/utils/constants'
	import JiaoshenView from './components/jiaoshen-view.vue'
	import ChutuView from './components/chutu-view.vue'
	import { updateAuditLists, getAuditCode } from '@/api/yun/jiaoshen'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessageBox } from 'element-plus'
	import moment from 'moment'

	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	// 所有用户
	const allUserList = ref(tool.data.get('allUserList'))
	// 部门下的用户
	const deptUsers = ref(tool.data.get('deptUsers'))

	const userInfo = ref(tool.data.get('USER_INFO'))
	const usercategory = userInfo.value.category
	const mapStageOptions = tool.dictList('DESIGNSTAGE')
	// -----------------------检索部分开始--------------------------
	const isAdvanced = ref(false)
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		projectLeader: '',
		timeRange: [],
		companyOrDepartment: '',
		note: ''
	})
	const actionType = ref()
	const tableList = ref()

	const argList = ref([])
	async function getHetongList(query) {
		const ret = await hetongApi.page({
			current: 1,
			size: 10,
			searchKey: query
		})
		if (ret.code == 200) {
			argList.value = ret.data.records
				.filter((v) => v.status == processStatus.COMPLETED)
				.map((item) => {
					// 区别不同阶段 合同名称相同
					item.projectNameLevel = item.secondLevel ? item.projectName + ' - ' + item.secondLevel : item.projectName
					return item
				})
		}
	}

	async function getTableList() {
		const ret = await drawingApi.page({
			searchKey: form.value.keyWord || undefined,
			projectLeader: form.value.projectLeader || undefined,
			companyOrDepartment: form.value.companyOrDepartment || undefined,
			note: form.value.note || undefined,
			startOptDate: form.value.timeRange.length > 0 ? form.value.timeRange[0] : '',
			endOptDate: form.value.timeRange.length > 0 ? form.value.timeRange[1] : '',
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	// -----------------------流程部分开始--------------------------
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import processMyApi from '@/api/flw/processMyApi'
	const myModelList = ref([])
	const startProcessRef = ref()
	async function getModelList() {
		processMyApi.processMyModelList().then((data) => {
			myModelList.value = data
			// 加入展开的
		})
	}

	function toTask(row, id) {
		const model = myModelList.value.filter((v) => v.id == id)
		console.log('model', model, myModelList.value)
		if (model && model.length > 0) {
			startProcessRef.value.onOpen(model[0], 'NEW', row)
		} else {
			Swall('warning', '请先检查流程')
		}
	}

	// 校审记录，出图记录
	const jiaoshenRef = ref()
	const chutuRef = ref()
	const activeName = ref('jiaoshen')
	function getViewTable(row) {
		nextTick(() => {
			jiaoshenRef.value.getViewTable(row.id)
			chutuRef.value.getViewTable(row.id)
		})
	}

	// -----------------------流程部分结束--------------------------
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await drawingApi.delete([{ id }])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch(() => {})
	}

	// 选择项目
	function setItems(item) {
		formData.value.projectId = item.id
		formData.value.projectNo = item.contractNo
		formData.value.projectName = item.projectName
		formData.value.secondLevel = item.secondLevel
		formData.value.companyOrDepartment = item.companyOrDepartment
		formData.value.bidNo = item.approvalNo
		console.log('item', item, allUserList.value)
		// 公司部门 分公司 零星 空
		formData.value.designer = ''
		if (item.companyOrDepartment && deptUsers.value[item.companyOrDepartment]) {
			allUserList.value = deptUsers.value[item.companyOrDepartment]
		}
		if (item.partnerType == '公司部门') {
			if (item.companyOrDepartment && designerDict[item.companyOrDepartment]) {
				formData.value.designer = designerDict[item.companyOrDepartment]
			}
		} else if (item.partnerType && item.partnerType.includes('分公司')) {
		} else {
		}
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
		const ret = await drawingApi.page({
			searchKey: form.value.keyWord || undefined,
			projectLeader: form.value.projectLeader || undefined,
			startOptDate: form.value.timeRange.length > 0 ? form.value.timeRange[0] : '',
			endOptDate: form.value.timeRange.length > 0 ? form.value.timeRange[1] : '',
			companyOrDepartment: form.value.companyOrDepartment || undefined
		})
		if (ret.code == 200) {
			expList = ret.data.records
		}
		const tHeader = [
			'受理单号',
			'受理时间',
			'受理人',
			'项目(合同)名称',
			'项目类别',
			'项目来源',
			'发送人',
			'项目负责人',
			'设计阶段',
			'备注',
			'受理状态'
		]
		const filterVal = [
			'sn',
			'optDate',
			'opt',
			'projectName',
			'secondLevel',
			'companyOrDepartment',
			'sender',
			'projectLeader',
			'designStage',
			'note',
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
		allUserList.value = tool.data.get('allUserList')

		actionType.value = type
		drawer.value = true
		await getDetail(id)
	}
	async function changeStatus(id, status) {
		const ret = await drawingApi.updateStatus({ id, status })
		if (ret.code == 200) {
			Swall('success', '保存成功')
			query()
		}
	}
	async function getDetail(id) {
		const ret = await drawingApi.detail({ id })
		if (ret.code == 200) {
			formData.value = { ...ret.data }
			// 公司部门设计师
			if (ret.data.companyOrDepartment && deptUsers.value[ret.data.companyOrDepartment]) {
				allUserList.value = deptUsers.value[ret.data.companyOrDepartment]
			}
			if (ret.data.partnerType == '公司部门') {
				if (ret.data.companyOrDepartment && designerDict[ret.data.companyOrDepartment]) {
					formData.value.designer = designerDict[ret.data.companyOrDepartment]
				}
			} else if (ret.data.partnerType && ret.data.partnerType.includes('分公司')) {
			} else {
			}
		}
	}
	// 复制链接
	const code = ref('')
	const { toClipboard } = useClipboard()
	const doPaste = async (id) => {
		const ret = await getAuditCode({ id: id })
		if (ret.code === 200) {
			code.value = ret.data
			const text = tool.getHost() + '/mapAudit?auditId=' + id + '&code=' + code.value

			try {
				await toClipboard(text)
				Swall('success', '复制成功')
			} catch (e) {
				Swall('error', '复制失败')
			}
		} else {
			Swall('error', '复制链接失败')
		}
	}
	function handleDetail(id) {
		window.open('/mapAudit?auditId=' + id + '&code=' + code.value)
	}
	// 校审主表编辑
	const updateAuditListsStatus = async (id, status) => {
		ElMessageBox.confirm('确定修改状态吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await updateAuditLists({ id, status })
				if (ret.code === 200) {
					Swall('success', '操作成功')
					actionType.value = 'see'
				} else {
					Swall('success', '操作失败')
				}
			})
			.catch(() => {})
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
	const formData = ref({
		sn: '',
		projectNo: '',
		bizChartReviewDetailsList: [],
		reviewAttachments: '',
		validatedAttachments: '',
		otherAttachments: ''
	})
	const drawer = ref(false)

	function add() {
		allUserList.value = tool.data.get('allUserList')

		actionType.value = ''
		drawer.value = true
	}
	async function save() {
		if (!formData.value.designStage) {
			Swall('error', '请补全*号项目')
			return
		}
		// 非零星合作，必须选择设计人
		// 有分公司是零星 - 合肥
		if (
			formData.value.companyOrDepartment &&
			!formData.value.companyOrDepartment.includes('零星') &&
			!formData.value.companyOrDepartment.includes('合作') &&
			!formData.value.designer
		) {
			// Swall('error', '请选择设计师')
			// return
		}
		const ret =
			actionType.value == 'edit' ? await drawingApi.edit(formData.value) : await drawingApi.add(formData.value)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			drawer.value = false
			query()
		}
	}
	function resetInfo() {
		Object.keys(formData.value).forEach((key) => {
			formData.value[key] = null
			if ((key = 'id')) {
				formData.value[key] = undefined
			}
			if ((key = 'states')) {
				formData.value[key] = '1'
			}
		})
	}
	onMounted(async () => {
		await getModelList()
		await getHetongList()
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(.upload-itemFile) {
		display: flex;
		flex-wrap: wrap;
	}
</style>
