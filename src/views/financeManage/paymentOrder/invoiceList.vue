<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item>
				<el-radio-group v-model="activeName" @change="query">
					<el-radio-button label="cost">成本发票</el-radio-button>
					<el-radio-button label="sale">销售发票</el-radio-button>
				</el-radio-group>
			</el-form-item>

			<el-form-item label="">
				<el-input v-model.trim="form.contractNo" placeholder="请输入合同编号"></el-input>
			</el-form-item>

			<el-form-item v-show="activeName == 'cost'" label="">
				<el-input v-model.trim="form.planNo" placeholder="请输入计划单号"></el-input>
			</el-form-item>

			<el-form-item v-show="activeName == 'sale'" label="">
				<el-input v-model.trim="form.settleNo" placeholder="请输入结算单号"></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="toExcel">导出 Excel</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			@row-dblclick="(row) => toEdit(row, 'see')"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column label="发票号码" prop="fpNo"></el-table-column>
			<el-table-column label="收款单位编码" prop="unitCode"></el-table-column>
			<el-table-column label="收款单位名称" prop="unitName" show-overflow-tooltip width="200"></el-table-column>
			<el-table-column label="发票金额" prop="amount"></el-table-column>
			<el-table-column label="税率" prop="rateText" width="80"></el-table-column>
			<el-table-column label="税额" prop="seAmount"></el-table-column>
			<el-table-column label="合同编号" prop="contractNo"></el-table-column>
			<el-table-column label="合同名称" prop="contractName" show-overflow-tooltip width="200"></el-table-column>
			<el-table-column label="状态" width="100">
				<template #default="scope">
					<el-tag v-if="scope.row.status == 0" type="warning">审核中</el-tag>
					<el-tag v-if="scope.row.status == 1" type="success">已办结</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="操作">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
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

		<el-drawer v-model="drawer" :with-header="false" :size="1100" :destroy-on-close="true" @closed="resetInfo">
			<jk-form-area title="发票信息" v-model="actionType" type="flow" disabled>
				<div flex="main:justify">
					<h4>基本信息 Basic Information</h4>
				</div>
				<jk-form>
					<!-- :labelWidth="'140'" -->
					<tr>
						<jk-form-item label="发票号码">
							<el-input v-model="formData.fpNo"></el-input>
						</jk-form-item>

						<jk-form-item label="收款单位编码">
							<el-input v-model="formData.unitCode"></el-input>
						</jk-form-item>

						<jk-form-item label="收款单位名称" colspan="3">
							<el-input v-model="formData.unitName"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="流水号">
							<el-input v-model="formData.sn"></el-input>
						</jk-form-item>
						<jk-form-item label="发票类型">
							<el-input v-model="formData.type"></el-input>
						</jk-form-item>

						<jk-form-item label="内容" colspan="3">
							<el-input v-model="formData.content"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item :label="activeName == 'cost' ? '发票金额' : '开票金额'">
							<el-input placeholder="" clearable v-model="formData.amount"></el-input>
						</jk-form-item>
						<jk-form-item label="税率">
							<el-input placeholder="" clearable v-model="formData.rateText"></el-input>
						</jk-form-item>
						<jk-form-item label="税额">
							<el-input placeholder="" clearable v-model="formData.seAmount"></el-input>
						</jk-form-item>
						<jk-form-item label="合同金额">
							<el-input placeholder="" clearable v-model="formData.contractAmount"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="合同编号">
							<el-input v-model="formData.contractNo"></el-input>
						</jk-form-item>

						<jk-form-item label="合同名称" colspan="5">
							<el-input v-model="formData.contractName"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</jk-form-area>
		</el-drawer>
	</div>
</template>

<script setup>
	import { ref } from 'vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import paymentApi from '@/api/prjPayment/plan'
	import settleApi from '@/api/prjPayment/settle'
	import { processStatus } from '@/utils/constants'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import { timeFmt } from '@/utils'

	// -----------------------检索部分开始--------------------------

	const userInfo = ref(tool.data.get('USER_INFO'))
	const usercategory = userInfo.value.category
	const alldeptDictionary = tool.data.get('alldeptDictionary')
	const deptDictionary = tool.data.get('deptDictionary')

	const allUserList = tool.data.get('allUserList')
	const userDictionary = tool.data.get('userDictionary')

	const drawer = ref(false)

	const formData = ref([
		{
			id: ''
		}
	])

	function resetData() {}
	// 成本发票 销售发票
	const activeName = ref('cost')
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		contractNo: '',
		ctmCode: '',
		status: '',
		timeRange: []
	})

	const actionType = ref('see')
	const tableList = ref()

	async function getTableList() {
		let params = {
			contractNo: form.value.contractNo || undefined,
			planNo: form.value.planNo || undefined,
			settleNo: form.value.settleNo || undefined,
			size: queryParms.size,
			current: queryParms.page
		}

		const ret = activeName.value == 'cost' ? await paymentApi.invoicePage(params) : await settleApi.invoicePage(params)
		tableList.value = ret.data.records.map((item) => {
			item.rateText = item.rate ? `${item.rate}%` : ''
			item.amount = activeName.value == 'cost' ? item.fpAmount : item.kpAmount
			item.sn = activeName.value == 'cost' ? item.planNo : item.settleNo
			return item
		})
		queryParms.total = ret.data.total
	}

	// -----------------------检索部分结束--------------------------

	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		query()
	}

	watch(
		() => actionType.value,
		(newVal, oldVal) => {}
	)

	async function toEdit(row, type) {
		drawer.value = true
		actionType.value = type
		console.log('row', row)
		formData.value = row
		// await getDetail(row.id)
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
			resetData()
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

		const ret = activeName.value == 'cost' ? await paymentApi.invoicePage(params) : await settleApi.invoicePage(params)
		if (ret.code === 200) {
			const dataList = ret.data.records.map((item) => {
				item.rateText = item.rate ? `${item.rate}%` : ''
				item.amount = activeName.value == 'cost' ? item.fpAmount : item.kpAmount
				item.sn = activeName.value == 'cost' ? item.planNo : item.settleNo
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
