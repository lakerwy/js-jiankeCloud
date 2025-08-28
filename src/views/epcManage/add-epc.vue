<template>
	<div id="printArea" style="width: 999px">
		<div flex="main:justify">
			<h2>新增项目</h2>
		</div>
		<div class="pra-line"></div>
		<el-form ref="epcForm" label-position="top" label-width="80px" :disabled="actionType == 'see'" size="large">
			<jk-form>
				<jk-form-item label="dbName">
					<el-input clearable placeholder="请输入"></el-input>
				</jk-form-item>
			</jk-form>
		</el-form>
	</div>
</template>

<script setup>
	const props = defineProps({
		actionType: {
			type: String,
			default: ''
		},
		detail: {
			type: Object,
			default: {}
		}
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
