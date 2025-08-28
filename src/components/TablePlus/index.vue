<template>
	<el-table v-bind="$attrs" :data="tableData">
		<el-table-column v-for="item in columns" :key="item.prop" v-bind="item">
			<template #default="scope" v-if="$slots[item.prop]">
				<slot :name="item.prop" v-bind="scope"></slot>
			</template>
		</el-table-column>
	</el-table>
</template>

<script setup>
	defineProps({
		tableData: {
			type: Array,
			default: () => []
		},
		columns: {
			type: Array,
			default: () => []
		}
	})
</script>
<style scoped></style>
