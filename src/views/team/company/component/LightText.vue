<template>
	<div flex="dir:left cross:center">
		<img :src="text == '红灯预警' ? danger : warning" alt="" />
		<el-text :type="text == '红灯预警' ? 'danger' : 'warning'">{{ text }}</el-text>
	</div>
</template>

<script setup name="lightText">
	import danger from '../img/icon-danger.svg'
	import warning from '../img/icon-warning.svg'

	const props = defineProps({
		text: {
			type: String,
			default: ''
		}
	})
</script>

<style scoped lang="scss"></style>
