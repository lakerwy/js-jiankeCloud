<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="请输入关键词" v-model="form.searchKey"></el-input>
			</el-form-item>

			<el-form-item label="合作类型">
				<el-select clearable v-model="form.contractType">
					<el-option value="分公司"></el-option>
					<el-option value="零星"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="合作单位">
				<el-select clearable filterable v-model="form.unitName" value-key="id">
					<el-option v-for="item in deptOptions" :key="item.id" :label="item.name" :value="item.name"></el-option>
				</el-select>
			</el-form-item>

			<el-form-item label="所属区域">
				<el-select v-model="form.region">
					<el-option v-for="item in regionOptions" :key="item.id" :label="item.label" :value="item.label"></el-option>
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="toEdit({}, 'add')">新增</el-button>

				<importExcel :mapInfo="mapObj" @toNext="toNext" @toSucess="query" ref="importRef">导入 Excel</importExcel>
			</el-form-item>
			<br />

			<el-form-item label="登记时间">
				<el-date-picker
					v-model="form.timeRangeCreate"
					type="daterange"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item label="回款时间">
				<el-date-picker
					v-model="form.timeRangeReceive"
					type="daterange"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columns"
			:queryApi="allotLedgerApi.page"
			:queryParms="queryParms"
			hasPage
			hasToExcel
		>
			<template #tableFooter>
				<div id="printArea" style="width: 100%">
					<el-form size="large">
						<JkForm>
							<tr>
								<JkFormItem label="回款累计(元)" labelWidth="200">
									<jk-inputmoney v-model="formData.receiveAmountTotal" :isUnit="true" numberDisabled />
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="管理费累计(元)">
									<jk-inputmoney v-model="formData.manageAmountTotal" :isUnit="true" numberDisabled />
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="回款+管理费总计(元)">
									<jk-inputmoney v-model="formData.receiveAndManageAmountTotal" :isUnit="true" numberDisabled />
								</JkFormItem>
							</tr>
						</JkForm>
					</el-form>
				</div>
			</template>
		</JkNewTable>

		<!-- 新增 start -->
		<ItemEdit ref="refItemEdit" @itemSave="itemSave"></ItemEdit>
	</div>
</template>

<script setup lang="jsx">
	import allotLedgerApi from '@/api/biz/allotLedgerApi'
	import { useTableColumns } from './tableColumns'
	import ItemEdit from './components/ItemEdit.vue'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import { ref } from 'vue'

	const deptOptions = ref(tool.data.get('alldeptDictionary'))
	const regionOptions = tool.dictList('REGION')

	const form = ref({
		searchKey: '',
		timeRange: '',
		timeRangeCreate: [],
		timeRangeReceive: []
	})
	const tableRef = ref()
	const formData = ref({})
	const { Columns } = useTableColumns({
		toEdit
	})

	function query() {
		tableRef.value.getList()
		getCountAmount()
	}

	// 导入 Excel
	const importRef = ref()
	const mapObj = {
		收到时间: 'createTime',
		所属区域: 'region',
		合作单位: 'unitName',
		项目名称: 'projectName',
		合同金额: 'contractAmount',
		累计回款: 'receiveAmountAcc',
		本次回款: 'receiveAmount',
		本次回款时间: 'receiveAmountTime',
		本次管理费: 'manageAmount',
		本次拨付金额: 'payAmount',
		递交行政时间: 'submitXzTime',
		递交财务时间: 'submitCwTime',
		备注: 'memo'
	}
	async function toNext(importList, fieldList) {
		console.log('toNext', {
			importList: importList,
			fieldList: fieldList
		})
		let data = importList?.map((item) => {
			item.createTime = item.createTime?.trim()
			item.receiveAmountTime = item.receiveAmountTime?.trim()
			item.submitXzTime = item.submitXzTime?.trim()
			item.submitCwTime = item.submitCwTime?.trim()

			item.contractAmount = item.contractAmount || 0
			item.receiveAmountAcc = item.receiveAmountAcc || 0
			item.receiveAmount = item.receiveAmount || 0
			item.manageAmount = item.manageAmount || 0
			item.payAmount = item.payAmount || 0
			return item
		})

		const ret = await allotLedgerApi.importData({ importData: data })
		fieldList && fieldList.length > 0

		if (ret.code == 200) {
			Swall('success', '导入成功')
			query()
			importRef.value.current++
		}
	}

	function reset() {
		Object.keys(form.value).forEach((key) => {
			form.value[key] = ''
		})
		nextTick(() => {
			tableRef.value.getList(true)
			getCountAmount()
		})
	}
	async function getCountAmount() {
		let ret = await allotLedgerApi.countAmount(queryParms.value)
		if (ret.code == 200) {
			formData.value = ret.data
		}
	}
	const queryParms = computed(() => {
		let params = {
			...form.value
		}

		params.startCreateTime = timeFmt(params.timeRangeCreate[0])
		params.endCreateTime = timeFmt(params.timeRangeCreate[1])
		params.startReceiveAmountTime = timeFmt(params.timeRangeReceive[0])
		params.endReceiveAmountTime = timeFmt(params.timeRangeReceive[1])
		delete params.timeRangeCreate
		delete params.timeRangeReceive
		return params
	})
	const timeFmt = (time) => {
		if (time) {
			return moment(time).format('YYYY-MM-DD')
		} else {
			return undefined
		}
	}

	const refItemEdit = ref()
	async function toEdit(row, type) {
		console.log('toEdit', {
			row: row,
			type: type
		})
		refItemEdit.value.itemHandle(row, type)
	}

	function itemSave() {
		query()
	}

	// -----------------------检索部分结束--------------------------

	onMounted(() => {
		getCountAmount()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(#printArea .table-container table.table-layout) {
		max-width: 100%;
	}
</style>
