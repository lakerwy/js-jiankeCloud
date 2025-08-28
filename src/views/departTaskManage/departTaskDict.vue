<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeName" @tab-click="handleClick">
			<el-tab-pane label="加分项" name="1"><Base ref="addBase" :type="'1'"></Base></el-tab-pane>
			<el-tab-pane label="减分项" name="2"><Base ref="reduceBase" :type="'2'"></Base></el-tab-pane>
		</el-tabs>
	</div>
</template>

<script setup>
	import { deptActionType } from '@/utils/deptTaskConstants'
	import Base from './components/BaseTaskDict.vue'

	const activeName = ref('1')
	const addBase = ref(),
		reduceBase = ref()

	function handleClick() {
		activeName.value == deptActionType.REDUCE ? addBase.value.getAllDicts() : reduceBase.value.getAllDicts()
	}
</script>

<style></style>
