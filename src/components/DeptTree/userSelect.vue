<template>
	<el-drawer class="user-select-drawer" :title="title" v-model="visibleEmployee" direction="rtl" size="50%">
		<el-tabs v-model="activeName" @tab-click="handleClick">
			<!-- 成员 -->
			<el-tab-pane label="成员" name="employee" class="tabEmployee">
				<div class="search-container">
					<el-input
						placeholder="请输入成员、角色"
						v-model="searchParam"
						@input="searchUsers"
						@clear="clearParam"
						clearable
					></el-input>
					<el-tree
						v-show="!searchParam"
						:data="deptData"
						node-key="id"
						ref="deptTree"
						:default-expand-all="false"
						:default-expanded-keys="expandKeys"
						@node-click="handleNodeClick"
					>
					</el-tree>
					<!-- 部门 -->
					<div v-if="deptInfoList.length" class="search-title">部门</div>
					<ul class="list-unstyled">
						<li v-for="item in deptInfoList" :key="item.deptId" @click="getDeptUsers(item.deptId)">
							<span class="el-icon-user"></span>{{ item.deptName }}
						</li>
					</ul>
					<div v-if="userInfoList.length" class="search-title">成员</div>
					<ul class="list-unstyled">
						<li v-for="item in userInfoList" :key="item.userId" @click="clickUser(item)">
							<span class="el-icon-user"></span>{{ item.userName }}
						</li>
					</ul>
					<!-- 角色 -->
					<div v-if="roleInfoList.length" class="search-title">角色</div>
					<ul class="list-unstyled">
						<li v-for="item in roleInfoList" :key="item.roleId" @click="getRoleUsers(item.roleId)">
							<span class="el-icon-s-custom"></span>{{ item.roleName }}
						</li>
					</ul>
				</div>

				<div class="user-table">
					<div>
						已选：<el-tag
							class="tagUser"
							v-for="tag in tagUsers"
							:key="tag.userId"
							closable
							@close="tagUserRemove(tag)"
							>{{ tag.userName }}</el-tag
						>
					</div>
					<el-button
						type="primary"
						size="default"
						icon="el-icon-success"
						@click="assignUserAdd"
						style="margin-top: 12px"
						>确定添加</el-button
					>
					<el-table ref="userTable" :data="deptUsers" @selection-change="userSelectionChange">
						<el-table-column type="selection" prop="userId" width="60" />
						<el-table-column label="姓名" prop="userName" />
						<el-table-column label="账号" prop="account" />
						<el-table-column label="工号" prop="jobNumber" />
					</el-table>
				</div>
			</el-tab-pane>

			<!-- 角色 -->
			<el-tab-pane label="角色" name="role" class="tabRole">
				<div class="search-container">
					<ul class="list-unstyled">
						<li v-for="role in roleList" :key="role.roleId" @click="getRoleUsers(role.roleId)">
							<span class="el-icon-s-custom"></span>{{ role.roleName }}
						</li>
					</ul>
				</div>
				<div class="user-table">
					<div>
						已选：<el-tag
							class="tagUser"
							v-for="tag in tagUsers"
							:key="tag.userId"
							closable
							@close="tagUserRemove(tag)"
							>{{ tag.userName }}</el-tag
						>
					</div>
					<el-button
						type="primary"
						size="default"
						icon="el-icon-success"
						@click="assignUserAdd"
						style="margin-top: 12px"
						>确定添加</el-button
					>
					<el-table ref="roleTable" :data="deptUsers" @selection-change="userSelectionChange">
						<el-table-column type="selection" prop="userId" width="60" />
						<el-table-column label="姓名" prop="userName" />
						<el-table-column label="账号" prop="account" />
						<el-table-column label="工号" prop="jobNumber" />
					</el-table>
				</div>
			</el-tab-pane>
		</el-tabs>
	</el-drawer>
</template>

<script>
	import { getDeptZTree } from '@/api/department'
	import { getPageList, getRoleUsers } from '@/api/role'
	import { getDeptUsers, getDeptUserRole } from '@/api/user'

	export default {
		data() {
			return {
				title: '选择人员',
				visibleEmployee: false,
				deptData: [],
				expandKeys: [],
				deptInfoList: [],
				userInfoList: [],
				roleInfoList: [],
				roleList: [],
				tagUsers: [],
				deptUsers: [],
				searchParam: '',
				selectedLen: 0,
				selectedId: null,
				activeName: 'employee'
			}
		},
		created() {
			this.getDeptZTree()
			this.getPageList()
		},
		methods: {
			async getDeptZTree() {
				const ret = await getDeptZTree()
				if (ret.code === 200) {
					this.deptData = this.getToTree('0', ret.data)
				} else {
					Swall('error', ret.data.message)
				}
			},
			getToTree(pid, dataList) {
				let _this = this
				_this.expandKeys = ['1']

				if (!pid) {
					return dataList
						.filter((item) => !item.pId)
						.map((item) => {
							item.label = item.name
							item.children = _this.getToTree(item.id, dataList)
							return item
						})
				} else {
					return dataList
						.filter((item) => item.pId === pid)
						.map((item) => {
							item.label = item.name
							item.children = _this.getToTree(item.id, dataList)
							return item
						})
				}
			},
			handleNodeClick(treeNode) {
				this.getDeptUsers(treeNode.id)
			},
			// 部门下用户
			async getDeptUsers(deptId) {
				const params = {
					deptId: deptId,
					pageSize: 20,
					pageIndex: 1
				}
				const ret = await getDeptUsers(params)
				if (ret.code === 200) {
					this.deptUsers = ret.data.users.items
				}
			},
			// 角色下用户
			async getRoleUsers(roleId) {
				const params = {
					roleid: roleId,
					pageSize: 20,
					pageIndex: 1
				}
				const ret = await getRoleUsers(params)
				if (ret.code === 200) {
					this.deptUsers = ret.data.items
				}
			},
			// 点击用户
			clickUser(user) {
				this.deptUsers = [user]
			},
			clearParam() {
				this.deptUsers = []
			},
			async searchUsers() {
				if (this.searchParam) {
					const params = {
						IsNeedDept: true,
						IsNeedUser: true,
						IsNeedRole: true,
						FilterName: this.searchParam
					}
					const ret = await getDeptUserRole(params)
					if (ret.code === 200) {
						this.deptInfoList = ret.data.deptInfoList
						this.userInfoList = ret.data.userInfoList
						this.roleInfoList = ret.data.roleInfoList
					}
				} else {
					this.deptInfoList = []
					this.userInfoList = []
					this.roleInfoList = []
				}
			},
			// 角色列表
			async getPageList() {
				const params = {
					PageSize: 30,
					PageIndex: 1
				}
				const ret = await getPageList(params)
				if (ret.code === 200) {
					this.roleList = ret.data.page.items
				}
			},
			userSelectionChange(params) {
				this.selectedLen = params.length
				if (params.length === 0) {
					this.selectedId = []
				}

				if (params.length === 1) {
					this.selectedId = [params[0].userId]
				}
				if (params.length > 1) {
					this.selectedId = []
					params.map((item) => {
						this.selectedId.push(item.userId)
					})
				}
			},
			async tagUserRemove(user) {},
			handleClick(tab, event) {
				this.activeName = tab.name
				this.deptUsers = []
			},
			async assignUserAdd() {}
		}
	}
</script>
<style lang="scss" scoped>
	.user-select-drawer {
		.el-drawer__header {
			margin-bottom: 0px;
		}
		.el-tabs {
			padding-left: 22px;
		}

		.search-title {
			border-bottom: 1px solid #e0e2e4;
			padding-top: 22px;
			padding-bottom: 12px;
		}
		.list-unstyled {
			list-style: none;
			padding-inline-start: 0px;
			color: #606266;
			font-size: 14px;
			li {
				padding-bottom: 12px;
				cursor: pointer;
			}
			span {
				padding-right: 8px;
			}
		}
		.tabEmployee,
		.tabRole {
			display: flex;

			.search-container {
				width: 320px;
			}
		}

		.tagUser {
			margin: 0 6px;
		}
		.user-table {
			margin: 0px 22px;
			min-width: 560px;
		}
	}
</style>
