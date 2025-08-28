<template>
	<div>
		<h3>解压文件列表</h3>
		<a-space class="go-back-button">
			<a-button type="primary" @click="emit('goBack')">
				<template #icon><rollback-outlined /></template>
				返回
			</a-button>
		</a-space>
		<a-card :bordered="false" :body-style="{ padding: '0px' }" style="margin-top: 35px">
			<el-table element-loading-text="解压中" v-loading="props.zipLoading" :data="props.zipFileList" border>
				<el-table-column label="序号" type="index" width="60" align="center"></el-table-column>

				<el-table-column label="附件" fixed="right">
					<template #default="scope">
						<el-form disabled>
							<XnNewUpload  disabled v-model="scope.row.id"></XnNewUpload >
						</el-form>
					</template>
				</el-table-column>
			</el-table>
		</a-card>
	</div>
</template>

<script setup>
	const props = defineProps({
		zipFileList: {
			default: undefined
		},
		zipLoading: {
			type: Boolean,
			default: true
		}
	})
	const emit = defineEmits({ goBack: null })
</script>

<style lang="scss" scoped>
	.go-back-button {
		position: absolute;
		float: right;
		right: 35px;
		top: 10px;
		z-index: 999;
	}
</style>
