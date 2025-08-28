<template>
	<s-table
		ref="table"
		:columns="columns"
		:data="loadData"
		:alert="false"
		bordered
		:row-key="(record) => record.id"
		:tool-config="toolConfig"
	>
		<template #operator class="table-operator">
			<el-button type="primary" @click="form.onOpen()">
				<template #icon>
					<plus-outlined />
				</template>
				<span>新增配置</span>
			</el-button>
			<el-input
				v-model="searchFormState.searchKey"
				placeholder="请输入关键字"
				enter-button
				clearable
				@input="table.refresh(true)"
				style="width: 300px; margin-left: 22px;"
			/>
		</template>
		<template #bodyCell="{ column, record }">
			<template v-if="column.key === 'action'">
				<el-link :underline="false" type="primary" @click="form.onOpen(record)">{{ $t('common.editButton') }}</el-link>
				<el-divider direction="vertical" />

				<el-popconfirm title="确定要删除此配置吗？" placement="top" @confirm="deleteConfig(record)">
					<template #reference
						><el-link :underline="false" type="danger">
							{{ $t('common.removeButton') }}
						</el-link></template
					>
				</el-popconfirm>
			</template>
		</template>
	</s-table>
	<Form ref="form" @successful="table.refresh(true)" />
</template>

<script setup name="sysModule">
	import Form from './form.vue'
	import configApi from '@/api/dev/configApi'
	let searchFormState = reactive({})
	const formRef = ref()
	const table = ref()
	let form = ref()
	const toolConfig = { refresh: true, height: true, columnSetting: false, striped: false }
	const columns = [
		{
			title: '配置键',
			dataIndex: 'configKey',
			ellipsis: true
		},
		{
			title: '配置值',
			dataIndex: 'configValue',
			ellipsis: true
		},
		{
			title: '备注',
			dataIndex: 'remark'
		},
		{
			title: '排序',
			dataIndex: 'sortCode',
			width: 100,
			sorter: true
		},
		{
			title: '操作',
			key: 'action',
			width: '200px',
			scopedSlots: { customRender: 'action' }
		}
	]
	const loadData = (parameter) => {
		return configApi.configPage(Object.assign(parameter, searchFormState)).then((res) => {
			return res
		})
	}
	// 删除
	const deleteConfig = (record) => {
		let params = [
			{
				id: record.id
			}
		]
		configApi.configDelete(params).then(() => {
			table.value.refresh(true)
		})
	}
</script>

<style scoped>
	.s-table-tool-left {
		display: flex;
	}
</style>
