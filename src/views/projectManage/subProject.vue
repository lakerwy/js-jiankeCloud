<template>
	<div>
		<project :isSub="isSub"></project>
	</div>
</template>

<script setup>
	import { projectType } from '@/utils/constants'
	import project from './index.vue'
	const isSub = ref(projectType.SUB)
</script>

<style lang="scss" scoped></style>
