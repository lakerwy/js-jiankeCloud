<template>
	<div>
		<span>{{ totalComp || 0 }}</span
		><span class="text-[#999]"> / {{ totalGoal }}</span>
		<span class="float-right text-[#409EFF]">{{ CompProgress || 0 }}%</span>
		<el-progress :percentage="CompProgress" :show-text="false" />
	</div>
</template>

<script setup name="AssessProgress">
	const props = defineProps({
		totalComp: {
			type: Number,
			default: 0
		},
		totalGoal: {
			type: Number,
			default: 0
		},
		CompProgress: {
			type: Number,
			default: 0
		}
	})
</script>

<style scoped lang="scss"></style>
