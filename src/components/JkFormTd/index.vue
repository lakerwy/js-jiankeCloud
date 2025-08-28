<template>
	<td class="table-cell">
		<div class="static-content-item" :class="props.requiredFixed ? 'requiredFixed' : ''">{{ props.label }}</div>
	</td>
	<td :colspan="props.colspan">
		<slot></slot>
	</td>
</template>
<script setup>
	const props = defineProps({
		label: {
			type: String,
			default: null
		},
		colspan: {
			type: [String, Number],
			default: ''
		},
		requiredFixed: {
			type: Boolean,
			default: false
		}
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	@import '@/style/printClass.scss';

	#printArea {
		padding-bottom: 20px;
	}

	.time-picker {
		:deep(.el-input--default > .el-input__inner) {
			height: 36px !important;
			line-height: 36px !important;
		}
		:deep(.el-input--default .el-input__icon) {
			line-height: 22px;
			margin-top: 2px;
		}
	}

	:deep().requiredFixed .el-form-item__label {
		padding-left: 20px;
	}

	.requiredFixed:before {
		position: relative !important;
		transform: translate(-12px, 2px) !important;
	}
</style>
