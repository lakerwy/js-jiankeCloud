<template>
	<div>
		<div flex="main:justify">
			<h4>{{ props.title }}</h4>
			<p v-if="props.addShow">
				<el-button type="warning" size="default" @click="add()" :disabled="formVM?.disabled || props.disabled"
					>添加</el-button
				>
			</p>
		</div>
		<div v-for="(cardItem, index) in checkArrary" :key="index">
			<template v-for="(_, name) in $slots">
				<slot :name="name" :scope="cardItem || {}" :index="index"></slot>
			</template>
			<el-divider v-if="!formVM?.disabled || !props.disabled">
				<div v-show="props.addShow" class="del—btn" @click="del(index)">
					{{ '序号' + (index + 1) }}
					<delete-outlined />
				</div>
			</el-divider>
		</div>
	</div>
</template>

<script setup>
	import SnowflakeId from 'snowflake-id'
	import { ElMessage, formContextKey } from 'element-plus'
	const formVM = inject(formContextKey, undefined)
	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})
	const props = defineProps({
		modelValue: {
			type: Array,
			default: () => []
		},
		title: {
			type: String,
			default: ''
		},
		idFlag: {
			type: Boolean,
			default: true
		},
		disabled: {
			type: Boolean,
			default: false
		},
		defaultObject: {
			type: Object,
			default: () => ({})
		},
		addShow: {
			type: Boolean,
			default: true
		}
	})
	const checkArrary = ref([])
	const slots = useSlots()
	const renderSlots = Object.keys(slots)
	const emit = defineEmits(['update:modelValue'])
	watch(
		() => props.modelValue,
		(newValue, oldValue) => {
			if (newValue) {
				nextTick(() => {
					checkArrary.value = newValue
				})
			} else {
				checkArrary.value = []
			}
		},
		{
			deep: true,
			immediate: true
		}
	)
	function add() {
		nextTick(() => {
			let idStr = props.idFlag ? snowflake.generate() : ''
			checkArrary.value.push({
				id: idStr,
				...props.defaultObject
			})
			emit('update:modelValue', checkArrary.value)
		})
	}
	function del(index) {
		nextTick(() => {
			if (checkArrary.value.length == 1) {
				return ElMessage.warning('至少保留一条')
			}
			checkArrary.value.splice(index, 1)
			emit('update:modelValue', checkArrary.value)
		})
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';

	.del—btn {
		cursor: pointer;
	}

	.del—btn:hover {
		color: var(--el-color-danger);
	}
</style>
