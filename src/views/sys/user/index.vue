<template>
	<el-row style="margin-top: 12px">
		<el-col :span="5">
			<el-tree
				:expand-on-click-node="false"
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
						<el-form-item name="searchKey" :label="$t('common.searchKey')">
							<el-input v-model="searchFormState.searchKey" :placeholder="$t('user.placeholderNameAndSearchKey')" />
						</el-form-item>
					</el-col>
					<el-col :span="8">
						<el-form-item name="userStatus" :label="$t('user.userStatus')">
							<el-select v-model="searchFormState.userStatus" :placeholder="$t('user.placeholderUserStatus')">
								<el-option
									v-for="item in statusData"
									:key="item.value"
									:value="item.value"
									:label="item.label"
								></el-option>
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :span="8">
						<el-button type="primary" @click="table.refresh(true)">
							<template #icon><SearchOutlined /></template>
							{{ $t('common.searchButton') }}
						</el-button>
						<el-button class="snowy-buttom-left" @click="reset">
							<template #icon><redo-outlined /></template>
							{{ $t('common.resetButton') }}
						</el-button>
					</el-col>
				</el-row>
			</el-form>

			<s-table
				ref="table"
				:columns="columns"
				:data="loadData"
				:expand-row-by-click="true"
				bordered
				:alert="options.alert.show"
				:row-key="(record) => record.id"
				:row-selection="options.rowSelection"
			>
				<template #operator class="table-operator">
					<el-space>
						<el-button type="primary" @click="form.onOpen(undefined, searchFormState.orgId)">
							<template #icon><plus-outlined /></template>
							<span>{{ $t('common.addButton') }}{{ $t('model.user') }}</span>
						</el-button>
						<el-button @click="ImpExpRef.onOpen()">
							<template #icon><import-outlined /></template>
							<span>{{ $t('common.imports') }}</span>
						</el-button>
						<el-button @click="exportBatchUserVerify">
							<template #icon><export-outlined /></template>
							{{ $t('user.batchExportButton') }}
						</el-button>
						<xn-batch-delete
							:buttonName="$t('common.batchRemoveButton')"
							:selectedRowKeys="selectedRowKeys"
							@batchDelete="deleteBatchUser"
						/>
					</el-space>
				</template>
				<template #bodyCell="{ column, record }">
					<template v-if="column.dataIndex === 'avatar'">
						<el-avatar v-if="record.avatar" :src="record.avatar" style="margin-bottom: -5px; margin-top: -5px" />
						<avatar
							v-else
							style="margin-bottom: -5px; margin-top: -5px"
							:name="record.name"
							:background-color="tool.extractColorByName(record.name)"
							color="#fff"
							:inline="true"
							:size="35"
						></avatar>
					</template>
					<template v-if="column.dataIndex === 'gender'">
						{{ $TOOL.dictTypeData('GENDER', record.gender) }}
					</template>
					<template v-if="column.dataIndex == 'status'">
						<el-switch :loading="loading" v-model="record.status" @change="editStatus(record)" />
					</template>
					<template v-if="column.dataIndex === 'action'">
						<el-link :underline="false" type="primary" @click="form.onOpen(record)">{{
							$t('common.editButton')
						}}</el-link>
						<el-divider direction="vertical" />
						<el-popconfirm :title="$t('user.popconfirmDeleteUser')" placement="top" @confirm="removeUser(record)">
							<template #reference
								><el-link :underline="false" type="danger">
									{{ $t('common.removeButton') }}
								</el-link></template
							>
						</el-popconfirm>
						<el-divider direction="vertical" />
						<el-dropdown style="margin-top: 6px">
							<el-link :underline="false" type="primary" class="">
								{{ $t('common.more') }}
								<DownOutlined />
							</el-link>
							<template #dropdown>
								<el-dropdown-menu>
									<!-- <el-dropdown-item>
										<div @click="resetPassword(record)">{{ $t('user.resetPassword') }}</div>
									</el-dropdown-item> -->

									<el-dropdown-item>
										<div @click="setPassword(record)">修改密码</div>
									</el-dropdown-item>
									<el-dropdown-item>
										<div @click="selectRole(record)">{{ $t('user.grantRole') }}</div>
									</el-dropdown-item>
									<el-dropdown-item>
										<div @click="grantResourceFormRef.onOpen(record)">{{ $t('user.grantResource') }}</div>
									</el-dropdown-item>
									<el-dropdown-item>
										<div @click="grantPermissionFormRef.onOpen(record)">{{ $t('user.grantPermission') }}</div>
									</el-dropdown-item>
									<el-dropdown-item>
										<div @click="exportUserInfo(record)">{{ $t('user.exportUserInfo') }}</div>
									</el-dropdown-item>
								</el-dropdown-menu>
							</template>
						</el-dropdown>
					</template>
				</template>
			</s-table>
		</el-col>
	</el-row>
	<Form ref="form" @successful="table.refresh(true)" />
	<role-selector-plus
		ref="RoleSelectorPlus"
		:org-tree-api="selectorApiFunction.orgTreeApi"
		:role-page-api="selectorApiFunction.rolePageApi"
		:checked-role-list-api="selectorApiFunction.checkedRoleListApi"
		@onBack="roleBack"
	/>
	<ImpExp ref="ImpExpRef" />
	<grantResourceForm ref="grantResourceFormRef" @successful="table.refresh(true)" />
	<grantPermissionForm ref="grantPermissionFormRef" @successful="table.refresh(true)" />
</template>

<script setup name="sysUser">
	import { ElMessageBox, ElMessage } from 'element-plus'
	import { message, Empty } from 'ant-design-vue'
	import tool from '@/utils/tool'
	import downloadUtil from '@/utils/downloadUtil'
	import userApi from '@/api/sys/userApi'
	import userCenterApi from '@/api/sys/userCenterApi'
	import roleSelectorPlus from '@/components/Selector/roleSelectorPlus.vue'
	import Form from './form.vue'
	import ImpExp from './impExp.vue'
	import grantResourceForm from './grantResourceForm.vue'
	import grantPermissionForm from './grantPermissionForm.vue'
	import { Swall } from '@/utils/common'

	const columns = [
		{
			title: '头像',
			dataIndex: 'avatar',
			align: 'center',
			width: '80px'
		},
		{
			title: 'id',
			dataIndex: 'id',
			width: '180px'
		},
		{
			title: '账号',
			dataIndex: 'account',
			ellipsis: true
		},
		{
			title: '姓名',
			dataIndex: 'name'
		},
		{
			title: '性别',
			dataIndex: 'genderName',
			width: '50px'
		},
		{
			title: '手机',
			dataIndex: 'phone',
			ellipsis: true
		},
		{
			title: '机构',
			dataIndex: 'orgName',
			ellipsis: true
		},
		{
			title: '职位',
			dataIndex: 'positionName',
			ellipsis: true
		},
		{
			title: '状态',
			dataIndex: 'status',
			width: '80px'
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: '220px'
		}
	]
	const statusData = tool.dictList('COMMON_STATUS')

	const searchFormRef = ref()
	let defaultExpandedKeys = ref([])
	let searchFormState = reactive({})
	const table = ref(null)
	const treeData = ref([])
	const selectedRowKeys = ref([])
	const treeFieldNames = { children: 'children', label: 'name', id: 'id' }
	let form = ref(null)
	let RoleSelectorPlus = ref()
	const selectedRecord = ref({})
	const loading = ref(false)
	const treeLoading = ref(true)
	const ImpExpRef = ref()
	const grantResourceFormRef = ref()
	const grantPermissionFormRef = ref()
	// 表格查询 返回 Promise 对象
	const loadData = (parameter) => {
		return userApi.userPage(Object.assign(parameter, searchFormState)).then((res) => {
			let records = res?.records?.map((item) => {
				item.status = item.userStatus == 'ENABLE'
				return item
			})

			res.records = records

			return res
		})
	}
	// 左侧树查询
	userApi.userOrgTreeSelector().then((res) => {
		treeLoading.value = false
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
	// 列表选择配置
	const options = {
		alert: {
			show: false,
			clear: () => {
				selectedRowKeys.value = ref([])
			}
		},
		rowSelection: {
			onChange: (selectedRowKey, selectedRows) => {
				selectedRowKeys.value = selectedRowKey
			}
		}
	}
	// 重置
	const reset = () => {
		// searchFormRef.value.resetFields()
		searchFormState.searchKey = ''
		searchFormState.parentId = ''
		searchFormState.userStatus = ''
		table.value.refresh(true)
	}
	// 点击树查询
	const treeSelect = (selectedKeys) => {
		if (selectedKeys?.id) {
			searchFormState.orgId = selectedKeys.id
		} else {
			delete searchFormState.orgId
		}
		table.value.refresh(true)
	}
	// 修改状态
	const editStatus = (record) => {
		loading.value = true
		if (record.userStatus === 'ENABLE') {
			userApi
				.userDisableUser(record)
				.then(() => {
					table.value.refresh()
				})
				.finally(() => {
					loading.value = false
				})
		} else {
			userApi
				.userEnableUser(record)
				.then(() => {
					table.value.refresh()
				})
				.finally(() => {
					loading.value = false
				})
		}
	}
	// 删除用户
	const removeUser = (record) => {
		let params = [
			{
				id: record.id
			}
		]
		userApi.userDelete(params).then(() => {
			table.value.refresh()
		})
	}
	// 批量导出校验并加参数
	const exportBatchUserVerify = () => {
		if ((selectedRowKeys.value.length < 1) & !searchFormState.searchKey & !searchFormState.userStatus) {
			message.warning('请输入查询条件或勾选要导出的信息')
		}
		if (selectedRowKeys.value.length > 0) {
			const params = {
				userIds: selectedRowKeys.value
					.map((m) => {
						return m
					})
					.join()
			}
			exportBatchUser(params)
			return
		}
		if (searchFormState.searchKey || searchFormState.userStatus) {
			const params = {
				searchKey: searchFormState.searchKey,
				userStatus: searchFormState.userStatus
			}
			exportBatchUser(params)
		}
	}
	// 批量导出
	const exportBatchUser = (params) => {
		userApi.userExport(params).then((res) => {
			downloadUtil.resultDownload(res)
			table.value.clearSelected()
		})
	}
	// 批量删除
	const deleteBatchUser = (params) => {
		userApi.userDelete(params).then(() => {
			table.value.clearRefreshSelected()
		})
	}
	// 打开角色选择器
	const selectRole = (record) => {
		selectedRecord.value = record
		// 查询到已有角色，并转为ids的格式，给角色选择器
		const param = {
			id: record.id
		}
		userApi.userOwnRole(param).then((data) => {
			RoleSelectorPlus.value.showRolePlusModal(data)
		})
	}
	// 角色选择回调
	const roleBack = (value) => {
		let params = {
			id: selectedRecord.value.id,
			roleIdList: []
		}
		if (value.length > 0) {
			value.forEach((item) => {
				params.roleIdList.push(item.id)
			})
		}
		userApi.grantRole(params).then(() => {})
	}
	// 重置用户密码
	const resetPassword = (record) => {
		ElMessageBox.confirm('确定重置吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(() => {
				userApi.userResetPassword(record).then(() => {})
			})
			.catch((error) => {})
	}

	const setPassword = (record) => {
		ElMessageBox.prompt('请输入新密码', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			inputPattern: /^.{6,20}$/,
			inputErrorMessage: '密码长度为6-20位'
		}).then(({ value }) => {
			if (value == '123456') return Swall('error', '密码不能为123456')

			const params = {
				id: record.id,
				newPassword: value
			}
			userApi.setPassword(params).then(() => {
				Swall('success', '操作成功')
			})
		})
	}
	// 导出用户信息
	const exportUserInfo = (record) => {
		const params = {
			id: record.id
		}
		userApi.userExportUserInfo(params).then((res) => {
			downloadUtil.resultDownload(res)
		})
	}
	// 传递设计器需要的API
	const selectorApiFunction = {
		orgTreeApi: (param) => {
			return userApi.userOrgTreeSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		},
		rolePageApi: (param) => {
			return userApi.userRoleSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		},
		checkedRoleListApi: (param) => {
			return userCenterApi.userCenterGetRoleListByIdList(param).then((data) => {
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
	.snowy-table-avatar {
		margin-top: -10px;
		margin-bottom: -10px;
	}
	.snowy-buttom-left {
		margin-left: 8px;
	}
</style>
