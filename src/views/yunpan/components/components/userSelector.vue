<template>
	<a-row :gutter="10">
		<a-col :span="12">
			<a-card size="small" :loading="cardLoading" class="selectorTreeDiv" :bordered="true">
				<a-tree v-if="treeData" v-model:expandedKeys="defaultExpandedKeys" :tree-data="treeData">
					<template #title="{ name, id }">
						<div @click="treeSelect(id)">
							<span>
								{{ name }}
							</span>
							<span style="margin-left: 20px" v-if="setType == 'permission'">
								<a-button type="dashed" size="small" @click.stop="addRecord(id, 'orgTree')">添加</a-button>
							</span>
						</div>
					</template>
				</a-tree>
			</a-card>
		</a-col>
		<a-col :span="12">
			<div class="table-operator" style="margin-bottom: 10px">
				<a-form ref="searchFormRef" name="advanced_search" class="ant-advanced-search-form" :model="searchFormState">
					<a-row :gutter="24">
						<a-col :span="12">
							<a-form-item name="searchKey">
								<a-input v-model:value="searchFormState.searchKey" placeholder="请输入用户名" />
							</a-form-item>
						</a-col>
						<a-col :span="12">
							<a-button type="primary" class="primarySele" @click="loadData()"> 查询 </a-button>
							<a-button class="snowy-buttom-left" @click="reset()"> 重置 </a-button>
						</a-col>
					</a-row>
				</a-form>
			</div>
			<div class="user-table">
				<a-table
					ref="table"
					size="small"
					:columns="commons"
					:data-source="tableData"
					:expand-row-by-click="true"
					:loading="pageLoading"
					bordered
					:pagination="false"
				>
					<template #title>
						<span>待选择列表 {{ tableRecordNum }} 条</span>
						<div v-if="!radioModel" style="float: right">
							<a-button type="dashed" size="small" @click="addAllPageRecord">添加当前数据</a-button>
						</div>
					</template>
					<template #bodyCell="{ column, record }">
						<template v-if="column.dataIndex === 'action'">
							<a-button type="dashed" size="small" @click="addRecord(record, 'userTree')">添加</a-button>
						</template>
					</template>
				</a-table>
				<div class="mt-2">
					<a-pagination
						v-if="!isEmpty(tableData)"
						v-model:current="current"
						v-model:page-size="pageSize"
						:total="total"
						size="small"
						showSizeChanger
						@change="paginationChange"
					/>
				</div>
			</div>
		</a-col>
	</a-row>
</template>

<script setup name="userSelectorRight">
	import { remove, isEmpty } from 'lodash-es'
	import { onBeforeUnmount } from 'vue'
	const emit = defineEmits(['getCallBack', 'getAllCallBack'])
	// 主表格common
	const commons = [
		{
			title: '用户名',
			dataIndex: 'name',
			ellipsis: true,
			width: '60'
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: '60'
		}
	]
	// 主表格的ref 名称
	const table = ref()
	const tableRecordNum = ref()
	const searchFormState = ref({})
	const searchFormRef = ref()
	const cardLoading = ref(true)
	const pageLoading = ref(false)
	// 替换treeNode 中 title,key,children
	const treeFieldNames = { children: 'children', title: 'name', key: 'id' }
	// 获取机构树数据
	const treeData = ref()
	//  默认展开二级树的节点id
	const defaultExpandedKeys = ref([])
	const tableData = ref([])
	//定义 传参
	const props = defineProps(['orgTreeApi', 'userPageApi', 'checkedUserListApi', 'selfFlag', 'setType'])
	const setType = props.setType || 'permission'
	const selfFlag = props.selfFlag || false
	// 是否是单选
	const radioModel = props.radioModel || false
	// 分页相关
	const current = ref(0) // 当前页数
	const pageSize = ref(20) // 每页条数
	const total = ref(0) // 数据总数
	// 打开
	onMounted(() => {
		// 加载机构树
		if (props.orgTreeApi) {
			// 获取机构树
			props.orgTreeApi({ selfFlag }).then((data) => {
				cardLoading.value = false
				if (data !== null) {
					treeData.value = data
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
		}
		searchFormState.value.size = pageSize.value
		loadData(false)
	})
	// 查询主表格数据
	const loadData = (type) => {
		pageLoading.value = true
		if (!selfFlag || type) {
			props
				.userPageApi(searchFormState.value)
				.then((data) => {
					current.value = data.current
					total.value = data.total
					// 重置、赋值
					tableData.value = []
					tableRecordNum.value = 0
					tableData.value = data.records
					if (data.records) {
						tableRecordNum.value = data.records.length
					} else {
						tableRecordNum.value = 0
					}
				})
				.finally(() => {
					pageLoading.value = false
				})
		} else {
			pageLoading.value = false
		}
	}
	// pageSize改变回调分页事件
	const paginationChange = (page, pageSize) => {
		searchFormState.value.current = page
		searchFormState.value.size = pageSize
		loadData()
	}
	// 添加记录
	const addRecord = (record, type) => {
		console.log(treeData.value)

		let data
		switch (type) {
			case 'orgTree':
				data = findNodeById(treeData.value, record)
				console.log(data)

				break
			case 'userTree':
				data = tableData.value.filter((v) => v.id == record.id)
				data = data ? data[0] : []
				break

			default:
				break
		}

		emit('getCallBack', data, type)
	}

	//遍历树获取id相等的一项
	function findNodeById(tree, nodeId) {
		for (const node of tree) {
			if (node.id === nodeId) {
				return node // 找到匹配的节点
			}

			if (node.children && node.children.length > 0) {
				const foundNode = findNodeById(node.children, nodeId) // 递归查找子节点
				if (foundNode) {
					console.log(foundNode)

					return foundNode // 如果在子节点中找到匹配的节点，则返回
				}
			}
		}

		return null // 如果未找到匹配的节点，则返回null
	}

	// 添加全部
	const addAllPageRecord = () => {
		emit('getAllCallBack', tableData.value)
	}
	// 点击树查询
	const treeSelect = (selectedKeys) => {
		searchFormState.value.current = 0
		if (selectedKeys.length > 0) {
			searchFormState.value.orgId = selectedKeys.toString()
		} else if (!selfFlag) {
			delete searchFormState.value.orgId
		}
		loadData(true)
	}
	// 重置
	const reset = () => {
		delete searchFormState.value.searchKey
		loadData()
	}
	onBeforeUnmount(() => {
		searchFormState.value = {}
		tableRecordNum.value = 0
		tableData.value = []
		current.value = 0
		pageSize.value = 20
		total.value = 0
	})

	defineExpose()
</script>

<style lang="less" scoped>
	.selectorTreeDiv {
		max-height: 500px;
		overflow: auto;
	}
	.cardTag {
		margin-left: 10px;
	}
	.primarySele {
		margin-right: 10px;
	}
	.ant-form-item {
		margin-bottom: 0 !important;
	}
	.user-table {
		overflow: auto;
		max-height: 450px;
	}
</style>
