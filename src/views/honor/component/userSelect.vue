<template>
	<el-select
		clearable
		filterable
		v-model="userList"
		value-key="name"
		@change="setItems"
		:multiple="isMultiple"
		collapse-tags
		collapse-tags-tooltip
		:max-collapse-tags="maxTags"
	>
		<el-option v-for="item in userOptions" :key="item.id" :label="item.name" :value="item.name"></el-option>
	</el-select>
</template>

<script setup name="userSelect">
	import personnelApi from '@/api/hr/personnelApi'

	const props = defineProps({
		modelValue: {
			type: String,
			default: ''
		},
		personnelId: {
			type: String,
			default: ''
		},
		isMultiple: {
			type: Boolean,
			default: true
		},
		maxTags: {
			type: Number,
			default: 3
		}
	})
	const firstWatchFlag = ref(true)
	const userList = ref()
	watch(
		() => props.modelValue,
		(newValue, oldValue) => {
			nextTick(() => {
				if (newValue && firstWatchFlag.value) {
					firstWatchFlag.value = false
					userList.value = props.isMultiple ? newValue.split(',') : newValue
				}
				if (!props.modelValue) {
					firstWatchFlag.value = true
					userList.value = []
				}
			})
		},
		{ deep: true, immediate: true }
	)

	const userOptions = ref([])
	async function getUserList() {
		let res = await personnelApi.page({})
		if (res.code == 200) {
			userOptions.value = res.data.records.map((item) => {
				return {
					id: item.id,
					name: item.name
				}
			})
		}
	}
	const emit = defineEmits(['update:modelValue', 'update:personnelId'])
	async function setItems(item) {
		nextTick(() => {
			if (item) {
				console.log(item, 'item')
				emit('update:modelValue', Array.isArray(item) ? item.join(',') : item)
				let ids = getUserId(item)
				emit('update:personnelId', ids)
			}
		})
	}
	function getUserId(arr) {
		let temp = userOptions.value.filter((v) => arr.includes(v.name))
		return temp.map((v) => v.id).join(',')
	}
	onMounted(() => {
		getUserList()
	})
</script>

<style scoped lang="scss"></style>
