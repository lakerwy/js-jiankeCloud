<template>
	<div>
		<viewPagew :firstOrgId="userInfo.orgId"></viewPagew>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import viewPagew from './index.vue'
	const userInfo = ref(tool.data.get('USER_INFO'))
</script>

<style lang="scss" scoped></style>
