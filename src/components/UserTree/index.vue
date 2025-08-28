<template>
	<div class="userTreeContainer">
		<!-- 筛选区域 -->
		<div class="row" style="display: flex; justify-content: space-around; margin-bottom: 22px">
			<el-input
				v-model="searchParamGeneral"
				clearable
				placeholder="搜索关键字"
				prefix-icon="el-icon-search"
				style="width: 50%"
				@input="getSearchParamGeneral"
			/>

			<!-- 选择用户 保存 -->
			<el-button size="default" type="primary" @click="sendManager">保存</el-button>
		</div>

		<!-- 内容区域 -->
		<div class="userSelectContent" style="display: flex">
			<div class="deptTreeBox" style="min-width: 36%; margin-left: 2%">
				<!-- 部门树 -->
				<div v-show="deptTreeVisible" id="departmentbox">
					<div id="departmentTree" class="ztree" />
				</div>

				<!-- 部门搜索 -->
				<div v-show="!deptTreeVisible">
					<div class="tableBoxDept">
						<el-table
							class="deptTable"
							border
							highlight-current-row
							:data="deptInfoList"
							@current-change="deptCurrentChange"
						>
							<el-table-column label="部门" prop="deptName">
								<template #default="scope">
									<i class="el-icon-share" style="padding-right: 8px" />{{ scope.row.deptName }}
								</template>
							</el-table-column>
						</el-table>
					</div>
				</div>
			</div>

			<!-- 搜索用户 table -->
			<div class="tableBox" style="width: 60%; margin-left: 2%">
				<el-table
					ref="selection"
					class="userTable"
					border
					highlight-current-row
					:data="tableDataEmployee"
					@selection-change="selectionChangeEmployee"
				>
					<el-table-column type="selection" prop="userId" width="60" />
					<el-table-column label="姓名" prop="userName" />
					<el-table-column label="手机" prop="account" />
				</el-table>

				<!-- 分页 -->
				<el-pagination
					style="margin-bottom: 50px"
					background
					layout="total"
					:total="totalCountEmployee"
					@current-change="currentChangeEmployee"
				/>
			</div>
		</div>
	</div>
</template>
<script>
	import { getDeptZTree, getDeptUsers, getDeptUserRole } from '@/api/user'

	export default {
		components: {},
		data() {
			return {
				props: {},
				searchParamGeneral: '',
				pageSizeEmployee: 30,
				currentPageEmployee: 1,
				totalCountEmployee: 0,
				deptTreeVisible: true,
				deptId: 1,
				deptInfoList: [],
				treeSettingDept: {
					data: {
						simpleData: {
							enable: true
						}
					},
					callback: {
						onClick: this.deptTreeOnClick,
						onAsyncSuccess: this.deptTreeAsyncSuccess
					}
				},
				selectedLen: 0,
				selectedIds: [],
				selectedNames: [],
				selectedArray: [],
				tableDataEmployee: []
			}
		},
		created() {},
		mounted() {
			this.getDeptZTree()
		},
		methods: {
			// 部门树
			async getDeptZTree() {
				const ret = await getDeptZTree()
				if (ret.code !== 200 || ret.status !== true) {
					this.$message.error(ret.data.message)
					return
				}

				$.fn.zTree.init($('#departmentTree'), this.treeSettingDept, ret.data)
				$('.center_open').click()
				$('#departmentTree > .roots_close').click()
			},

			// 部门下员工
			async getDeptUsers() {
				const data = {
					DeptId: this.deptId,
					PageSize: this.pageSizeEmployee,
					PageIndex: this.currentPageEmployee
				}

				const ret = await getDeptUsers(data)
				if (ret.code !== 200 || ret.status !== true) {
					this.$message.error(ret.data.message)
					return
				}

				this.tableDataEmployee = ret.data.users.items
				this.totalCountEmployee = ret.data.users.totalItems
			},

			// 搜索结果
			async getSearchParamGeneral() {
				const data = {
					IsNeedDept: true,
					IsNeedUser: true
				}
				if (this.searchParamGeneral.trim()) {
					data.FilterName = this.searchParamGeneral.trim()
				} else {
					return
				}

				const ret = await getDeptUserRole(data)
				if (ret.code !== 200 || ret.status !== true) {
					this.$message.error(ret.data.message)
					return
				}

				// 部门
				if (ret.data.deptInfoList && ret.data.deptInfoList.length) {
					this.deptTreeVisible = false
					this.deptInfoList = ret.data.deptInfoList
				} else {
					this.deptTreeVisible = true
					this.deptInfoList = []
				}

				// 用户
				if (ret.data.userInfoList && ret.data.userInfoList.length) {
					this.tableDataEmployee = ret.data.userInfoList
					this.totalCountEmployee = ret.data.userInfoList.length
				}
			},

			deptTreeOnClick(event, treeId, treeNode) {
				this.deptId = treeNode.id

				this.getDeptUsers()
			},
			deptTreeAsyncSuccess(event, treeId, treeNode) {
				var treeObj = $.fn.zTree.getZTreeObj(treeId)
				var nodes = treeObj.getNodes()

				if (nodes.length > 0) {
					for (var i = 0; i < nodes.length; i++) {
						treeObj.expandNode(nodes[i], true, false, false) // 默认展开第一级节点
					}
				}
			},
			currentChangeEmployee() {},
			// 选中部门
			deptCurrentChange(params) {
				this.deptId = params.deptId

				this.getDeptUsers()
			},

			selectionChangeEmployee(params) {
				const ids = []
				const names = []
				const arr = []
				this.selectedLen = params.length

				if (this.selectedLen) {
					params.map((item) => {
						ids.push(item.userId)
						names.push(item.userName)
						arr.push({ id: item.userId, name: item.userName })
					})
				}

				this.selectedIds = ids
				this.selectedNames = names
				this.selectedArray = arr
			},
			sendManager() {
				this.$emit('getManager', this.selectedNames)
			}
		}
	}
</script>
<style lang="scss">
	.userTreeContainer {
		.deptTable {
			.current-row > .el-table__cell {
				background-color: #67c23a !important;
			}
		}
	}
</style>
