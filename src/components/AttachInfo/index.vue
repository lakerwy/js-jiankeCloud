<template>
	<JkNewTable :border="true" ref="tableRef" :columns="ColumunsAttach" v-model="attachments"></JkNewTable>
</template>

<script setup lang="jsx">
	const props = defineProps({
		modelValue: String,
		required: {
			type: Boolean,
			default: true
		}
	})
	const attachments = computed({
		get() {
			return props.modelValue
		},
		set(value) {
			emits('update:modelValue', value)
		}
	})

	const ColumunsAttach = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center'
		},
		{
			label: '附件',
			prop: 'attach',
			labelClassName: props.required ? 'labelRequired' : '',
			render: (h, scope) => {
				return <XnNewUpload v-model:attachmentJson={scope.row.attach}></XnNewUpload>
			}
		},
		{
			label: '备注',
			prop: 'memo',
			render: (h, scope) => {
				return <ElInput type="textarea" rows="2" v-model={scope.row.memo} />
			}
		}
	])
</script>

<style scoped lang="scss">
	:deep(.el-table) {
		th:nth-child(1) {
			.cell {
				padding: 0;
			}
		}
	}
</style>
