<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeName" @tab-click="handleClick">
			<el-tab-pane label="补款项" name="1"><Base ref="addBase" :type="'1'"></Base></el-tab-pane>
			<el-tab-pane label="扣款项" name="2"><Base ref="reduceBase" :type="'2'"></Base></el-tab-pane>
		</el-tabs>
	</div>
</template>

<script setup>
	import Base from './otherSubsidyBase.vue'

	const activeName = ref('1')
	const addBase = ref(),
		reduceBase = ref()

	function handleClick() {}
</script>

<style></style>
