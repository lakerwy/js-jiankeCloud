<!--
 * @Descripttion: 流程通用可编辑a-drawer标题
 * @Author: 付柏磊
 * @Date: 2024-10-17 15:08:16
 * @LastEditors: 付柏磊
 * @LastEditTime: 2024-10-17 15:08:16
-->
<template>
	<div class="node-wrap-drawer__title">
		<label v-if="!isEditTitle" @click="editTitle">
			{{ form.title }}
			<edit-outlined class="node-wrap-drawer-title-edit" />
		</label>
		<a-input
			v-if="isEditTitle"
			ref="nodeTitleRef"
			v-model:value="form.title"
			allow-clear
			@blur="saveTitle"
			@keyup.enter="saveTitle"
		/>
	</div>
</template>

<script setup name="nodeDrawerTitle">
	const props = defineProps(['modelValue'])
	const emits = defineEmits(['update:modelValue'])
	const form = computed({
		get() {
			return props.modelValue
		},
		set(value) {
			emits('update:modelValue', value)
		}
	})
	const isEditTitle = ref(false)
	const nodeTitleRef = ref()
	const editTitle = () => {
		isEditTitle.value = true
		nextTick(() => {
			nodeTitleRef.value.focus()
		})
	}
	const saveTitle = () => {
		isEditTitle.value = false
	}
</script>

<style scoped lang="scss"></style>
