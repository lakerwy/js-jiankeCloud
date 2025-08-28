<template>
	<div>
		<el-tree-select
			ref="treeSelect"
			v-bind="$attrs"
			v-model="treeValue"
			style="width: 100%"
			check-strictly
			filterable
			node-key="id"
			value-key="id"
			:render-after-expand="false"
			:props="{
				value: 'id',
				label: 'name'
			}"
			@change="onInput"
		>
			<template #default="{ node, data }">
				{{ node.label }}<span style="color: gray" v-if="!node.isLeaf">({{ data.children.length }})</span></template
			>
		</el-tree-select>
	</div>
</template>

<script setup>
	const treeValue = ref()
	const emit = defineEmits(['update:modelValue', 'change'])
	const props = defineProps(['modelValue'])
	const treeSelect = ref()
	watch(
		() => props.modelValue,
		(v1, v2) => {
			treeValue.value = v1
		},
		{
			deep: true,
			immediate: true
		}
	)
	watch(
		() => treeValue.value,
		(newValue, oldValue) => {
			emit('update:modelValue', newValue)
		}
	)
	function onInput(v) {
		emit('change', v)
	}
	defineExpose({ treeSelect })
</script>

<style lang="scss" scoped></style>
