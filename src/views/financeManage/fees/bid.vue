<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词" clearable></el-input>
			</el-form-item>

			<el-form-item label="">
				<el-select placeholder="资金支付类型" clearable filterable v-model="form.paymentType">
					<el-option label="公司垫付" value="公司垫付"></el-option>
					<el-option label="代收代付" value="代收代付"></el-option>
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-date-picker
					type="date"
					v-model="form.applyDate"
					placeholder="申请时间"
					class="time-picker"
					style="width: 100%"
					value-format="YYYY-MM-DD"
				></el-date-picker>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>

				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData" :isSerial="false">
			<el-table-column label="审批状态" fixed="right" width="100">
				<template #default="scope">
					<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
						scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
					}}</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="本单据已冲账合计" prop="expAmount" fixed="right"></el-table-column>
			<el-table-column label="本单据未冲账合计" prop="noExpAmount" fixed="right"></el-table-column>
			<el-table-column fixed="right" label="操作" width="80">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toFlow(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>
				</template>
			</el-table-column>
		</JKTable>

		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import { ElMessage, ElMessageBox } from 'element-plus'

	import bidFeeApi from '@/api/finance/bidFeeApi'
	import { Swall } from '@/utils/common'
	import { timeFmt, timeFmtEnd } from '@/utils'
	import tool from '@/utils/tool'
	import _ from 'lodash'
	import moment from 'moment'
	import { processStatus } from '@/utils/constants'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'

	import { useRoute } from 'vue-router'
	const route = useRoute()

	// -----------------------检索部分开始--------------------------
	const userInfo = ref(tool.data.get('USER_INFO'))
	const drawer = ref(false)
	const tableRef = ref()
	const total = ref(1)
	const formData = ref({})
	const Columuns = ref([
		{
			label: '流水号',
			prop: 'sn'
		},
		{
			label: '申请单位',
			prop: 'applyUnit'
		},
		{
			label: '部门',
			prop: 'dept'
		},

		{
			label: '合作方负责人',
			prop: 'leader'
		},
		{
			label: '项目名称',
			prop: 'projectName',
			width: 300
		},
		{
			label: '资金支付类型',
			prop: 'paymentType'
		},
		{
			label: '费用类型',
			prop: 'feeType'
		},
		{
			label: '支付金额',
			prop: 'payAmount'
		},
		{
			label: '申请时间',
			prop: 'applyDate',
			width: 160
		}
	])

	const form = ref({
		searchKey: '',
		paymentType: '',
		applyDate: ''
	})

	const actionType = ref()

	// table 数据

	async function loadData(parameter) {
		let data = {
			searchKey: form.value.searchKey || undefined,
			applyDate: form.value.applyDate || undefined,
			paymentType: form.value.paymentType || undefined
		}

		return bidFeeApi
			.page(
				Object.assign(parameter, {
					...data
				})
			)
			.then((ret) => {
				let res = ret.data

				total.value = ret.data.length
				res.records.forEach((item) => {
					item.returnText = moment(item.returnDate).format('YYYY-MM-DD')
					return item
				})

				return res
			})
	}

	// -----------------------检索部分结束--------------------------

	async function save() {}
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {})
	}
	function reset() {
		form.value = {
			keyWord: '',
			paymentType: '',
			applyDate: ''
		}
		tableRef.value.refresh()
	}

	function toAdd() {
		drawer.value = true
		actionType.value = 'add'

		formData.value = {}
	}

	const processDetailRef = ref()
	async function toFlow(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}

	async function toEdit(row, type) {
		drawer.value = true
		formData.value = row
		actionType.value = 'see'
	}

	async function resetInfo() {
		formData.value = {}

		drawer.value = false
	}

	onMounted(async () => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
