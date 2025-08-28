<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-select v-model="form.isHead" clearable placeholder="请选择公司类型" @change="query">
					<el-option label="总部" value="1"></el-option>
					<el-option label="分公司" value="2"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-date-picker
					type="date"
					v-model="form.startApplyTime"
					value-format="YYYY-MM-DD HH:mm:ss"
					placeholder="请选择立项日期"
				></el-date-picker>
			</el-form-item>
			<el-form-item label="开标时间">
				<TimeRangePicker v-model="form.startKbDate" v-model:To="form.endKbDate" />
			</el-form-item>
			<el-form-item label="责任部门">
				<el-select value-key="id" placeholder="" clearable filterable v-model="form.dept">
					<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.name"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<!-- <el-button type="primary" @click="add">新增</el-button> -->
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			v-loading="fullscreenLoading"
			element-loading-text="导出中..."
			:data="tableList"
			border
			@row-click="(row) => getViewTable(row)"
			@row-dblclick="(row) => toEdit(row, 'see')"
		>
			<el-table-column label="流水号" prop="sn" width="150"></el-table-column>
			<el-table-column label="公司类型" prop="isHead" :formatter="isHeadFmt"></el-table-column>
			<el-table-column label="立项日期" prop="applyTime"></el-table-column>
			<el-table-column label="项目名称" prop="name" show-overflow-tooltip></el-table-column>
			<el-table-column label="项目来源" prop="head"></el-table-column>
			<el-table-column label="项目类型" prop="type"></el-table-column>
			<el-table-column label="是否主投" prop="isMain" :formatter="isMainFmt"></el-table-column>
			<el-table-column label="开标日期" prop="startDate"></el-table-column>
			<!-- :formatter="statesFmt" -->
			<el-table-column label="中标情况" prop="bidPrice"></el-table-column>
			<el-table-column label="项目负责人" prop="projectHeader"></el-table-column>
			<el-table-column label="部门" prop="dept"></el-table-column>
			<el-table-column label="状态">
				<template #default="scope">
					<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
						scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
					}}</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="200">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>
					<!-- <el-button
						v-if="scope.row.status == processStatus.COMPLETED"
						size="small"
						type="primary"
						@click="del(scope.row.id)"
						class="op_button_css"
						>删除</el-button
					> -->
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

		<!-- 分栏部分 -->
		<el-tabs v-model="activeName" class="demo-tabs" style="margin-top: 50px">
			<el-tab-pane name="1" label="用印信息"><sealView ref="sealViewRef"></sealView></el-tab-pane>
		</el-tabs>
		<ProcessDetail ref="processDetailRef" />
	</div>
	<el-drawer v-model="drawer" :with-header="false" :size="1100" destroy-on-close @closed="resetInfo">
		<div style="padding: 10px 0 0 25px">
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
					v-if="actionType == 'see' && hasPerm('PROJECT-EDIT')"
				>
					编辑</el-button
				>
				<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
			</div>
		</div>

		<ComponentPage :value="formData" :buttonInfo="buttonInfo" ref="ComponentPageRef"></ComponentPage>
	</el-drawer>
</template>

<script setup>
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import sealView from './sealView.vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { isHeadType, processStatus } from '@/utils/constants'
	import ComponentPage from '@/views/flw/customform/projectReporting/project-create.vue'
	import projectApi from '@/api/info/projectApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		isHead: '',
		startApplyTime: null
	})
	const activeName = ref('1')
	const processDetailRef = ref()
	const formData = ref()
	const fullscreenLoading = ref(false)
	const actionType = ref()
	const drawer = ref(false)
	const tableList = ref()
	async function getTableList() {
		const regex = /\[/
		try {
			const ret = await projectApi.page({
				...form.value,
				searchKey: form.value.keyWord,
				isHead: form.value.isHead,
				startApplyTime: form.value.startApplyTime || undefined,
				endApplyTime: form.value.startApplyTime
					? moment(form.value.startApplyTime).endOf('day').format('YYYY-MM-DD HH:mm:ss')
					: undefined,
				size: queryParms.size,
				current: queryParms.page
			})
			tableList.value = ret.data.records.map((v) => {
				v.applyTime = v.applyTime && moment(v.applyTime).format('YYYY-MM-DD')
				if (v.type && regex.test(v.type)) {
					v.type = JSON.parse(v.type)
				}
				v.sealProcessInstanceIdArr = v.sealProcessInstanceId ? v.sealProcessInstanceId.split(',') : []
				return v
			})
			queryParms.total = ret.data.total
		} catch (error) {
			console.log(error)
		}
	}

	const sealViewRef = ref()
	function getViewTable(row) {
		nextTick(() => {
			sealViewRef.value.getViewTable(row)
		})
	}
	// -----------------------检索部分结束--------------------------
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await projectApi.delete([{ id }])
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
		})
	}
	function isHeadFmt(row, column, cellValue, index) {
		return cellValue == 1 ? '总部' : '分公司'
	}
	function isMainFmt(row, column, cellValue, index) {
		return cellValue == 1 ? (row.isHead == isHeadType.UNMAIN ? '分公司、零星主投' : '主投') : '其他'
	}
	function statesFmt(row, column, cellValue, index) {
		return cellValue == '1' ? '已中标' : cellValue == '2' ? '未中标' : ''
	}
	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		query()
	}
	function resetInfo() {
		nextTick(() => {
			formData.value = {}
		})
	}
	const ComponentPageRef = ref()
	const buttonInfo = ref([])
	watch(
		() => actionType.value,
		(newVal, oldVal) => {
			nextTick(() => {
				ComponentPageRef.value.isDisabled = !(newVal == 'edit')
				buttonInfo.value = newVal == 'edit' ? [newVal] : []
			})
		}
	)

	async function toEdit(row, type) {
		if (row.status == processStatus.COMPLETED) {
			drawer.value = true
			actionType.value = type
			await getDetail(row.id)
		} else {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		}
	}
	async function getDetail(id) {
		const ret = await projectApi.detail({ id })
		if (ret.code == 200) {
			formData.value = { ...ret.data }
			formData.value.devDept = formData.value.devDept ? JSON.parse(formData.value.devDept) : []
		}
	}
	function add() {
		drawer.value = true
		nextTick(() => {
			actionType.value == ''
			ComponentPageRef.value.isDisabled = false
		})
	}
	async function save() {
		ComponentPageRef.value.getData().then(async (values) => {
			let formData = { ...values }
			if (actionType.value != 'edit') {
				formData.status = '1'
			}
			const ret = actionType.value == 'edit' ? await projectApi.edit(formData) : await projectApi.add(formData)
			if (ret.code == 200) {
				Swall('success', '保存成功')
				drawer.value = false
				query()
			}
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
	const toExcel = async () => {
		fullscreenLoading.value = true
		const regex = /\[/
		const ret = await projectApi.page({
			...form.value,
			searchKey: form.value.keyWord,
			isHead: form.value.isHead
		})
		let expList = ret.data.records.map((v) => {
			v.applyTime = v.applyTime && moment(v.applyTime).format('YYYY-MM-DD')
			if (v.type && regex.test(v.type)) {
				v.type = JSON.parse(v.type)
			}
			return v
		})
		const tHeader = [
			'公司类型',
			'立项日期',
			'项目名称',
			'项目来源',
			'项目类型',
			'是否主投',
			'开标日期',
			'中标情况',
			'项目负责人',
			'分包计划详情',
			'部门',
			'投标专员'
		]
		const filterVal = [
			'isHead',
			'applyTime',
			'name',
			'head',
			'type',
			'isMain',
			'startDate',
			'bidPrice',
			'projectHeader',
			'note',
			'dept',
			'bidManger'
		]
		const dictMap = {
			isHead: isHeadFmt,
			isMain: isMainFmt,
			states: statesFmt
		}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
		fullscreenLoading.value = false
	}
	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
