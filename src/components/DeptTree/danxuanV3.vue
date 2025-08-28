<template>
	<div>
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
	</div>
</template>

<script setup>
	import { orgTreeSelector } from '@/api/webapp'
	import { Swall } from '@/utils/common'

	const visibleBumenshu = ref(false)
	const defaultExpandedKeys = ref([])
	const treeFieldNames = ref({ children: 'children', title: 'name', key: 'id' })
	const treeData = ref([])
	const currentNode = ref({})
	const currentKey = ref('')
	const emit = defineEmits(['setDepartment'])

	async function orgTreeSelectorFn() {
		const ret = await orgTreeSelector()
		if (ret.code === 200) {
			// 不要分公司
			// _this.treeData = ret.data

			treeData.value = ret.data.filter((item) => item.name != '合作伙伴')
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
	}

	// eltree 点击
	function treeSelect(selectedKeys) {
		currentNode.value = selectedKeys[0]
	}
	async function saveBumen() {
		if (currentNode.value) {
			emit('setDepartment', currentNode.value)
			visibleBumenshu.value = false
		} else {
			Swall('error', '请先选择部门')
			return
		}
	}
	orgTreeSelectorFn()
	function openSelector() {
		visibleBumenshu.value = true
	}
	defineExpose({ openSelector })
</script>

<style lang="scss">
	.deptDanxuan {
		.is-current .el-tree-node__content {
			background: linen !important;
		}
	}
</style>
