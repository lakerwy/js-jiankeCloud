<template>
	<el-drawer class="deptDanxuan" title="选择部门" v-model="visibleBumenshu" direction="rtl" size="30%">
		<el-button type="primary" @click="saveBumen" style="margin: 12px">确认</el-button>
		<a-tree
			v-if="treeData.length > 0"
			v-model:expandedKeys="defaultExpandedKeys"
			:tree-data="treeData"
			:field-names="treeFieldNames"
			@select="treeSelect"
		/>
		<div style="height: 36px"></div>
	</el-drawer>
</template>

<script>
	import { orgTreeSelector } from '@/api/webapp'
	import { Swall } from '@/utils/common'
	export default {
		data() {
			return {
				visibleBumenshu: false,
				defaultExpandedKeys: [],
				treeFieldNames: { children: 'children', title: 'name', key: 'id' },
				treeData: [],
				currentNode: {},
				currentKey: ''
			}
		},
		created() {
			this.orgTreeSelector()
		},
		methods: {
			async orgTreeSelector() {
				const _this = this
				const ret = await orgTreeSelector()
				if (ret.code === 200) {
					// 不要分公司
					// _this.treeData = ret.data

					_this.treeData = ret.data.filter((item) => item.name != '合作伙伴')
					_this.treeData.forEach((item) => {
						// 因为0的顶级
						if (item.parentId === '0') {
							_this.defaultExpandedKeys.push(item.id)
							// 取到下级ID
							if (item.children) {
								item.children.forEach((items) => {
									_this.defaultExpandedKeys.push(items.id)
								})
							}
						}
					})
				}
			},

			// eltree 点击
			treeSelect(selectedKeys) {
				this.currentNode = selectedKeys[0]
			},
			async saveBumen() {
				if (this.currentNode) {
					this.$emit('setDepartment', this.currentNode)
					this.visibleBumenshu = false
				} else {
					Swall('error', '请先选择部门')
					return
				}
			}
		}
	}
</script>

<style lang="scss">
	.deptDanxuan {
		.is-current .el-tree-node__content {
			background: linen !important;
		}
	}
</style>
