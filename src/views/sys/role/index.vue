<template>
	<el-row style="margin-top: 12px">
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
							<el-input v-model="searchFormState.searchKey" placeholder="请输入角色名称关键词"></el-input>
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
				@resizeColumn="handleResizeColumn"
			>
				<template #operator class="table-operator">
					<el-space>
						<el-button type="primary" @click="form.onOpen(undefined, searchFormState.category, searchFormState.orgId)">
							<template #icon><plus-outlined /></template>
							新增角色
						</el-button>
						<xn-batch-delete :selectedRowKeys="selectedRowKeys" @batchDelete="deleteBatchRole" />
					</el-space>
				</template>
				<template #bodyCell="{ column, record }">
					<template v-if="column.dataIndex === 'category'">
						{{ $TOOL.dictTypeData('ROLE_CATEGORY', record.category) }}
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
						<el-divider direction="vertical" />
						<el-dropdown style="margin-top: 6px">
							<el-link :underline="false" type="primary" class="">
								授权
								<DownOutlined />
							</el-link>
							<template #dropdown>
								<el-dropdown-menu>
									<el-dropdown-item @click="GrantResourceForm.onOpen(record)"> <div>授权资源</div></el-dropdown-item>
									<el-dropdown-item @click="GrantMobileResourceForm.onOpen(record)">
										<div>授权移动端资源</div></el-dropdown-item
									>
									<el-dropdown-item @click="GrantPermissionForm.onOpen(record)"> <div>授权权限</div></el-dropdown-item>
									<el-dropdown-item @click="openRoleUserSelector(record)"> <div>授权用户</div></el-dropdown-item>
								</el-dropdown-menu>
							</template>
						</el-dropdown>
					</template>
				</template>
			</s-table>
		</el-col>
	</el-row>
	<grantResourceForm ref="GrantResourceForm" @successful="table.refresh(true)" />
	<grantMobileResourceForm ref="GrantMobileResourceForm" @successful="table.refresh(true)" />
	<grantPermissionForm ref="GrantPermissionForm" @successful="table.refresh(true)" />
	<Form ref="form" @successful="table.refresh(true)" />
	<user-selector-plus
		ref="userselectorPlusRef"
		:org-tree-api="selectorApiFunction.orgTreeApi"
		:user-page-api="selectorApiFunction.userPageApi"
		:checked-user-list-api="selectorApiFunction.checkedUserListApi"
		@onBack="userCallBack"
	/>
</template>

<script setup name="sysRole">
	import { Empty } from 'ant-design-vue'
	import roleApi from '@/api/sys/roleApi'
	import orgApi from '@/api/sys/orgApi'
	import userCenterApi from '@/api/sys/userCenterApi'
	import grantResourceForm from './grantResourceForm.vue'
	import grantMobileResourceForm from './grantMobileResourceForm.vue'
	import grantPermissionForm from './grantPermissionForm.vue'
	import userSelectorPlus from '@/components/Selector/userSelectorPlus.vue'
	import Form from './form.vue'

	const columns = [
		{
			title: '角色名称',
			dataIndex: 'name',
			resizable: true,
			width: 150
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
			width: '200px'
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
	const table = ref()
	const form = ref()
	const GrantResourceForm = ref()
	const GrantMobileResourceForm = ref()
	const GrantPermissionForm = ref()
	const userselectorPlusRef = ref()
	const searchFormRef = ref()
	let searchFormState = reactive({})
	// 默认展开的节点
	let defaultExpandedKeys = ref([])
	const treeData = ref([])
	// 替换treeNode 中 title,key,children
	const treeFieldNames = { children: 'children', label: 'name', id: 'id' }
	const cardLoading = ref(true)
	// 记录数据
	const recordCacheData = ref({})

	// 表格查询 返回 Promise 对象
	const loadData = (parameter) => {
		let param = Object.assign(parameter, searchFormState)
		return roleApi.rolePage(param).then((res) => {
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
			// 树中插入全局角色类型
			const globalRoleType = [
				{
					id: 'GLOBAL',
					parentId: '-1',
					name: '全局'
				}
			]
			treeData.value = globalRoleType.concat(res)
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
		console.log('selectedKeys', selectedKeys)
		if (selectedKeys?.id) {
			if (selectedKeys?.id === 'GLOBAL') {
				searchFormState.category = selectedKeys?.id
				delete searchFormState.orgId
			} else {
				searchFormState.orgId = selectedKeys?.id
				delete searchFormState.category
			}
		} else {
			delete searchFormState.category
			delete searchFormState.orgId
		}
		table.value.refresh(true)
	}
	// 可伸缩列
	const handleResizeColumn = (w, col) => {
		col.width = w
	}
	// 删除
	const removeOrg = (record) => {
		let params = [
			{
				id: record.id
			}
		]
		roleApi.roleDelete(params).then(() => {
			table.value.refresh(true)
		})
	}
	// 批量删除
	const deleteBatchRole = (params) => {
		roleApi.roleDelete(params).then(() => {
			table.value.clearRefreshSelected()
		})
	}
	// 打开用户选择器
	const openRoleUserSelector = (record) => {
		// 打开人员选择器的时候，缓存一个记录数据
		recordCacheData.value = record
		// 查询接口，查到这个角色是多少个用户都有它
		const param = {
			id: record.id
		}
		console.log('record', record)
		roleApi.roleOwnUser(param).then((data) => {
			console.log('data', data)
			userselectorPlusRef.value.showUserPlusModal(data)
		})
	}
	// 人员选择器回调
	const userCallBack = (value) => {
		const param = {
			id: recordCacheData.value.id,
			grantInfoList: value.map((item) => {
				return item.id
			})
		}
		roleApi.roleGrantUser(param).then(() => {})
	}
	// 传递设计器需要的API
	const selectorApiFunction = {
		orgTreeApi: (param) => {
			return roleApi.roleOrgTreeSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		},
		userPageApi: (param) => {
			return roleApi.roleUserSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		},
		checkedUserListApi: (param) => {
			return userCenterApi.userCenterGetUserListByIdList(param).then((data) => {
				return Promise.resolve(data)
			})
		}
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
