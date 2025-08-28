<template>
	<div class="app-container style-fmt">
		<el-tabs v-model="activeName" @tab-click="handleClick">
			<el-tab-pane label="注册类" name="register"><Base ref="registerRef" type="register"></Base></el-tab-pane>
			<el-tab-pane label="职称类" name="ranks"><Base ref="ranksRef" type="ranks"></Base></el-tab-pane>
			<el-tab-pane label="培训类" name="train"><Base ref="trainRef" type="train"></Base></el-tab-pane>
		</el-tabs>
	</div>
</template>

<script setup>
	import { deptActionType } from '@/utils/deptTaskConstants'
	import Base from './components/Base.vue'
	const activeName = ref('register')
	const registerRef = ref(),
		ranksRef = ref(),
		trainRef = ref()

	async function handleClick({ paneName }) {
		activeName.value = paneName
		switch (activeName.value) {
			case 'register':
				registerRef.value.query()
				break
			case 'train':
				trainRef.value.query()
				break
			case 'ranks':
				await ranksRef.value.getTitleList()
				ranksRef.value.query()

				break
		}
	}
</script>

<style></style>
