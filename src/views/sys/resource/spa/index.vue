<template>
	<el-form ref="formRef" name="advanced_search" :model="searchFormState" class="ant-advanced-search-form"  style="padding-top: 12px; padding-left: 12px;">
		<el-row :gutter="24">
			<el-col :span="8">
				<el-form-item label="名称关键词" name="searchKey">
					<el-input v-model="searchFormState.searchKey" placeholder="请输入单页名称关键词" clearable />
				</el-form-item>
			</el-col>
			<el-col :span="8">
				<el-form-item label="类型" name="menuType">
					<el-select v-model="searchFormState.menuType" :options="categoryOptions" placeholder="请选择类型" clearable />
				</el-form-item>
			</el-col>
			<el-col :span="8">
				<el-button type="primary" html-type="submit" @click="table.refresh()">查询</el-button>
				<el-button style="margin: 0 8px" @click="reset">重置</el-button>
			</el-col>
		</el-row>
	</el-form>

	<s-table
		ref="table"
		:columns="columns"
		:data="loadData"
		:alert="options.alert.show"
		bordered
		:row-key="(record) => record.id"
		:tool-config="toolConfig"
		:row-selection="options.rowSelection"
		style="padding-left: 12px;"
	>
		<template #operator class="table-operator">
			<el-space>
				<el-button type="primary" @click="form.onOpen()">
					<template #icon><plus-outlined /></template>
					新增单页
				</el-button>
				<xn-batch-delete :selectedRowKeys="selectedRowKeys" @batchDelete="deleteBatchSpa" />
			</el-space>
		</template>
		<template #bodyCell="{ column, record }">
			<template v-if="column.dataIndex === 'icon'">
				<component :is="record.icon" />
			</template>
			<template v-if="column.dataIndex === 'menuType'">
				<el-tag v-if="record.menuType === 'MENU'"> {{ $TOOL.dictTypeData('MENU_TYPE', record.menuType) }}页 </el-tag>
				<el-tag v-if="record.menuType === 'IFRAME'"> {{ $TOOL.dictTypeData('MENU_TYPE', record.menuType) }}页 </el-tag>
				<el-tag v-if="record.menuType === 'LINK'"> {{ $TOOL.dictTypeData('MENU_TYPE', record.menuType) }}页 </el-tag>
			</template>
			<template v-if="column.dataIndex === 'action'">
				<el-space>
					<a @click="form.onOpen(record)">编辑</a>
					<el-divider direction="vertical" />
					<el-popconfirm :title="$t('user.popconfirmDeleteUser')" placement="top" @confirm="removeSpa(record)">
						<template #reference
							><el-link :underline="false" type="danger">
								{{ $t('common.removeButton') }}
							</el-link></template
						>
					</el-popconfirm>
				</el-space>
			</template>
		</template>
	</s-table>

	<Form ref="form" @successful="table.refresh(true)" />
</template>

<script setup name="sysSpa">
	import spaApi from '@/api/sys/resource/spaApi'
	import tool from '@/utils/tool'
	import Form from './form.vue'
	let searchFormState = reactive({})
	const formRef = ref()
	const table = ref(null)
	let form = ref()
	const toolConfig = { refresh: true, height: true, columnSetting: false, striped: false }
	const columns = [
		{
			title: '单页名称',
			dataIndex: 'title',
			width: 260
		},
		{
			title: '图标',
			dataIndex: 'icon'
		},
		{
			title: '类型',
			dataIndex: 'menuType'
		},
		{
			title: '路由地址',
			dataIndex: 'path',
			ellipsis: true,
			width: 150
		},
		{
			title: '组件',
			dataIndex: 'component',
			ellipsis: true,
			width: 150
		},
		{
			title: '排序',
			dataIndex: 'sortCode',
			sorter: true
		},
		{
			title: '创建时间',
			dataIndex: 'createTime',
			ellipsis: true,
			sorter: true
		},
		{
			title: '操作',
			dataIndex: 'action',
			width: '180px',
			align: 'center',
			scopedSlots: { customRender: 'action' }
		}
	]
	let selectedRowKeys = ref([])
	// 列表选择配置
	const options = {
		alert: {
			show: false,
			clear: () => {
				selectedRowKeys = ref([])
			}
		},
		rowSelection: {
			onChange: (selectedRowKey, selectedRows) => {
				selectedRowKeys.value = selectedRowKey
			}
		}
	}
	const categoryOptions = tool
		.dictList('MENU_TYPE')
		.filter((item) => {
			// 排除
			if (item.value !== 'CATALOG') {
				return item
			}
		})
		.map((item) => {
			return {
				value: item['value'],
				label: item['label'] + '页'
			}
		})
	// 列表数据
	const loadData = (parameter) => {
		return spaApi.spaPage(Object.assign(parameter, searchFormState)).then((res) => {
			return res
		})
	}
	// 重置
	const reset = () => {
		searchFormState.searchKey = ''
		searchFormState.menuType = ''

		table.value.refresh(true)
	}
	// 删除
	const removeSpa = (record) => {
		let params = [
			{
				id: record.id
			}
		]
		spaApi.spaDelete(params).then(() => {
			table.value.refresh(true)
		})
	}
	// 批量删除
	const deleteBatchSpa = (params) => {
		spaApi.spaDelete(params).then(() => {
			table.value.clearRefreshSelected()
		})
	}
</script>

<style scoped></style>
