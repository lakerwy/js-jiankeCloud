<template>
	<div>
		<startProcess ref="startProcessRef"></startProcess>
	</div>
</template>

<script setup>
	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import processMyApi from '@/api/flw/processMyApi'
	import { Swall } from '@/utils/common'
	const myModelList = ref([])
	const startProcessRef = ref()
	async function getModelList() {
		processMyApi.processMyModelList().then((data) => {
			myModelList.value = data
			// 加入展开的
		})
	}
	function toTask(row, id) {
		const model = myModelList.value.filter((v) => v.id == id)
		if (model && model.length > 0) {
			startProcessRef.value.onOpen(model[0], 'NEW', row)
		} else {
			Swall('warning', '请先检查流程')
		}
	}
	onMounted(() => {
		getModelList()
	})
	defineExpose({
		toTask
	})
</script>

<style lang="scss" scoped></style>
