<template>
	<el-drawer class="infoDrawer" title="选择部门" v-model="visibleZhuanfa" direction="rtl" size="30%">
		<el-button id="saveroles" type="primary" @click="saveRole" style="margin: 12px"> 保存 </el-button>
		<!-- <el-tree
			:data="treeData"
			show-checkbox
			node-key="id"




			ref="deptTree"
			:props="defaultProps"
			default-expand-all
		></el-tree> -->

		<a-tree
			v-model:expandedKeys="expandedKeys"
			v-model:selectedKeys="selectedKeys"
			v-model:checkedKeys="checkedKeys"
			checkable
			:field-names="treeFieldNames"
			:tree-data="treeData"
		></a-tree>
	</el-drawer>
</template>

<script>
	import { orgTreeSelector } from '@/api/webapp'
	import { Swall } from '@/utils/common'
	export default {
		data() {
			return {
				visibleZhuanfa: false,
				treeFieldNames: { children: 'children', title: 'name', key: 'id' },
				treeData: [],
				expandedKeys: [],
				selectedKeys: [],
				checkedKeys: []
			}
		},
		created() {
			this.getDeptZTree()
		},
		watch: {
			checkedKeys(val) {
				this.checkedKeys = val
			}
		},
		methods: {
			async getDeptZTree() {
				const _this = this
				const ret = await orgTreeSelector()
				if (ret.code === 200) {
					// 不要分公司
					_this.treeData = ret.data.filter((item) => item.name != '合作伙伴')
					_this.treeData.forEach((item) => {
						// 因为0的顶级
						if (item.parentId === '0') {
							_this.expandedKeys.push(item.id)
							// 取到下级ID
							if (item.children) {
								item.children.forEach((items) => {
									_this.expandedKeys.push(items.id)
								})
							}
						}
					})
				}
			},

			async saveRole() {
				this.$emit('setDept', this.checkedKeys)
				this.visibleZhuanfa = false
			}
		}
	}
</script>

<style></style>
