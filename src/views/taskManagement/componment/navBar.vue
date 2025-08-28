<template>
	<div>
		<el-menu class="el-menu-vertical-demo" router :default-active="activeIndex" @select="handleSelect">
			<el-menu-item index="MyProject">
				<el-icon><icon-menu /></el-icon>
				<span>我的项目</span>
			</el-menu-item>
			<el-menu-item index="MyTask">
				<el-icon><document /></el-icon>
				<span>我的任务</span>
			</el-menu-item>
		</el-menu>
		<div style="padding: 0 40px 0 20px; border-right: 1px solid #dcdfe6" flex="main:justify">
			<div>捷径</div>
			<div style="cursor: pointer" @click="add">
				<el-icon size="20px"><Plus /></el-icon>
			</div>
		</div>

		<div class="shortcut_menu">
			<el-menu class="el-menu-vertical-demo" router :default-active="activeIndex" @select="handleSelect">
				<el-menu-item index="shortcut?type=1">
					<el-icon><icon-menu /></el-icon>
					<span>我指派给他人的</span>
				</el-menu-item>
				<el-menu-item index="shortcut?type=2">
					<el-icon><document /></el-icon>
					<span>我创建的任务</span>
				</el-menu-item>
				<el-menu-item index="shortcut?type=3">
					<el-icon><document /></el-icon>
					<span>我参与的任务</span>
				</el-menu-item>
				<el-menu-item v-for="item in shortcut" :index="`${item.type == 1 ? 'shortcut?type=1' : 'shortcut'}`">
					<el-icon><document /></el-icon>
					<span>{{ item.name || '新捷径' }}</span>
				</el-menu-item>
			</el-menu>
		</div>
	</div>
</template>

<script setup>
	import { Document, Menu as IconMenu, Plus } from '@element-plus/icons-vue'
	const activeIndex = ref('MyProject')
	const shortcut = ref([{}])
	function handleSelect(e) {
		console.log(e)
		activeIndex.value = e
	}
	async function add() {}
</script>

<style lang="scss" scoped>
	.shortcut_menu {
		:deep().el-menu-item {
			height: 40px;
		}
	}
</style>
