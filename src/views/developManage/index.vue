<template>
	<div class="app-container style-fmt">
		<el-form inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<!-- <el-button type="primary" @click="add">新增</el-button> -->
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData">
			<template #status="scope">
				<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
					scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
				}}</el-tag>
			</template>
			<template #action="scope">
				<el-button size="small" v-if="scope.row.processInstanceId" type="info" @click="toEdit(scope.row)"
					>流程图</el-button
				>
			</template>
		</JKTable>
	</div>
	<ProcessDetail ref="processDetailRef" />
	<el-drawer v-model="drawer" :with-header="false" :size="1100" destroy-on-close @closed="formData = {}">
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

		<ComponentPage :value="formData" :buttonInfo="buttonInfo" ref="ComponentPageRef"></ComponentPage>
	</el-drawer>
</template>

<script setup>
	import developApplyApi from '@/api/info/developApplyApi'
	import ComponentPage from '@/views/flw/customform/developReporting/develop-create.vue'
	import { Swall } from '@/utils/common'
	import { processStatus } from '@/utils/constants'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { ElMessageBox, ElMessage } from 'element-plus'
	const processDetailRef = ref()
	const form = reactive({
		searchKey: ''
	})

	const tableRef = ref()
	const actionType = ref()
	const formData = ref({})
	const Columuns = ref([
		{
			label: '需求申请单号',
			prop: 'sn',
			width: 160
		},
		{
			label: '需求标题',
			prop: 'applyName',
			width: 350
		},
		{
			label: '发起人',
			prop: 'actionUser'
		},
		{
			label: '发起人部门',
			prop: 'applyDept'
		},
		{
			label: '研发人数',
			prop: 'uiNum'
		},
		{
			label: '研发天数',
			prop: 'daysNum'
		},
		// {
		// 	label: '预估成本',
		// 	prop: 'estimagedCost'
		// },
		// {
		// 	label: '实际成本',
		// 	prop: 'actualCost'
		// },
		{
			label: '需求结算类型',
			prop: 'settlementType'
		},
		{
			label: '审批状态',
			prop: 'status',
			width: '90',
			fixed: 'right',
			notExport: true
		},
		{
			label: '操作',
			prop: 'action',
			width: '150',
			align: 'center',
			fixed: 'right',
			notExport: true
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
		return developApplyApi
			.page(
				Object.assign(parameter, {
					...form
				})
			)
			.then((ret) => {
				let res = ret.data
				res.records.forEach((item) => {
					if (!item.settlementType && item.status == processStatus.COMPLETED) {
						item.settlementType = '排期/开发中'
					}
				})
				return res
			})
	}
	const drawer = ref(false)
	const ComponentPageRef = ref(null)

	function add() {
		drawer.value = true
		nextTick(() => {
			actionType.value == ''
			ComponentPageRef.value.isDisabled = false
		})
	}
	async function save() {
		ComponentPageRef.value.getData().then(async (values) => {
			let formData = { ...values }
			if (actionType.value != 'edit') {
				formData.status = '1'
			}
			const ret =
				actionType.value == 'edit' ? await developApplyApi.edit(formData) : await developApplyApi.add(formData)
			if (ret.code == 200) {
				Swall('success', '保存成功')
				drawer.value = false
				tableRef.value.refresh(true)
			}
		})
	}
	const buttonInfo = ref([])
	watch(
		() => actionType.value,
		(newVal, oldVal) => {
			nextTick(() => {
				ComponentPageRef.value.isDisabled = !(newVal == 'edit')
				buttonInfo.value = newVal == 'edit' ? [newVal] : []
			})
		}
	)
	async function toEdit(row) {
		if (row.processInstanceId) {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		} else {
			Swall('warning', '流程id不存在')
		}
	}
	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await developApplyApi.delete([
					{
						id
					}
				])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					tableRef.value.refresh()
				}
			})
			.catch((error) => {})
	}

	onMounted(async () => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
