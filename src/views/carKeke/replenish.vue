<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeName" @tab-click="handleClick">
			<el-tab-pane label="里程补登" name="1"><MileageReplenish ref="mileageReplenish"></MileageReplenish></el-tab-pane>
			<el-tab-pane label="费用补登" name="2"><CostReplenish ref="costReplenish"></CostReplenish></el-tab-pane>
		</el-tabs>
	</div>
</template>

<script setup>
	import MileageReplenish from './carComponents/KmReplenish.vue'
	import CostReplenish from './carComponents/CostReplenish.vue'

	const activeName = ref('1')
	const costReplenish = ref(null)

	function handleClick() {
		costReplenish.value.gettableList()
	}
</script>

<style></style>
