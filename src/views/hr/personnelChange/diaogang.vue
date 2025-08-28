<template>
	<div>
		<change-view :changeType="Number(moveType.DIAOGANG)"></change-view>
	</div>
</template>

<script setup>
	import changeView from './lizhi.vue'
	import { moveType } from '@/utils/constants'
</script>

<style lang="scss" scoped></style>
