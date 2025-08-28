<template>
	<el-table
		:data="checkArrary"
		border
		size="small"
		:headerCellStyle="{ backgroundColor: '#f6f6f6' }"
		v-bind="$attrs"
		class="mb-4"
	>
		<template #[name]="scope" v-for="(_, name) in $slots">
			<el-table-column
				v-if="isSerial"
				label="序号"
				type="index"
				:width="$attrs.size == 'small' ? 50 : 60"
				align="center"
				fixed
			></el-table-column>
			<slot :name="name" :scope="scope" v-bind="scope || {}"></slot>

			<el-table-column align="center" :width="$attrs.size == 'small' ? 70 : 80" fixed="right" v-if="props.isAction">
				<template #header>
					<el-button :disabled="props.disabled" type="primary" size="small" @click="addPay()">添加</el-button>
				</template>
				<template #default="scope">
					<el-button
						:disabled="props.disabled || scope.row.isBefore"
						type="danger"
						size="small"
						@click="delPayment(scope.$index)"
						>删除</el-button
					>
				</template>
			</el-table-column>
		</template>
	</el-table>
</template>

<script setup>
	import { nextTick, useSlots } from 'vue'
	import SnowflakeId from 'snowflake-id'
	import { ElMessage, ElMessageBox } from 'element-plus'
	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})

	const emit = defineEmits(['update:modelValue'])

	const checkArrary = ref([])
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
	const props = defineProps({
		// 是否需要序号
		isSerial: {
			type: Boolean,
			default: true
		},
		// 是否需要 id
		idFlag: {
			type: Boolean,
			default: true
		},
		title: {
			type: String,
			default: ''
		},
		modelValue: {
			type: Array,
			default: () => []
		},
		disabled: {
			type: Boolean,
			default: false
		},
		isAction: {
			type: Boolean,
			default: true
		},
		defaultObject: {
			type: Object,
			default: () => ({})
		},
		// 是否保留一条
		isSaveOne: {
			type: Boolean,
			default: false
		},
		// 是否删除确认
		isDeleteConfirm: {
			type: Boolean,
			default: false
		},
		// 最多数据条数
		maxLength: {
			type: Number,
			default: 0
		}
	})
	function addPay() {
		nextTick(() => {
			if (props.maxLength && checkArrary.value.length >= props.maxLength) {
				return ElMessage.warning(`最多只能添加${props.maxLength}条数据`)
			} else {
				let temp = { ...props.defaultObject }
				if (props.idFlag) temp.id = snowflake.generate()
				checkArrary.value.push(temp)
				emit('update:modelValue', checkArrary.value)
			}
		})
	}
	function delPayment(index) {
		nextTick(() => {
			if (props.isDeleteConfirm) {
				ElMessageBox.confirm('确定删除吗?', '提示', {
					confirmButtonText: '确定',
					cancelButtonText: '取消',
					type: 'warning'
				}).then(() => {
					checkArrary.value.splice(index, 1)
				})
			} else {
				checkArrary.value.splice(index, 1)
			}

			if (props.isSaveOne && checkArrary.value.length == 1) {
				return ElMessage.warning('至少保留一条')
			}

			emit('update:modelValue', checkArrary.value)
		})
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';

	:deep() .hover-row .el-input__count .el-input__count-inner {
		background-color: #f5f7fa;
	}
</style>
