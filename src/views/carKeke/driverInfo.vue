<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeName" @tab-click="handleClick">
			<el-tab-pane label="驾驶员信息" name="1"><Users></Users></el-tab-pane>
			<el-tab-pane label="违章记录" name="2"><Regulations ref="regulations"></Regulations></el-tab-pane>
		</el-tabs>
	</div>
</template>

<script>
	import Users from './carComponents/Users.vue'
	import Regulations from './carComponents/Regulations.vue'
	export default {
		components: {
			Users,
			Regulations
		},
		data() {
			return {
				activeName: '1'
			}
		},
		methods: {
			handleClick(tab, event) {
				this.$refs.regulations.getBreakList()
			}
		}
	}
</script>

<style></style>
