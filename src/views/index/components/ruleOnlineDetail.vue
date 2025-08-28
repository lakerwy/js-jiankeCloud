<template>
	<div class="p-4" style="width: 1000px" v-if="dataInfo">
		<!-- 头部 -->
		<div class="main">
			<div class="text-22">{{ dataInfo.title }}</div>
			<div class="text-16 mt-3" flex="main:center">
				<div class="mr-12">发布日期:{{ dataInfo.getDate }}</div>
				<div>责任人:{{ dataInfo.manager }}</div>
			</div>
		</div>
		<!-- 内容描述 -->
		<div class="mid mt-5 text-18" style="min-height: 300px">
			<div>{{ dataInfo.memo || '暂无描述' }}</div>
		</div>
		<div>
			<el-divider />
		</div>
		<div class="text-16">附件：</div>
		<div style="margin-left: -23px">
			<el-form disabled>
				<XnNewUpload  class="uploadClass" disabled v-model="dataInfo.attachment"></XnNewUpload >
			</el-form>
		</div>
	</div>
</template>

<script setup>
	import adminRoleApi from '@/api/info/adminRoleApi'
	import { useRoute } from 'vue-router'
	const route = useRoute()
	const id = route.query.id
	const dataInfo = ref()
	async function getDetailById(id) {
		const ret = await adminRoleApi.detail({ id })
		if (ret.code == 200) {
			dataInfo.value = ret.data
		}
	}
	onMounted(async () => {
		if (id) {
			await getDetailById(id)
		}
	})
</script>

<style lang="scss" scoped>
	.main {
		text-align: center;
	}
</style>
