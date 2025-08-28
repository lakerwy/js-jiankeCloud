<template>
	<td
		ref="tableCellRef"
		class="table-cell"
		:class="props.required ? 'requiredFixed' : ''"
		:rowspan="props.rowspan"
		:style="{ width: widthFmt(props.label) + 'px' }"
	>
		<div class="static-content-item">
			<span v-if="!popTitle">{{ props.label }}</span>
			<el-tooltip v-else effect="light" :content="popTitle" placement="top">
				<div>{{ props.label }}</div>
			</el-tooltip>
		</div>
	</td>
	<td
		v-if="!props.rowspan"
		:colspan="props.colspan || getAutoColspan(siblingCount)"
		:class="props.label"
		:style="{ width: props.colWidth + 'px' }"
	>
		<slot></slot>
	</td>
</template>

<script setup>
	const props = defineProps({
		popTitle: {
			type: String,
			default: ''
		},
		label: {
			type: String,
			default: ''
		},
		labelWidth: {
			type: [Number, String],
			default: undefined
		},
		colWidth: {
			type: [Number, String],
			default: undefined
		},
		required: {
			type: Boolean,
			default: undefined
		},
		istr: {
			type: Boolean,
			default: undefined
		},
		colspan: {
			type: String,
			default: ''
		},
		rowspan: {
			type: String,
			default: ''
		}
	})
	const tableCellRef = ref(null)
	const siblingCount = ref()

	nextTick(() => {
		siblingCount.value = Array.from(tableCellRef.value.parentElement.children).filter(
			(el) => el.tagName === 'TD' || el.tagName === 'TH'
		).length
	})

	const getAutoColspan = (v) => {
		switch (v) {
			case 2:
				return 7
			case 4:
				return 3
			case 6:
				return 2
			case 8:
				return 1
			default:
				return 1
		}
	}
	function widthFmt(label) {
		if (props.labelWidth) {
			return props.labelWidth
		} else return label.length * 12 + 60
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
