<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="toAdd()">新增项目</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			:key="Math.random()"
			@row-dblclick="(row) => toEdit(row, 'see')"
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
		>
			<el-table-column label="项目编码" prop="systemSourceId"></el-table-column>
			<el-table-column label="项目名称" prop="systemSource" show-overflow-tooltip width="500"></el-table-column>
			<el-table-column label="行业分类" prop="industrySort"></el-table-column>
			<el-table-column label="项目类型" prop="projectType"></el-table-column>

			<el-table-column label="状态">
				<template #default="scope">
					<el-tag :type="scope.row.statusType">{{ scope.row.statusText }}</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="创建时间" prop="createdDate"></el-table-column>
			<!-- v-if="usercategory == 'DEPT'" -->
			<el-table-column label="操作" width="300">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>

					<el-button
						v-if="scope.row.systemStatus == 1"
						size="small"
						type="primary"
						@click="toUser(scope.row, 'edit')"
						class="op_button_css"
					>
						设置人员
					</el-button>

					<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css"> 删除 </el-button>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager,jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>

		<!-- 项目管理 -->
		<a-drawer v-model:visible="drawer" :with-header="false" :closable="false" :width="1100" @close="resetInfo">
			<jk-form-area title="项目管理" v-model="actionType" @save="save">
				<el-form ref="serverForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
					<h4>基本信息 Basic Information</h4>
					<jk-form>
						<tr>
							<jk-form-item label="关联立项" required>
								<el-select
									value-key="id"
									placeholder="项目名称"
									clearable
									ref="mySelect"
									remote
									filterable
									:remote-method="getProjectList"
									v-model="formServer.systemSource"
									style="width: 100%"
									@change="setItems"
								>
									<el-option
										v-for="(item, index) in projectList"
										:key="index"
										:label="item.name"
										:value="item"
									></el-option>
								</el-select>
							</jk-form-item>

							<jk-form-item label="项目编码">
								<el-input disabled v-model="formServer.systemSourceId"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="行业分类">
								<el-input placeholder="" clearable v-model="formServer.industrySort"></el-input>
							</jk-form-item>
							<jk-form-item label="项目类型">
								<el-input placeholder="" clearable v-model="formServer.projectType"></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
				</el-form>

				<!-- <el-form label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
					<el-form-item style="margin-bottom: 0px"
						><el-button type="primary" @click="openRoleUserSelector">设置参与人</el-button></el-form-item
					>
					<el-form-item>
						<span v-for="item in userArray" :key="item" style="margin-right: 10px"
							>{{ userDictionary[item]?.name }},</span
						>
					</el-form-item>
				</el-form> -->
			</jk-form-area>
		</a-drawer>

		<!-- 同步人员 -->
		<a-drawer
			v-model:visible="drawerUser"
			:with-header="false"
			:closable="false"
			:width="1100"
			:destroy-on-close="true"
			@close="getRoleList"
		>
			<jk-form-area title="设置人员" v-model="actionType" @save="save">
				<el-form ref="epcUserForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
					<h4>基本信息 Basic Information</h4>
					<jk-form>
						<tr v-for="(u, index) in epcRoles" :key="index">
							<Jk-form-item :label="u.name" colspan="7">
								<JkUserSelect v-model="u.data"></JkUserSelect>
							</Jk-form-item>
						</tr>
					</jk-form>
				</el-form>
			</jk-form-area>
		</a-drawer>

		<!-- 选择职员 -->
		<user-selector-plus
			ref="userselectorPlusRef"
			:org-tree-api="selectorApiFunction.orgTreeApi"
			:user-page-api="selectorApiFunction.userPageApi"
			:checked-user-list-api="selectorApiFunction.checkedUserListApi"
			@onBack="userCallBack"
		/>
	</div>
</template>

<script setup>
	// epc 监理 
	// 测试
	import { ref } from 'vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { getSystemRoles, putUserToEpc } from '@/api/webapp'
	import userRelationApi from '@/api/epc/userRelationApi'
	import projectApi from '@/api/info/projectApi'
	import serverApi from '@/api/epc/serverApi'

	import roleApi from '@/api/sys/roleApi'
	import userCenterApi from '@/api/sys/userCenterApi'
	import userSelectorPlus from '@/components/Selector/userSelectorPlus.vue'
	import { Swall } from '@/utils/common'
	import { processStatus } from '@/utils/constants'
	import tool from '@/utils/tool'
	import moment from 'moment'

	// -----------------------检索部分开始--------------------------
	import { useRoute } from 'vue-router'
	const route = useRoute()
	const curPath = ref('/epcList')

	// 系统类型
	const systemType = ref()
	const typeDict = {
		'/epcList': 'epc',
		'/supervision': 'superv'
	}


	const userInfo = ref(tool.data.get('USER_INFO'))
	const allUserList = tool.data.get('allUserList')
	const userDictionary = tool.data.get('userDictionary')

	const usercategory = userInfo.value.category

	const projectList = ref([])
	const drawer = ref(false)
	const drawerUser = ref(false)

	const formServer = ref({})

	const epcRoles = ref([])

	// 1 创建数据库，2 上传配置文件，3 生成配置文件，4 服务启动
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: ''
	})

	const actionType = ref()
	const tableList = ref()

	async function getTableList() {
		const ret = await serverApi.page({
			systemType: systemType.value,
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		tableList.value = ret.data.records.map((item) => {
			item.createdDate = moment(item.createTime).format('YYYY-MM-DD')

			item.statusText = item.systemStatus == 1 ? '创建成功' : '创建中...'
			item.statusType = item.systemStatus == 1 ? 'success' : 'info'
			return item
		})
		queryParms.total = ret.data.total
	}

	// -----------------------检索部分结束--------------------------
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await serverApi.delete([{ id: id }])
			if (ret.code == 200) {
				Swall('success', '操作成功')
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

	function toAdd() {
		drawer.value = true
		actionType.value = 'add'
		userArray.value = []
		formServer.value = {}
	}
	async function toEdit(row, type) {
		drawer.value = true
		actionType.value = type
		formServer.value = { ...row }
		// 参与人
		userArray.value = row.parter && row.parter.length ? row.parter.split(',') : []
		userArray.value = userArray.value.filter((item) => {
			return item
		})

		// await getDetail(row.id)
	}

	async function toUser(row, type) {
		drawerUser.value = true
		actionType.value = type
		await getListRoleKey(row.id)
		formServer.value = { ...row }
	}
	// 获取项目的设置人员
	async function getListRoleKey(id) {
		const ret = await userRelationApi.getListRoleKey({ id: id })
		if (ret.code == 200) {
			epcRoles.value = epcRoles.value.map((item) => {
				if (ret.data && ret.data[item.roleId]) {
					let roleUsers = ret.data[item.roleId].map((u) => {
						u.id = u.userId
						u.name = userDictionary[u.userId]?.name
						u.account = u.userAccount
						return u
					})
					item.data = roleUsers
				}

				return item
			})
		}
	}

	async function getDetail(id) {
		const ret = await serverApi.detail({ id })
		if (ret.code == 200) {
			formServer.value = { ...ret.data }
		}
	}

	const userArray = ref([])
	// 打开用户选择器
	const userselectorPlusRef = ref()
	const recordCacheData = ref({
		id: '1570687866138206209',
		orgId: '1543842934270394368'
	})
	const openRoleUserSelector = (record) => {
		// 打开人员选择器的时候，缓存一个记录数据

		// 查询接口，查到这个角色是多少个用户都有它
		userselectorPlusRef.value.showUserPlusModal(userArray.value)
	}
	// 人员选择器回调
	const userCallBack = (value) => {
		const param = {
			id: recordCacheData.value.id,
			grantInfoList: value.map((item) => {
				return item.id
			})
		}
		userArray.value = param.grantInfoList
	}
	// 传递设计器需要的API
	const selectorApiFunction = {
		orgTreeApi: (param) => {
			return roleApi.roleOrgTreeSelector(param).then((data) => {
				let dataTree = data.filter((item) => item.name != '合作伙伴')
				return Promise.resolve(dataTree)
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
	// 保存

	async function save() {
		// 系统服务
		if (drawer.value) {
			let data = { ...formServer.value }
			data.systemType = systemType.value
			if (userArray.value && userArray.value.length) {
				data.parter = userArray.value.join(',')
			}
			const ret = actionType.value == 'edit' ? await serverApi.edit(data) : await serverApi.add(data)
			if (ret.code == 200) {
				Swall('success', '服务创建中...')
				resetInfo()
			} else {
				Swall('error', ret.msg)
			}
		}

		// 同步人员
		if (drawerUser.value) {
			let roleUsers = epcRoles.value.filter((item) => {
				return item.data.length
			})
			let userList = []
			roleUsers.forEach((roleItem) => {
				roleItem.data.forEach((userItem) => {
					userList.push({
						roleId: roleItem.id,
						userId: userItem.id,
						userName: userItem.name,
						account: userItem.account
					})
				})
			})

			let data = {
				id: formServer.value.id,
				syncUsers: userList
			}

			const ret = await userRelationApi.syncUser(data)
			if (ret.code == 200) {
				Swall('success', '人员同步中...')
				drawerUser.value = false
				query()
				// resetInfo()
			} else {
				Swall('error', ret.msg)
			}
		}
	}
	async function query() {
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

	async function resetInfo() {
		userArray.value = []
		formServer.value = {}
		drawer.value = false
		drawerUser.value = false

		await getTableList()
	}

	// 角色列表
	async function getRoleList() {
		const ret = await getSystemRoles({
			systemType: systemType.value,
		})

		if (ret.code == 200) {
			epcRoles.value = ret.data.map((item) => {
				item.id = item.roleId
				item.name = item.roleName
				item.data = []

				return item
			})
		}
	}
	// 项目列表
	async function getProjectList(query) {
		const ret = await projectApi.page({
			current: 1,
			size: 20,
			searchKey: query
		})
		if (ret.code == 200) {
			projectList.value = ret.data.records
				.filter((v) => v.status == processStatus.COMPLETED)
				.map((item) => {
					return item
				})
		}
	}
	function setItems(item) {
		formServer.value.systemSourceId = item.sn
		formServer.value.systemSource = item.name
		formServer.value.industrySort = item.industryClassification
		formServer.value.projectType = item.type
	}
	provide('resetInfo', resetInfo)
	onMounted(async () => {
		curPath.value = route.path
		systemType.value = typeDict[curPath.value] || undefined
		await getRoleList()
		await query()
		await getProjectList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
