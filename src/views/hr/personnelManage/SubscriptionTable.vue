<template>
	<div>
		<a-button :disabled="$attrs.disabled" type="primary" style="margin-bottom: 10px" @click="addItem(index)"
			>添加</a-button
		>
		<a-table :columns="columns" :data-source="formData" bordered size="small" :pagination="false">
			<template #bodyCell="{ column, record, index }">
				<template v-if="column.dataIndex === 'key'">
					{{ index + 1 }}
				</template>
				<template v-if="column.dataIndex === 'signUnit'">
					<a-input :bordered="false" v-model:value="record.signUnit" />
				</template>
				<template v-if="column.dataIndex === 'startDate'">
					<a-date-picker value-format="YYYY-MM-DD" v-model:value="record.startDate" :bordered="false" size="small" />
				</template>
				<template v-if="column.dataIndex === 'expireDate'">
					<a-date-picker value-format="YYYY-MM-DD" v-model:value="record.expireDate" :bordered="false" size="small" />
				</template>
				<template v-if="column.dataIndex === 'attachments'">
					<XnNewUpload  :limitNumber="1" v-model="record.attachments"></XnNewUpload >
				</template>
				<template v-if="column.dataIndex === 'operation'">
					<span>
						<minus-square-outlined style="cursor: pointer" @click="deleteItem(index)" />
					</span>
				</template>
			</template>
		</a-table>
	</div>
</template>

<script setup>
	import { nextTick, watch } from 'vue'

	import { ref, toRaw } from 'vue'
	const columns = [
		{
			title: '序号',
			dataIndex: 'key',
			width: '40px',
			align: 'center'
		},
		{
			title: '签约单位',
			dataIndex: 'signUnit',
			width: '190px'
		},

		{
			title: '开始时间',
			dataIndex: 'startDate',
			width: '150px'
		},
		{
			title: '结束时间',
			dataIndex: 'expireDate',
			width: '150px'
		},
		{
			title: '合同附件',
			dataIndex: 'attachments',
			width: '300px'
		},
		{
			title: '操作',
			dataIndex: 'operation',
			width: '50px'
		}
	]

	const formData = ref([])
	const addItem = (index) => {
		formData.value.push({
			signUnit: '',
			startDate: '',
			expireDate: '',
			attachments: ''
		})
	}

	const deleteItem = (key) => {
		if (formData.value.length === 1) {
			return
		}
		nextTick(() => {
			formData.value.splice(key, 1)
		})
	}
	const props = defineProps({
		formData: {
			type: Array,
			default: []
		}
	})
	// 获取实例

	watch(
		() => props.formData,
		(newVal, oldVal) => {
			nextTick(() => {
				if (newVal) {
					formData.value = newVal
				}
			})
		},
		{ deep: true, immediate: true }
	)

	defineExpose({
		formData
	})
</script>

<style scoped>
	.editable-row-operations a {
		margin-right: 8px;
	}
</style>
