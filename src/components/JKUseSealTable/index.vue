<template>
	<div>
		<JkDynamicTable v-model="checkArrary" :idFlag="false" >
			<el-table-column label="印章名称" prop="sealName" width="250">
				<template #default="scope">
					<el-select v-model="scope.row.sealName" placeholder="" clearable>
						<el-option value="公章"></el-option>
						<el-option value="法人章"></el-option>
						<el-option value="骑缝章"></el-option>
					</el-select>
				</template>
			</el-table-column>
			<el-table-column label="印章次数" prop="sealCount">
				<template #default="scope">
					<el-input-number
						:controls="false"
						v-model="scope.row.sealCount"
						placeholder="请输入印章次数"
					></el-input-number>
				</template>
			</el-table-column>
			<el-table-column label="授权码" prop="safeCode" width="180" fixed="right">
				<template #default="scope">
					<el-input v-model="scope.row.safeCode" disabled placeholder="审批通过后自动显示"></el-input>
				</template>
			</el-table-column>
		</JkDynamicTable>
	</div>
</template>

<script setup>
	const checkArrary = ref([])
	const emit = defineEmits(['update:modelValue'])
	const props = defineProps({
		modelValue: {
			type: Array,
			default: () => []
		}
	})
	watch(
		() => props.modelValue,
		(newValue, oldValue) => {
			nextTick(() => {
				if (newValue) {
					checkArrary.value = newValue
				} else {
					checkArrary.value = []
				}
			})
		},
		{
			deep: true,
			immediate: true
		}
	)
</script>

<style lang="scss" scoped></style>
