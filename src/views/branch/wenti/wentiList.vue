<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model.trim="form.searchKey" placeholder="请输入关键词"></el-input>
			</el-form-item>

			<el-form-item label="状态">
				<el-select v-model="form.status" clearable placeholder="请选择">
					<el-option label="待回复" value="0" />
					<el-option label="已回复" value="1" />
					<el-option label="已关闭" value="2" />
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			@row-dblclick="(row) => toEdit(row, 'edit')"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column label="流水号" prop="sn" width="200"></el-table-column>

			<el-table-column label="标题" prop="title" show-overflow-tooltip></el-table-column>
			<el-table-column label="提交人" prop="submitName" width="100"></el-table-column>
			<el-table-column label="提交时间" prop="submitTime" width="200"></el-table-column>

			<el-table-column label="状态" width="100">
				<template #default="scope">
					<el-tag v-if="scope.row.status == 0">待回复</el-tag>
					<el-tag v-if="scope.row.status == 1" type="success">已回复</el-tag>
					<el-tag v-if="scope.row.status == 2" type="danger">已关闭</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="回复时间" prop="replyTime" width="200"></el-table-column>
			<el-table-column label="操作" width="200">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'edit')" class="op_button_css">
						查看
					</el-button>
					<el-button
						v-if="scope.row.status != 2"
						size="small"
						type="primary"
						@click="doAction(scope.row.id, 2)"
						class="op_button_css"
					>
						关闭
					</el-button>
					<el-button
						v-if="scope.row.status != 3"
						size="small"
						type="primary"
						@click="doAction(scope.row.id, 3)"
						class="op_button_css"
					>
						删除
					</el-button>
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

		<el-drawer v-model="drawer" :with-header="false" :size="1100" :destroy-on-close="true">
			<wentiAdd v-model="formData" :actionType="actionType" @resetInfo="resetInfo"></wentiAdd>
		</el-drawer>

		<el-drawer v-model="drawerAction" :with-header="false" :size="1100" :destroy-on-close="true">
			<wentiAction v-model="formData" :actionType="actionType" @resetInfo="resetInfo"></wentiAction>
		</el-drawer>
	</div>
</template>

<script setup>
	import { ref } from 'vue'
	import wentiAdd from './wenti-add.vue'
	import wentiAction from './wenti-action.vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import surveyApi from '@/api/branch/surveyApi'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	// -----------------------检索部分开始--------------------------

	const userInfo = ref(tool.data.get('USER_INFO'))
	const usercategory = userInfo.value.category
	const alldeptDictionary = tool.data.get('alldeptDictionary')
	const deptDictionary = tool.data.get('deptDictionary')

	const allUserList = tool.data.get('allUserList')
	const userDictionary = tool.data.get('userDictionary')

	const drawer = ref(false)
	const drawerAction = ref(false)
	const formData = ref({
		sn: ''
	})

	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		searchKey: '',
		status: '',
		timeRange: []
	})

	const actionType = ref('see')
	const tableList = ref()

	async function getTableList() {
		let params = {
			searchKey: form.value.searchKey || undefined,
			status: form.value.status !== '' ? form.value.status : undefined,
			size: queryParms.size,
			current: queryParms.page
		}
		const ret = await surveyApi.page(params)
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				if (v.isAnony == 1) v.submitName = '匿名'

				return v
			})
			queryParms.total = ret.data.total
		} else {
			Swall('error', ret.msg)
		}
	}

	// -----------------------检索部分结束--------------------------

	function reset() {
		form.value = {
			keyWord: '',
			status: '',
			timeRange: []
		}
		query()
	}

	async function add() {
		drawer.value = true
		actionType.value = 'add'
		formData.value = {}
	}
	async function toEdit(row, type) {
		actionType.value = type
		formData.value = row
		drawerAction.value = true
		// await getDetail(row.id)
	}

	async function doAction(id, actType) {
		let text
		if (actType == 2) text = '确定关闭吗？'
		if (actType == 3) text = '确定删除吗？'
		await ElMessageBox.confirm(text, '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				let params = {
					surveyId: id,
					actionType: actType
				}
				const ret = await surveyApi.doAction(params)
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				} else {
					Swall('error', ret.msg)
				}
			})
			.catch((error) => {
				ElMessage.warning('已取消操作')
			})
	}
	async function getDetail(id) {}

	async function query() {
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
			drawer.value = false
			drawerAction.value = false
			getTableList()
		})
	}

	// 导出 excel
	const toExcel = async () => {
		// 拿所有数据，不能传 size 和 page
		let params = {
			contractNo: form.value.contractNo || undefined,
			planNo: form.value.planNo || undefined,
			settleNo: form.value.settleNo || undefined,
			size: 10000
		}

		const ret = await surveyApi.invoicePage(params)
		if (ret.code === 200) {
			const dataList = ret.data.records.map((item) => {
				item.rateText = item.rate ? `${item.rate}%` : ''

				return item
			})
			const tHeader = [
				'发票号码',
				'收款单位编码',
				'收款单位名称',
				'发票类型',
				'内容',
				'发票金额',
				'税率',
				'税额',
				'合同编号',
				'合同名称'
			]

			const filterVal = [
				'fpNo',
				'unitCode',
				'unitName',
				'type',
				'content',
				'amount',
				'rateText',
				'seAmount',
				'contractNo',
				'contractName'
			]

			const dictMap = {}
			const data = dataList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))

			export_json_to_excel({
				header: tHeader,
				data,
				filename: `发票列表-${moment().format('YYYYMMDD')}`
			})
		} else {
			Swall('error', ret.msg)
		}
	}

	onMounted(async () => {
		await query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';

	.delIcon {
		margin: 1% 0 0 0.5%;
		position: absolute;
		cursor: pointer;
	}

	.delIcon:hover {
		color: red;
	}
</style>
