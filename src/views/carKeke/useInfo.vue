<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeName" @tab-click="handleClick">
			<el-tab-pane label="用车申请" name="1"><Apply></Apply></el-tab-pane>
			<el-tab-pane label="评价管理" name="2"><Rate ref="regulations"></Rate></el-tab-pane>
		</el-tabs>
	</div>
</template>

<script>
	import Apply from './carComponents/Apply.vue'
	import Rate from './carComponents/Rate.vue'
	export default {
		components: {
			Apply,
			Rate
		},
		data() {
			return {
				activeName: '1'
			}
		},
		methods: {
			handleClick(tab, event) {
				this.$refs.regulations.getUseList()
			}
		}
	}
</script>

<style></style>
