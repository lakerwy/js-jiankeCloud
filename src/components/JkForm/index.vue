<template>
	<div class="table-container">
		<table class="table-layout">
			<slot> </slot>
		</table>
	</div>
</template>

<script setup>
	const props = defineProps({
		label: {
			type: String,
			default: ''
		},
		title: {
			type: String,
			default: ''
		},
		sn: {
			type: String,
			default: ''
		},
		required: {
			type: Boolean,
			default: undefined
		},
		colspan: {
			type: String,
			default: ''
		}
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
