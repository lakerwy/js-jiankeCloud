<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<template v-if="hasPerm('BILLING_RECORD_SEARCH')">
				<el-form-item>
					<el-input placeholder="请输入关键词" v-model="form.searchKey"></el-input>
				</el-form-item>
				<el-form-item>
					<el-input placeholder="请输入部门" v-model="form.orgName"></el-input>
				</el-form-item>
			</template>

			<el-form-item>
				<el-input placeholder="请输入收款单位关键词" v-model="form.unitName" style="width: 500px" clearable></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" plain @click="toExcel" v-if="hasPerm('BILLING_RECORD_EXPORT')">导出Excel</el-button>
			</el-form-item>

			<div style="float: right">
				<ImportView :mapArry="recordColumns" @toNext="toNext" @toSucess="query" ref="importRef">开始导入</ImportView>
			</div>
		</el-form>

		<el-table
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			class="tableAuto"
			@row-dblclick="(row) => toEdit(row, 'see')"
		>
			<el-table-column v-for="item in Columns" v-bind="item" showOverflowTooltip> </el-table-column>

			<el-table-column label="操作" width="180" fixed="right">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')">查看</el-button>
					<el-button size="small" type="danger" @click="del(scope.row.id)">删除</el-button>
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
	</div>
	<ProcessDetail ref="processDetailRef" />
	<el-drawer v-model="drawer" :with-header="false" :size="1100" destroy-on-close @closed="resetInfo">
		<JkFormArea
			type="work"
			title="项目回款录入申请"
			:sn="formData.sn"
			v-model="actionType"
			@save="save"
			:disabled="actionType == 'see'"
		>
			<h4>本次操作类型 ActionType</h4>
			<jk-form>
				<tr>
					<jk-form-item label="申请人单位" required>
						<el-radio-group v-model="formData.applyUnit" size="small">
							<el-radio label="总部"> </el-radio>
							<el-radio label="分公司"> </el-radio>
							<el-radio label="零星"> </el-radio>
						</el-radio-group>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="申请人" required>
						<el-input placeholder="请填写实际操作人姓名" v-model="formData.applyName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="申请人部门" required>
						<el-input placeholder="请填写实际操作人部门" v-model="formData.orgName"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>回款基本信息 Invoicing Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="收款编号" colWidth="400">
						<el-input placeholder="" v-model="formData.recordSn"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="收款日期" colWidth="400">
						<el-date-picker
							type="date"
							v-model="formData.skDate"
							placeholder="选择日期"
							style="width: 100%"
							value-format="YYYY-MM-DD"
						></el-date-picker>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="收款单位">
						<el-input placeholder="" v-model="formData.unitName"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="收款金额">
						<el-input placeholder="" v-model="formData.amount"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="备注">
						<el-input type="textarea" rows="4" placeholder="" v-model="formData.memo"></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>销售合同</h4>

			<JkDynamicTable v-model="formData.contractList">
				<el-table-column label="销售合同编号" prop="htContractNo" labelClassName="labelRequired">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.htContractNo"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="合同名称" prop="htProjectName" labelClassName="labelRequired">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.htProjectName"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="合同金额" prop="htContractAmount" labelClassName="labelRequired">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.htContractAmount"></el-input>
					</template>
				</el-table-column>
				<el-table-column label="合同甲方" prop="htCounterparty" labelClassName="labelRequired">
					<template #default="scope">
						<el-input placeholder="" v-model="scope.row.htCounterparty"></el-input>
					</template>
				</el-table-column>
			</JkDynamicTable>
		</JkFormArea>
	</el-drawer>
</template>

<script setup>
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import invoiceRefundApi from '@/api/prjPayment/invoiceRefundApi'
	import { recordColumns } from './constant'
	import ImportView from './components/ImportExcel.vue'
	const processDetailRef = ref()
	const importRef = ref()
	const form = reactive({
		searchKey: ''
	})

	const Columns = recordColumns
	async function toNext(v) {
		const ret = await invoiceRefundApi.importRefund({
			importData: v
		})
		if (ret.code == 200) {
			importRef.value.textFmt = `一共导入${ret.data.total}条，其中成功${ret.data.sucCount}条，失败${ret.data.errCount}条,错误信息如下`
			importRef.value.resultList = ret.data.resultList
			importRef.value.current++
		}
	}
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})

	const tableList = ref()
	async function getTableList() {
		const ret = await invoiceRefundApi.page({
			...form,
			size: queryParms.size,
			current: queryParms.page,
			sortField: 'createTime',
			sortOrder: 'DESCEND'
		})

		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => ({
				...v,
				confirmation: v.contractList.length > 0 ? v.contractList.map((v) => v.htContractNo).join(',') : ''
			}))
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	// 抽屉部分
	const actionType = ref('')

	const formData = ref({
		contractList: []
	})
	const drawer = ref(false)
	function add() {
		drawer.value = true
		nextTick(() => {
			actionType.value = ''
		})
	}
	const rules = [
		{
			label: '申请人单位',
			prop: 'applyUnit'
		},
		{
			label: '申请人',
			prop: 'applyName'
		},
		{
			label: '申请人部门',
			prop: 'orgName'
		}
	]
	async function save() {
		try {
			tool.checkRequired(rules, formData.value)
			if (formData.value.contractList && formData.value.contractList.length > 0) {
				for (const item of formData.value.contractList) {
					tool.checkRequired(['htContractNo', 'htProjectName', 'htContractAmount', 'htCounterparty'], item)
				}
			}
			const ret =
				actionType.value == 'edit'
					? await invoiceRefundApi.edit(formData.value)
					: await invoiceRefundApi.add(formData.value)
			if (ret.code == 200) {
				Swall('success', '保存成功')
				drawer.value = false
				query()
			}
		} catch (error) {}
	}

	async function getDetail(id) {
		const ret = await invoiceRefundApi.detail({ id })
		if (ret.code == 200) {
			formData.value = { ...ret.data }
		}
	}
	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await invoiceRefundApi.delete([
					{
						id
					}
				])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch((error) => {})
	}

	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})

		if (hasPerm('BILLING_RECORD_SEARCH')) {
			query()
		} else {
			tableList.value = []
		}
	}
	async function toExcel() {
		let expList
		const tHeader = []
		const filterVal = []
		Columns.map((v) => {
			tHeader.push(v.label)
			filterVal.push(v.prop)
		})
		const ret = await invoiceRefundApi.page({
			...form
			// sortField: 'resignationTime',
			// sortOrder: 'DESCEND'
		})
		expList = ret.data.records
		const dictMap = {}
		let data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	function resetInfo() {
		nextTick(() => {
			formData.value = {
				contractList: []
			}
		})
	}
	async function toEdit(row, type) {
		drawer.value = true
		actionType.value = type
		await getDetail(row.id)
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

	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	onMounted(async () => {
		if (hasPerm('BILLING_RECORD_SEARCH')) {
			query()
		}
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
