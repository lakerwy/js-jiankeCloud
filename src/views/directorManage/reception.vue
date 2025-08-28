<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default">
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<el-table :data="tableList" border :headerCellStyle="{ backgroundColor: '#f5f5f5' }">
			<el-table-column label="序号" type="index" width="60"> </el-table-column>
			<el-table-column label="来访单位" prop="visitUnit" show-overflow-tooltip> </el-table-column>
			<el-table-column label="接待事由" prop="reasons" show-overflow-tooltip> </el-table-column>
			<el-table-column label="来访日期" prop="visitDate" width="180"> </el-table-column>
			<el-table-column label="申请人" prop="applicant" width="100"> </el-table-column>
			<el-table-column label="申请时间" prop="createTime" width="180"> </el-table-column>
			<el-table-column label="状态" width="100">
				<template #default="scope">
					<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
						scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
					}}</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="80">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row)" class="op_button_css">详情</el-button>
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

		<!-- 查看计划 -->
		<a-drawer
			v-model:visible="drawer"
			:with-header="false"
			:width="1100"
			@close="resetInfo"
			:destroy-on-close="true"
			:closable="false"
		>
			<div style="padding: 10px 0 0 0px">
				<div style="margin-bottom: 10px">
					<el-button type="primary" class="el-icon-circle-check" @click="save('PLAN')" v-if="actionType !== 'see'">
						保存</el-button
					>
					<el-button type="warning" @click="actionType = 'see'" v-if="actionType !== 'see' && actionType !== ''">
						取消</el-button
					>
					<el-button
						type="primary"
						class="el-icon-circle-check"
						@click="actionType = 'edit'"
						v-if="actionType == 'see'"
					>
						编辑</el-button
					>
					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
				</div>
				<viewPage :value="formData" ref="ComponentPageRef"></viewPage>
			</div>
		</a-drawer>

		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import receptionApi from '@/api/xingz/receptionApi'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { ElMessageBox, ElMessage } from 'element-plus'
	import viewPage from '@/views/flw/customform/hrReporting/reception-create.vue'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import { processStatus } from '@/utils/constants'

	// -----------------------检索部分开始--------------------------
	const userInfo = ref(tool.data.get('USER_INFO'))

	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		searchKey: null
	})

	const processDetailRef = ref()
	const actionType = ref('see')
	const tableList = ref()
	async function getTableList() {
		const ret = await receptionApi.page({
			searchKey: form.value.searchKey || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------

	function reset() {
		form.value = {
			searchKey: ''
		}
		query()
	}

	const ComponentPageRef = ref()
	watch(
		() => actionType.value,
		(newVal, oldVal) => {
			nextTick(() => {
				if (ComponentPageRef.value) {
					ComponentPageRef.value.isDisabled = !(newVal == 'edit')
				}
			})
		}
	)

	// 抽屉部分
	const formData = ref({})
	const drawer = ref(false)
	async function toEdit(row) {
		await getDetail(row.id)

		if (row.status == processStatus.COMPLETED) {
			actionType.value = 'see'
			drawer.value = true
		} else {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		}
	}

	async function getDetail(id) {
		const ret = await receptionApi.detail({ id })
		if (ret.code == 200) {
			formData.value = { ...ret.data }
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

	async function save() {
		ComponentPageRef.value.getData().then(async (values) => {
			let formData = { ...values }

			formData.meetResource = formData.meetResource?.[0] ? formData.meetResource.join(',') : null
			formData.meetTime = formData.meetTime?.[0] ? formData.meetTime.join(',') : null

			formData.ourUserList = tool.arrayToObj(formData.ourUserList)
			formData.visitList = tool.arrayToObj(formData.visitList)
			formData.divisionList = tool.arrayToObj(formData.divisionList)

			const ret = await receptionApi.edit(formData)
			if (ret.code == 200) {
				Swall('success', '保存成功')
				drawer.value = false
				query()
			}
		})
	}
	function resetInfo() {
		drawer.value = false
	}
	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
