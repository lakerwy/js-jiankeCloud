<template>
	<div style="padding: 10px 0 0 30px">
		<div style="margin-bottom: 10px" v-if="props.type == 'work' && !props.noBtns">
			<el-button type="primary" class="el-icon-circle-check" @click="save" v-if="value !== 'see'"> 保存</el-button>
			<el-button type="warning" @click="cancel" v-if="value !== 'see' && value !== ''"> 取消</el-button>
			<el-button type="primary" class="el-icon-circle-check" @click="edit" v-show="value == 'see'"> 编辑</el-button>
			<el-button v-if="showPrint" type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
			<slot name="button"></slot>
		</div>
		<div id="printArea" :style="{ width: areaWidth }">
			<div flex="main:justify">
				<h2>{{ props.title }}</h2>
				<div flex="main:justify" v-if="formData && Object.keys(formData).length > 0">
					<div class="mt-5 mr-20">发起人: {{ formData.applyUser || '--' }}</div>
					<div class="mt-5 mr-20">发起日期: {{ formData.applyTime || '--' }}</div>
					<div class="mt-5 mr-20">流水号:{{ formData.sn || '--' }}</div>
				</div>
				<div v-else-if="props.sn">
					<p style="margin-top: 25px" v-show="props.sn">流水号： {{ props.sn || '--' }}</p>
				</div>
				<slot name="header"></slot>
			</div>
			<div class="pra-line" style="width: 100%"></div>
			<el-form size="large" :disabled="props.disabled">
				<slot></slot>
			</el-form>
		</div>
	</div>
</template>

<script setup>
	const value = ref()
	const props = defineProps({
		formData: {
			type: Object,
			default: () => {}
		},
		width: {
			type: [String, Number],
			default: '999px'
		},
		size: {
			type: String,
			default: 'default'
		},
		modelValue: {
			type: String,
			default: ''
		},
		sn: {
			type: String,
			default: ''
		},
		title: {
			type: String,
			default: ''
		},
		disabled: {
			type: Boolean,
			default: false
		},
		// work 业务  flow 流程
		type: {
			type: String,
			default: 'work'
		},
		showPrint: {
			type: Boolean,
			default: true
		},
		noBtns: {
			type: Boolean,
			default: false
		}
	})
	const setObj = {
		small: '500',
		default: '999',
		large: '1600'
	}
	// const flwSize = inject('flwSize', '')
	const areaWidth = computed(() => {
		if (props.size && Object.keys(setObj).includes(props.size)) {
			return `${setObj[props.size]}px`
		} else if (typeof props.width === 'string' && (props.width.endsWith('px') || props.width.endsWith('%'))) {
			return props.width
		} else {
			return `${props.width}px`
		}
	})
	const emit = defineEmits(['save', 'update:modelValue'])
	watch(
		() => props.modelValue,
		(v1, v2) => {
			nextTick(() => {
				value.value = v1
			})
		},
		{ deep: true, immediate: true }
	)

	function save() {
		emit('save')
	}
	function cancel() {
		value.value = 'see'
		emit('update:modelValue', value.value)
	}
	function edit() {
		value.value = 'edit'
		emit('update:modelValue', value.value)
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
