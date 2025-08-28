<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeName" @tab-click="handleClick">
			<el-tab-pane label="初筛不通过" name="1"
				><BaseRefuseDict ref="csRefuse" :type="'1'"></BaseRefuseDict
			></el-tab-pane>
			<el-tab-pane label="面试不通过" name="2"
				><BaseRefuseDict ref="msRefuse" :type="'2'"></BaseRefuseDict
			></el-tab-pane>
			<el-tab-pane label="Offer拒收" name="3"
				><BaseRefuseDict ref="offerRefuse" :type="'3'"></BaseRefuseDict
			></el-tab-pane>
		</el-tabs>
	</div>
</template>

<script setup>
	import BaseRefuseDict from '@/views/hr/components/baseRefuseDict.vue'

	const activeName = ref('1')
	const csRefuse = ref(),
		msRefuse = ref(),
		offerRefuse = ref()

	function handleClick() {
		csRefuse.value.getAllDicts()
		msRefuse.value.getAllDicts()
		offerRefuse.value.getAllDicts()
	}
</script>

<style></style>
