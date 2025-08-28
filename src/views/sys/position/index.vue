<template>
	<el-row  style="margin-top: 12px;">
		<el-col :span="5">
			<el-tree
				v-if="treeData.length > 0"
				:data="treeData"
				:props="treeFieldNames"
				@node-click="treeSelect"
				default-expand-all
			/>
		</el-col>
		<el-col :span="19">
			<el-form ref="searchFormRef" name="advanced_search" class="ant-advanced-search-form" style="margin-bottom: 10px">
				<el-row :gutter="24">
					<el-col :span="8">
						<el-form-item name="searchKey" label="名称关键词">
							<el-input v-model="searchFormState.searchKey" placeholder="请输入职位名称关键词" />
						</el-form-item>
					</el-col>
					<el-col :span="8">
						<el-button type="primary" @click="table.refresh(true)">
							<template #icon><SearchOutlined /></template>
							查询
						</el-button>
						<el-button class="snowy-buttom-left" @click="reset">
							<template #icon><redo-outlined /></template>
							重置
						</el-button>
					</el-col>
				</el-row>
			</el-form>

			<s-table
				ref="table"
				:columns="columns"
				:data="loadData"
				:expand-row-by-click="true"
				:alert="options.alert.show"
				bordered
				:row-key="(record) => record.id"
				:row-selection="options.rowSelection"
			>
				<template #operator class="table-operator">
					<el-space>
						<el-button type="primary" @click="form.onOpen(undefined, searchFormState.orgId)">
							<template #icon><plus-outlined /></template>
							新增
						</el-button>
						<xn-batch-delete :selectedRowKeys="selectedRowKeys" @batchDelete="deleteBatchPosition" />
					</el-space>
				</template>
				<template #bodyCell="{ column, record }">
					<template v-if="column.dataIndex === 'category'">
						{{ $TOOL.dictTypeData('POSITION_CATEGORY', record.category) }}
					</template>
					<template v-if="column.dataIndex === 'action'">
						<el-link :underline="false" type="primary" @click="form.onOpen(record)">{{
							$t('common.editButton')
						}}</el-link>
						<el-divider direction="vertical" />
						<el-popconfirm title="确定删除此职位？" @confirm="removeOrg(record)">
							<template #reference
								><el-link :underline="false" type="danger">
									{{ $t('common.removeButton') }}
								</el-link></template
							>
						</el-popconfirm>
					</template>
				</template>
			</s-table>
		</el-col>
	</el-row>
	<Form ref="form" @successful="table.refresh(true)" />
</template>

<script setup name="sysPosition">
	import { Empty } from 'ant-design-vue'
	import positionApi from '@/api/sys/positionApi'
	import orgApi from '@/api/sys/orgApi'
	import Form from './form.vue'

	const columns = [
		{
			title: '职位名称',
			dataIndex: 'name'
		},
		{
			title: '分类',
			dataIndex: 'category'
		},
		{
			title: '排序',
			dataIndex: 'sortCode'
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: '150px'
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
	// 定义tableDOM
	const table = ref(null)
	const form = ref()
	const searchFormRef = ref()
	let searchFormState = reactive({})
	// 默认展开的节点
	let defaultExpandedKeys = ref([])
	const treeData = ref([])
	// 替换treeNode 中 title,key,children
	const treeFieldNames = { children: 'children', label: 'name', id: 'id' }
	const cardLoading = ref(true)

	// 表格查询 返回 Promise 对象
	const loadData = (parameter) => {
		return positionApi.positionPage(Object.assign(parameter, searchFormState)).then((res) => {
			return res
		})
	}
	// 重置
	const reset = () => {
		searchFormState.searchKey = ''
		searchFormState.parentId = ''
		table.value.refresh(true)
	}
	// 加载左侧的树
	orgApi.orgTree().then((res) => {
		cardLoading.value = false
		if (res !== null) {
			treeData.value = res
			// 默认展开2级
			treeData.value.forEach((item) => {
				// 因为0的顶级
				if (item.parentId === '0') {
					defaultExpandedKeys.value.push(item.id)
					// 取到下级ID
					if (item.children) {
						item.children.forEach((items) => {
							defaultExpandedKeys.value.push(items.id)
						})
					}
				}
			})
		}
	})
	// 点击树查询
	const treeSelect = (selectedKeys) => {
		if (selectedKeys?.id) {
			searchFormState.orgId = selectedKeys.id
		} else {
			delete searchFormState.orgId
		}
		table.value.refresh(true)
	}
	// 删除
	const removeOrg = (record) => {
		let params = [
			{
				id: record.id
			}
		]
		positionApi.positionDelete(params).then(() => {
			table.value.refresh(true)
		})
	}
	// 批量删除
	const deleteBatchPosition = (params) => {
		positionApi.positionDelete(params).then(() => {
			table.value.clearRefreshSelected()
		})
	}
</script>

<style scoped>
	.cardImp {
		margin-right: 10px;
	}
	.ant-form-item {
		margin-bottom: 0 !important;
	}
	.primaryAdd {
		margin-right: 10px;
	}
	.snowy-buttom-left {
		margin-left: 8px;
	}
</style>
