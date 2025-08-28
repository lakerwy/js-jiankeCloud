<template>
	<JkTableCom
		ref="tableRef"
		:columns="columns"
		:requestApi="capitalApplicationApi.page"
		:handleExcellData="handleExcellData"
		:handlePageData="handlePageData"
		:jkConfig="jkConfig"
		@row-dblclick="(row) => toEdit(row)"
	>
		<template #tableHeader> </template> // 按钮
		<template #optNameHeader="scope">
			{{ scope.column.label }}
		</template>
		<template #optName="scope">
			{{ scope.row.optName }}
		</template>
		<template #items="scope">
			<el-tooltip effect="dark" :content="scope.row.items" placement="top-start" :enterable="false" :hide-after="100">
				<div>
					{{ scope.row.items?.length > 50 ? scope.row.items.slice(1, 50) + '...' : scope.row.items }}
				</div>
			</el-tooltip>
		</template>
		<template #attach="scope">
			<div class="upload">
				<XnNewUpload  :disabled="true" v-model="scope.row.attach"></XnNewUpload >
			</div>
		</template>
		<template #status="scope">
			<el-tag :type="scope.row.status == keyMap.COMPLETED ? 'success' : 'warning'">
				{{ scope.row.status }}
			</el-tag>
		</template>
		<template #operation="scope">
			<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">查看</el-button>
			<el-button
				v-if="scope.row.status == keyMap.COMPLETED"
				size="small"
				type="primary"
				@click="del(scope.row.id)"
				class="op_button_css"
				>删除</el-button
			>
		</template>
		<ProcessDetail ref="processDetailRef" />
	</JkTableCom>
</template>

<script setup>
	import JkTableCom from './JkTable/JKTable.vue'
	import capitalApplicationApi from '@/api/capitalApplication'
	import { ElMessageBox, ElMessage } from 'element-plus'
	import { processStatus } from '@/utils/constants'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import Swal from 'sweetalert'
	const tableRef = ref()
	const processDetailRef = ref()
	const initParam = ref({
		sortOrder: 'DESCEND', //ASCEND
		sortField: 'createTime'
	})
	const keyMap = {
		COMPLETED: '已办结',
		ACTIVE: '审核中',
		REVOKE: '已撤回',
		REJECT: '已拒绝',
		END: '已终止'
	}
	const keyFormat = Object.keys(processStatus).reduce((prev, key) => {
		const newKey = keyMap[key]
		prev[processStatus[key]] = newKey
		return prev
	}, {})
	// 测试数据处理
	const handlePageData = (pageDataRes) => {
		pageDataRes.records = pageDataRes.records.map((item) => {
			const itemCopy = { ...item }
			itemCopy.status = keyFormat[item.status] ? keyFormat[item.status] : '已办结'
			if (!itemCopy.handle) return itemCopy
			itemCopy.handle = itemCopy.handle == '1' ? '调拨' : '购买'
			return itemCopy
		})
		return pageDataRes
	}
	// 测试导出数据处理
	const handleExcellData = (excellData) => {
		const result = excellData.map((item, index) => {
			const itemCopy = { ...item }
			itemCopy.index = index + 1
			return itemCopy
		})
		console.log('excellData', result)
		return result
	}
	const jkConfig = reactive({
		initParam: initParam.value,
		isToExcel: true, // 是否使用导出
		isSearch: true, // 是否使用搜索
		initSearchParam: {},
		isPageable: true // 是否使用分页
	})
	const columns = ref([
		{
			prop: 'index',
			type: 'index',
			label: '序号',
			align: 'center',
			width: 60
		},
		{
			prop: 'optName',
			label: '申请人'
		},
		{
			prop: 'userName',
			width: 75,
			label: '使用人'
		},
		{
			prop: 'orgName',
			label: '使用部门'
		},
		{
			prop: 'type',
			width: 100,
			label: '申购类别'
		},
		{
			prop: 'items',
			label: '申购事项'
		},
		{
			prop: 'attach',
			align: 'center',
			label: '附件',
			notExport: true
		},
		{
			prop: 'handle',
			width: 100,
			label: '申购处理'
		},
		{
			prop: 'totalAmount',
			label: '合计'
		},
		{
			prop: 'createTime',
			label: '申请时间'
		},
		{
			prop: 'status',
			label: '流程状态'
		},
		{
			prop: 'operation',
			width: 180,
			label: '操作',
			// 不对这个进行导出
			notExport: true
		}
	])
	// -----------------------检索部分结束--------------------------
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await capitalApplicationApi.delete([{ id }])
			if (ret.code == 200) {
				await Swal({
					icon: 'success',
					text: '删除成功',
					button: false,
					timer: 1000
				})
				tableRef.value.getTableList()
				// query()
			}
		})
	}
	// 查看流程数据
	const toEdit = (row, type) => {
		if (row.processInstanceId) {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		} else {
			ElMessage.error('发生错误,没有流程id')
		}
	}
</script>

<style lang="scss" scoped>
	:deep(.upload) {
		.upload-Area {
			margin: 0;

			> div > div:first-child > div {
				display: none;
			}
		}
	}
</style>
