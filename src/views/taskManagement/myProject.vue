<template>
	<div>
		<el-tabs v-model="activeIndex" class="demo-tabs" @tab-click="handleClick">
			<el-tab-pane label="我参与的项目" name="first">User</el-tab-pane>
			<el-tab-pane label="我可见的项目" name="second">Config</el-tab-pane>
			<el-tab-pane :label="activeName" name="third" v-if="activeName"> 123546 </el-tab-pane>
			<el-tab-pane label="Task" name="fourth">
				<template #label>
					<div>
						<el-select v-model="activeName">
							<el-option value="1" />
							<el-option value="2" />
						</el-select>
					</div>
				</template>
			</el-tab-pane>
		</el-tabs>
	</div>
</template>

<script setup>
	const activeIndex = ref('first')
	const activeName = ref()
	const handleClick = (tab, event) => {
		console.log(tab, event)
	}
</script>

<style lang="scss" scoped></style>
