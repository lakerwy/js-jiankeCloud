<template>
	<div class="main">
		<myTask></myTask>
	</div>
</template>

<script setup>
	// 引入组件
	import myTask from './myTask.vue'
	import navBar from './componment/navBar.vue'
</script>

<style lang="scss" scoped>
	.main {
		flex: 1;
		display: flex;
		justify-content: center;
	}
</style>
