<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<!-- <el-button type="primary" @click="add">新增</el-button> -->
				<!-- <el-button type="primary" plain @click="toExcel">导出Excel</el-button> -->
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="tableList" border @row-dblclick="(row) => toEdit(row, 'see')">
			<el-table-column label="SN" prop="sn" show-overflow-tooltip></el-table-column>
			<el-table-column label="客户名称" prop="customerName" show-overflow-tooltip></el-table-column>
			<el-table-column label="项目名称" prop="entryName" show-overflow-tooltip></el-table-column>
			<el-table-column label="项目模式" prop="projectMode"></el-table-column>
			<el-table-column label="项目地址" prop="projectAddress"></el-table-column>
			<el-table-column label="归属部门" prop="belongDept"></el-table-column>
			<el-table-column label="信息成功率" prop="successRate"></el-table-column>
			<el-table-column label="经营状态" prop="businessStatus">
				<template #default="scope">
					<el-select
						v-model="scope.row.businessStatus"
						placeholder=""
						@change="changeStatus(scope.row.id, scope.row.businessStatus)"
					>
						<el-option
							v-for="item in businessStatusOptions"
							:key="item.value"
							:label="item.label"
							:value="item.label"
						></el-option>
					</el-select>
				</template>
			</el-table-column>
			<el-table-column label="立项情况" prop="isApproval" />
			<el-table-column label="状态">
				<template #default="scope">
					<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
						scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
					}}</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="180">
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
	</div>
	<el-drawer v-model="drawer" :with-header="false" :size="1100" :destroy-on-close="true" @closed="formData = {}">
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
					v-show="actionType == 'see'"
				>
					编辑</el-button
				>
				<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
			</div>
		</div>
		<ComponentPage :value="formData" ref="ComponentPageRef"></ComponentPage>
	</el-drawer>
	<ProcessDetail ref="processDetailRef" />
</template>

<script setup>
	import { ElMessage, ElMessageBox } from 'element-plus'
	import infoApi from '@/api/info/infoApi'
	import ComponentPage from '@/views/flw/customform/infoReporting/info-create.vue'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'
	import { processStatus } from '@/utils/constants'
	import ProcessDetail from '../flw/process/processDetail.vue'
	import { Swall } from '@/utils/common'
	const businessStatusOptions = ref()
	businessStatusOptions.value = tool.dictList('BusinessStatus')
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: ''
	})
	const drawer = ref(false)
	const regex = /\[/
	const actionType = ref()
	const tableList = ref()
	const Upload = ref()
	async function getTableList() {
		const ret = await infoApi.page({
			searchKey: form.value.keyWord,
			size: queryParms.size,
			current: queryParms.page
		})
		tableList.value = ret.data.records
		queryParms.total = ret.data.total
	}
	async function changeStatus(id, businessStatus) {
		const ret = await infoApi.updateStatus({ id, businessStatus })
		if (ret.code == 200) {
			await Swal({
				icon: 'success',
				text: '保存成功',
				button: false,
				timer: 1000
			})
			query()
		} else {
			Swall('error', ret.msg)
			query()
		}
	}
	// -----------------------检索部分结束--------------------------
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await infoApi.delete([{ id }])
			if (ret.code == 200) {
				await Swal({
					icon: 'success',
					text: '操作成功',
					button: false,
					timer: 1000
				})
				query()
			} else {
				Swall('error', ret.msg)
			}
		})
	}
	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		query()
	}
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
	async function toEdit(row, type) {
		if (row.status == processStatus.COMPLETED) {
			drawer.value = true
			actionType.value = type
			await getDetail(row.id)
		} else {
			console.log(row)
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		}
	}

	async function getDetail(id) {
		const ret = await infoApi.detail({ id })
		if (ret.code == 200) {
			formData.value = { ...ret.data }
		}
	}
	async function save() {
		ComponentPageRef.value.getData().then(async (values) => {
			const ret = await infoApi.edit(values)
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

	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
