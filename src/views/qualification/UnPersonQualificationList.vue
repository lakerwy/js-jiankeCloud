<template>
	<div>
		<!-- 证书状态为无效 -->
		<pageView></pageView>
	</div>
</template>

<script setup>
	import pageView from './personQualificationList.vue'
	import { certStatusDict } from './components/constant'
	provide('certStatus', certStatusDict.INVALID)
</script>

<style lang="scss" scoped></style>
