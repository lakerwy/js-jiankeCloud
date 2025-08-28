<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>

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

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<!-- <el-button type="primary" @click="add">新增</el-button> -->
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			:key="Math.random()"
			@row-dblclick="(row) => toEdit(row, 'see')"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column label="登记单号" prop="sn" show-overflow-tooltip></el-table-column>
			<el-table-column label="项目名称" prop="projectName" show-overflow-tooltip width="500"></el-table-column>
			<!-- <el-table-column label="图审SN" prop="sn"></el-table-column> -->
			<el-table-column label="设计阶段" prop="designStage"></el-table-column>
			<el-table-column label="项目来源" prop="companyOrDepartment"></el-table-column>
			<el-table-column label="出图(盖章)时间" prop="sealDate"></el-table-column>

			<el-table-column label="用印类别" prop="useType"></el-table-column>
			<el-table-column label="备注" prop="note" show-overflow-tooltip />
			<el-table-column label="状态">
				<template #default="scope">
					<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
						scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
					}}</el-tag>
				</template>
			</el-table-column>
			<el-table-column v-if="usercategory == 'DEPT'" label="操作" width="180">
				<template #default="scope">
					<el-button size="small" type="info" @click="toFlow(scope.row, 'see')" class="op_button_css">
						流程图
					</el-button>
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>

					<el-button
						v-if="scope.row.status == processStatus.COMPLETED"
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
			layout="total, prev, pager,jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
		<el-drawer v-model="drawer" :with-header="false" :size="1100" :destroy-on-close="true" @closed="resetInfo">
			<div style="padding: 10px 0 0 30px">
				<div v-if="usercategory == 'DEPT'" style="margin-bottom: 10px">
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
			</div>
			<ComponentPage :value="formData" ref="ComponentPageRef"></ComponentPage>
		</el-drawer>
	</div>
	<ProcessDetail ref="processDetailRef" />
</template>

<script setup>
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import mapRegisterApi from '@/api/info/mapRegisterApi'
	import ComponentPage from '@/views/flw/customform/drawReporting/plot-create.vue'
	import Swal from 'sweetalert'
	import { processStatus } from '@/utils/constants'
	import ProcessDetail from '../flw/process/processDetail.vue'
	import tool from '@/utils/tool'
	import moment from 'moment'

	// -----------------------检索部分开始--------------------------
	const userInfo = ref(tool.data.get('USER_INFO'))
	const usercategory = userInfo.value.category

	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: '',
		timeRange: []
	})

	const actionType = ref()
	const tableList = ref()
	const Upload = ref()
	async function getTableList() {
		const ret = await mapRegisterApi.page({
			searchKey: form.value.keyWord,
			startSealDate: form.value.timeRange.length > 0 ? form.value.timeRange[0] : '',
			endSealDate: form.value.timeRange.length > 0 ? form.value.timeRange[1] : '',
			size: queryParms.size,
			current: queryParms.page
		})
		tableList.value = ret.data.records
		queryParms.total = ret.data.total
	}
	// -----------------------检索部分结束--------------------------
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await mapRegisterApi.delete([{ id }])
			if (ret.code == 200) {
				await Swal({
					icon: 'success',
					text: '保存成功',
					button: false,
					timer: 1000
				})
			}
			query()
		})
	}
	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		query()
	}
	const drawer = ref(false)
	const formData = ref()
	const ComponentPageRef = ref()
	watch(
		() => actionType.value,
		(newVal, oldVal) => {
			nextTick(() => {
				ComponentPageRef.value.isDisabled = !(newVal == 'edit')
			})
		}
	)

	const processDetailRef = ref()
	async function toFlow(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}
	async function toEdit(row, type) {
		// if (row.status == processStatus.COMPLETED) {
		drawer.value = true
		nextTick(() => {
			ComponentPageRef.value.resetForm()
		})
		actionType.value = type
		await getDetail(row.id)
	}
	async function getDetail(id) {
		const ret = await mapRegisterApi.detail({ id })
		if (ret.code == 200) {
			formData.value = { ...ret.data }
		}
	}
	async function save() {
		ComponentPageRef.value.getData().then(async (values) => {
			if (values && values.useType && typeof values.useType === 'object') {
				values.useType = values.useType.join(',')
			}
			console.log('values', values)
			const ret = await mapRegisterApi.edit(values)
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

	function resetInfo() {
		nextTick(() => {
			formData.value = {}
		})
	}

	async function toExcel() {
		let expList
		const ret = await mapRegisterApi.page({
			searchKey: form.value.keyWord || undefined,
			startSealDate: form.value.timeRange.length > 0 ? form.value.timeRange[0] : '',
			endSealDate: form.value.timeRange.length > 0 ? form.value.timeRange[1] : ''
		})
		if (ret.code == 200) {
			expList = ret.data.records
		}

		const tHeader = [
			'登记单号',
			'项目名称',
			'项目/合同编号',
			'设计阶段',
			'项目来源',
			'图审受理单号',
			'出图(盖章)时间',
			'出图份数',
			'用印类别',
			'备注',
			'是否留档',
			'发起人',
			'发起日期'
		]
		const filterVal = [
			'sn',
			'projectName',
			'projectNo',
			'designStage',
			'companyOrDepartment',
			'crno',
			'sealDate',
			'mapCopies',
			'useType',
			'note',
			'isFile',
			'applyUser',
			'applyTime'
		]
		const dictMap = {}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `出图记录-${moment().format('YYYYMMDD')}`
		})
	}
	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
