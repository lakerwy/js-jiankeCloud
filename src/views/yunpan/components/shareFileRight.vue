<template>
	<a-modal
		v-model:visible="visible"
		:width="1500"
		:mask-closable="false"
		:destroy-on-close="true"
		@ok="handleOk"
		@cancel="handleClose"
	>
		<!-- <template #title>
			<div v-if="type == 'permission'">
				<a-button @click="toggleSelector('user')">用户选择</a-button>
				<a-button @click="toggleSelector('org')">机构选择</a-button>
			</div>
		</template> -->
		<a-row :gutter="10">
			<a-col :span="10">
				<userSelector
					ref="userselectorPlusRef"
					v-if="isUserSelector"
					:org-tree-api="selectorApiFunction.orgTreeApi"
					:user-page-api="selectorApiFunction.userPageApi"
					:checked-user-list-api="selectorApiFunction.checkedUserListApi"
					:setType="type"
					@getCallBack="getCallBack"
					@getAllCallBack="getAllCallBack"
				></userSelector>
			</a-col>
			<a-col :span="14">
				<div class="user-table">
					<a-table
						sticky
						:scroll="{ x: 150 }"
						ref="selectedTable"
						size="small"
						:columns="selectedCommons"
						:data-source="selectedData"
						:expand-row-by-click="true"
						bordered
					>
						<template #title>
							<span>已选择: {{ selectedData.length }}</span>
							<div style="float: right">
								<a-button type="dashed" danger size="small" @click="delAllRecord">全部移除</a-button>
							</div>
						</template>
						<template #bodyCell="{ column, record, index }">
							<template v-if="column.dataIndex === 'action'">
								<a-button type="dashed" danger size="small" @click="delRecord(record)">移除</a-button>
							</template>
							<template v-if="column.dataIndex == 'permission' && (type == 'permission' || type == 'together')">
								<!-- <a-select
									v-model:value="selectedData[index].permission"
									mode="multiple"
									style="width: 200px"
									:options="options"
								></a-select> -->
							</template>
							<template v-if="column.dataIndex == 'permission' && type == 'manager'"> 管理员 </template>
							<template v-else>
								<template v-if="column.type === 'permission'">
									{{ column.label }}
								</template>
							</template>
						</template>
					</a-table>
					<!-- <div class="selectTable">
						<div>
							<span>已选择: {{ selectedData.length }}</span>
							<div style="float: right">
								<a-button type="dashed" danger size="small" @click="delAllRecord">全部移除</a-button>
							</div>
						</div>
						<el-table :data="selectedData">
							<el-table-column label="操作" width="75">
								<template #default="scoped">
									<a-button type="dashed" danger size="small" @click="delRecord(scoped.row)">移除</a-button>
								</template>
							</el-table-column>

							<el-table-column prop="name" label="姓名" width="90" />
							<el-table-column label="Address Info">
								<el-table-column prop="state" label="State" width="120" />
								<el-table-column prop="city" label="City" width="120" />
								<el-table-column prop="address" label="Address" />
								<el-table-column prop="zip" label="Zip" width="120" />
							</el-table-column>
						</el-table>
					</div> -->
				</div>
			</a-col>
		</a-row>
	</a-modal>
</template>

<script setup>
	import { Swall } from '@/utils/common'
	import { message } from 'ant-design-vue'
	import roleApi from '@/api/sys/roleApi'
	import { remove, isEmpty } from 'lodash-es'
	import userCenterApi from '@/api/sys/userCenterApi'
	import userSelector from './components/userSelector.vue'
	import modelApi from '@/api/flw/modelApi'
	import orgSelector from './components/orgSelector.vue'
	import fileRight from '@/api/yun/fileRight.js'
	import {
		getPermission,
		permissionTableAttributeName,
		permissionTableAttributeTableName,
		arrSetPermessionCode,
		permissionCodeSetBinary
	} from './hooks/permission.js'
	import tool from '@/utils/tool'
	const emit = defineEmits(['getSelectorRight'])
	//定义 传参
	const props = defineProps(['selfFlag', 'isRoot'])
	const isRoot = props.isRoot || true
	// 弹窗是否打开
	const visible = ref(false)
	const userselectorPlusRef = ref(null)
	const orgSelectorPlusRef = ref(null)
	// 切换选择器
	const isUserSelector = ref(true)
	//权限列表
	const options = ref()

	const type = ref('permission')

	// 选中表格的表格common
	const selectedCommons = [
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: 80
		},
		{
			title: '用户名',
			align: 'center',
			dataIndex: 'name',
			width: 60,
			ellipsis: true
		},
		// {
		// 	title: '权限',
		// 	align: 'center',
		// 	dataIndex: 'permission',
		// 	ellipsis: true
		// },
		...permissionTableAttributeTableName(type.value)
	]
	//用户字典
	const userDictionary = JSON.parse(window.localStorage.getItem('userDictionary'))
	// 选中的数据
	const selectedData = ref([])
	const userFileId = ref(0)
	// 打开弹框
	const openSelectorRight = async (rowData, v) => {
		type.value = v
		visible.value = true
		// 处理文件,用户权限
		switch (v) {
			case 'permission':
				let path = rowData.filePath
				userFileId.value = rowData.id
				if (path != '/') {
					console.log('!/')

					const userRightRes = await fileRight.rightDetail({ userFileId: userFileId.value })
					if (userRightRes.code !== 200) return console.error('获取当前文件,所有用户的权限失败(fileRight.detail)')
					// 将当前文件的所有有权限的用户赋值selectedData,回显
					if (!selectedData?.value) return console.error('selectedData.value没有设置')
					if (userRightRes.data && userRightRes.data.length >= 1) {
						const arr = userRightRes.data.map((item) => {
							return {
								userId: item.userId,
								objectId: item.userId,
								name: item.userName,
								objType: item.objType,
								rightValue: permissionCodeSetBinary(item.rightValue),
								permission: permissionCodeSetBinary(item.rightValue)
							}
						})
						selectedData.value.push(...arr)
					}
				} else if (path == '/') {
					console.log('/')

					const userRightRes = await fileRight.getDetail({ userFileId: userFileId.value })
					if (userRightRes.data && userRightRes.data.length >= 1) {
						const arr = userRightRes.data.map((item) => {
							return {
								userId: item.objectId,
								objectId: item.objectId,
								name: item.objName,
								objType: item.objType,
								rightValue: permissionCodeSetBinary(item.rightValue),
								permission: permissionCodeSetBinary(item.rightValue)
							}
						})
						selectedData.value.push(...arr)
					}
				}
				break
			case 'manager':
				userFileId.value = rowData.id

				rowData.fileManager?.split(',').forEach((item) => {
					let pre = userDictionary[item]
					if (pre) {
						selectedData.value.push({
							userId: item,
							name: pre.name
						})
					}
				})

				break
			case 'together':
				options.value = permissionTableAttributeName('together')
				break
		}
		options.value = permissionTableAttributeName(v)
	}
	// 切换选择器
	const toggleSelector = (type) => {
		switch (type) {
			case 'user':
				isUserSelector.value = true
				break
			case 'org':
				isUserSelector.value = false
				break
			default:
				break
		}
	}
	// 添加数据
	const getCallBack = (data, type) => {
		console.log('data', data)
		let res = selectedData.value.filter((item) => item.objectId == data.id)
		console.log(res)

		if (res.length >= 1) {
			Swall('error', '只能添加一次')
			return
		}
		switch (type) {
			case 'orgTree':
				console.log('org')
				selectedData.value.push({
					objectId: data.id,
					name: data.name,
					objType: 2
				})
				break
			case 'userTree':
				selectedData.value.push({
					objectId: data.id,
					userId: data.id,
					name: data.name,
					// objType: 1 是用户
					objType: 1
				})

				break

			default:
				break
		}

		console.log(selectedData.value)

		// const selectedRecord = selectedData.value.filter((item) => item.id === data.id)
		// if (selectedRecord.length === 0) {
		// } else {
		// 	message.warning('该记录已存在')
		// }
	}
	const getAllCallBack = (allData) => {
		if (!allData) return
		let newArray = selectedData.value.concat(allData)
		let list = []
		for (let item1 of newArray) {
			let flag = true
			for (let item2 of list) {
				if (item1.id === item2.id) {
					flag = false
				}
			}
			if (flag) {
				list.push(item1)
			}
		}
		selectedData.value = list
	}
	const selectorApiFunction = {
		orgTreeApi: (param) => {
			return roleApi.roleOrgTreeSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		},
		orgPageApi: (param) => {
			return modelApi.modelOrgListSelector(param).then((data) => {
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
		},
		checkedOrgListApi: (param) => {
			return userCenterApi.userCenterGetOrgListByIdList(param).then((data) => {
				return Promise.resolve(data)
			})
		}
	}

	const delAllRecord = () => {
		selectedData.value = []
	}
	const delRecord = (record) => {
		console.log(record)
		console.log('selectedData.value', selectedData.value)
		remove(selectedData.value, (item) => item.objectId == record.objectId)
	}
	const handleOk = () => {
		const handleData = []
		switch (type.value) {
			case 'permission':
				selectedData.value.forEach((item) => {
					let obj = {
						objectId: item.objectId ? item.objectId : item.userId,
						// name: item.name,
						// account: item.account,
						// orgId: item.orgId,
						// orgName: item.orgName,
						rightValue: arrSetPermessionCode(item.permission)
					}

					handleData.push(obj)
				})
				const param = {
					userFileId: userFileId.value,
					objectRightList: handleData
				}
				fileRight.setConfig(param).then((item) => {
					if (item.code == 200) {
						Swall('success', '设置成功')
					}
					emit('getSelectorRight', selectedData.value)
				})

				break
			case 'manager':
				selectedData.value.forEach((item) => {
					handleData.push(item.userId)
				})

				const params = {
					userFileId: userFileId.value,
					fileManager: handleData.join(',')
				}
				fileRight.setManager(params).then((item) => {
					console.log(item)
					if (item.code == 200) {
						Swall('success', '设置成功')
						emit('getSelectorRight', { handleData, type: type.value })
					}
				})

				break
			case 'together':
				selectedData.value.forEach((item) => {
					handleData.push({
						objectId: item.userId,
						rightValue: arrSetPermessionCode(item.permission),
						name: item.name
					})
				})
				emit('getSelectorRight', { handleData, type: type.value })
				break
		}

		handleClose()
	}
	const handleClose = () => {
		selectedData.value = []
		visible.value = false
	}
	defineExpose({
		openSelectorRight
	})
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

	:deep(.ant-select-multiple) {
		width: 100% !important;
	}
</style>
