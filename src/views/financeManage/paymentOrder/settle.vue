<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input placeholder="请输入关键词" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<!-- <el-button type="primary" @click="add">新增</el-button> -->
				<!-- <el-button type="primary" plain @click="toExcel">导出Excel</el-button> -->
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			:key="Math.random()"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			@row-dblclick="(row) => toEdit(row, 'see')"
			:cell-class-name="addClass"
		>
			<template v-for="(val, key) in Obj">
				<el-table-column :label="val" :prop="key">
					<template #default="scope" v-if="val == '合同名称'">
						<el-tooltip effect="dark" :content="scope.row.zbContractName" placement="bottom">
							{{ scope.row.zbContractName }}
						</el-tooltip>
					</template>
				</el-table-column>
			</template>
			<el-table-column label="流程状态" prop="status">
				<template #default="scope">
					<el-tag
						:type="
							scope.row.status == processStatus.COMPLETED || typeof scope.row.status == 'undefined'
								? 'success'
								: scope.row.status == processStatus.ACTIVE
								? 'warning'
								: 'info'
						"
					>
						{{
							scope.row.status == processStatus.COMPLETED || typeof scope.row.status == 'undefined'
								? '已办结'
								: scope.row.status == processStatus.ACTIVE
								? '审核中'
								: scope.row.status == processStatus.REJECT
								? '已拒绝'
								: scope.row.status == processStatus.REVOKE
								? '已撤回'
								: '已终止'
						}}</el-tag
					>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="180">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
						>查看</el-button
					>
					<!-- <el-button size="small" type="primary" @click="del(scope.row.id)" class="op_button_css">删除</el-button> -->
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
		<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="resetInfo" :destroy-on-close="true">
			<settlePayment :value="subInfo"></settlePayment>
		</el-drawer>
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import settlePaymentApi from '@/api/prjPayment/settle'
	import settlePayment from '@/views/flw/customform/paymentOrder/paymentStatement.vue'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessageBox, ElMessage } from 'element-plus'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'

	// -----------------------检索部分开始--------------------------
	function setAttach(val, refName) {
		subInfo.value[`${refName}`] = val
	}
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const Obj = {
		settleNo: '结算单编号',
		xyContractNo: '合作协议合同编号',
		xyContractName: '合作协议合同名称',
		xyTermLimit: '合作协议合作期限',
		zbContractNo: '合同编号',
		zbContractAmount: '合同金额',
		zbContractName: '合同名称',
		zbSealDate: '合同签订日期',
		zbFilingDate: '合同归档日期'
	}
	function thousandBitSeparator(num) {
		return num ? `${num}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : null
	}
	const actionType = ref()
	const tableList = ref()

	const form = reactive({
		searchKey: ''
	})

	async function getTableList() {
		const ret = await settlePaymentApi.page({
			searchKey: form.searchKey,
			size: queryParms.size,
			current: queryParms.page,
			sortField: 'createTime',
			sortOrder: 'DESCEND'
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.bidDate = v.bidDate && moment(v.bidDate).format('YYYY-MM-DD')
				v.optDate = v.optDate && moment(v.optDate).format('YYYY-MM-DD')
				v.zbContractAmount = thousandBitSeparator(v.zbContractAmount) ? thousandBitSeparator(v.zbContractAmount) : null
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
				const ret = await settlePaymentApi.delete([{ id }])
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

	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		Object.keys(form).forEach((item) => {
			form[item] = ''
		})
		query()
	}
	function toExcel() {
		let expList = tableList.value
		const tHeader = ['巡检部位', '分部分项', '巡检时间', '问题等级', '截止整改时间', '备注']
		const filterVal = ['position', 'items', 'patrolTime', 'level', 'expirationTime', 'memo']
		const dictMap = {}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { processStatus } from '@/utils/constants'

	const processDetailRef = ref()

	async function toEdit(row, type) {
		console.log(row)
		// if (row.status == processStatus.COMPLETED) {
		// 	actionType.value = type
		// 	drawer.value = true
		// 	subInfo.value = row
		// } else {
		if (row.processInstanceId) {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		} else {
			ElMessage.error('发生错误,没有流程id')
		}
		// }
	}
	async function getDetail(id) {
		const ret = await settlePaymentApi.detail({ id })
		if (ret.code == 200) {
			subInfo.value = { ...ret.data }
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
	const subInfo = ref({})
	const drawer = ref(false)
	function add() {
		// resetInfo()
		actionType.value = ''
		drawer.value = true
	}
	async function save() {
		try {
			tool.checkRequired(['position', 'images', 'items', 'patrolTime', 'level', 'expirationTime'], subInfo.value)
		} catch (error) {
			return
		}

		const ret =
			actionType.value == 'edit'
				? await settlePaymentApi.edit(subInfo.value)
				: await settlePaymentApi.add(subInfo.value)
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
			if ((key = 'states')) {
				subInfo.value[key] = '1'
			}
		})
	}

	watch(
		() => subInfo.value.rectifyAttach,
		(newVal, oldVal) => {
			if (newVal && newVal != '') {
				subInfo.value.rectifyStatus = '已整改'
			} else {
				subInfo.value.rectifyStatus = '未整改'
			}
		},
		{ deep: true, immediate: true }
	)

	function addClass({ row, column, rowIndex, columnIndex }) {
		if (columnIndex === 6 || columnIndex === 2) {
			return 'qualificationClass' // 修改的样式
		}
	}

	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';

	.table-layout {
		:deep().el-date-editor {
			width: 100%;
		}
	}
	:deep().qualificationClass {
		.cell {
			white-space: nowrap;
			text-overflow: ellipsis;
		}
	}
</style>
