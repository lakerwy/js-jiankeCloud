<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData">
			<el-table-column label="序号" type="index" align="center" width="60"> </el-table-column>
			<el-table-column label="审批状态" width="90" fixed="right">
				<template #default="scope">
					<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
						scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
					}}</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="200" fixed="right">
				<template #default="scope">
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
		</JKTable>
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import moment from 'moment'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import contractApi from '@/api/info/contractApi'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import { processStatus } from '@/utils/constants'

	const form = reactive({
		searchKey: ''
	})

	const tableRef = ref()
	const actionType = ref()
	const formData = ref({})
	const Columuns = ref([
		{
			label: '开票申请编号',
			prop: 'sn',
			width: 140
		},
		{
			label: '项目对接人',
			prop: 'prjContact',
			width: 140
		},
		{
			label: '立项主体',
			prop: 'prjSubject',
			width: 140
		},
		{
			label: '招标人',
			prop: 'bidder',
			width: 140
		},
		{
			label: '招标联系人',
			prop: 'biddContact',
			width: 140
		},
		{
			label: '招标联系人电话',
			prop: 'biddUnitContactPhone',
			width: 140
		},
		{
			label: '招标代理机构',
			prop: 'biddUnit',
			width: 140
		},
		{
			label: '代理联系人',
			prop: 'biddUnitContact',
			width: 140
		},
		{
			label: '代理联系人电话',
			prop: 'biddUnitContactPhone',
			width: 140
		},
		{
			label: '项目名称',
			prop: 'prjName',
			width: 140
		},
		{
			label: '项目内容',
			prop: 'prjContent',
			width: 140
		}
	])
	// -----------------------检索部分结束--------------------------

	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.refresh()
	}
	function loadData(parameter) {
		return contractApi
			.page(
				Object.assign(parameter, {
					...form
				})
			)
			.then((ret) => {
				let res = ret.data
				// res.records.forEach((item) => {
				// 	item.differenceTotal = (item.saleCostTotal - item.costBillTotal).toFixed(2)
				// })
				return res
			})
	}
	const processDetailRef = ref()
	async function toEdit(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}
	async function getDetail(id) {
		const ret = await contractApi.detail({
			id
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
			})
		}
	}

	onMounted(async () => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
