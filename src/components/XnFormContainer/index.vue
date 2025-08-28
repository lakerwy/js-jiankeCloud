<template>
	<a-modal v-if="isModal" :open="visible" @cancel="cancel" v-bind="$attrs">
		<template v-for="slotKey in slotKeys" #[slotKey]>
			<slot :name="slotKey" />
		</template>
	</a-modal>

	<!-- destroyOnClose true 销毁水印 -->
	<!-- :destroyOnClose="false" -->
	<a-drawer
		v-else
		:visible="visible"
		v-bind="$attrs"
		:destroyOnClose="true"
		@close="cancel"
		:footer-style="{ textAlign: 'right' }"
	>
		<template v-for="slotKey in slotKeys" #[slotKey]>
			<slot :name="slotKey" />
		</template>
	</a-drawer>
</template>

<script setup>
	import { useSlots } from 'vue'
	import { globalStore } from '@/store'
	const slots = useSlots()
	const store = globalStore()
	const props = defineProps({
		visible: {
			type: Boolean,
			default: false,
			required: false
		},
		flwSize: {
			type: String,
			default: 'default'
		}
	})
	// const sizeObj = {
	// 	small: '600',
	// 	default: '1100',
	// 	large: '1700'
	// }
	// let drawerWidth = computed(() => {
	// 	return sizeObj[props.flwSize]
	// })
	// provide('flwSize', props.flwSize)

	const FormContainerTypeEnum = {
		DRAWER: 'drawer',
		MODAL: 'modal'
	}
	const formStyle = computed(() => {
		return store.formStyle
	})
	const slotKeys = computed(() => {
		return Object.keys(slots)
	})
	const isModal = computed(() => {
		return FormContainerTypeEnum.MODAL === formStyle.value
	})
	const emit = defineEmits(['close'])
	const cancel = () => {
		emit('close')
	}
</script>
<script>
	// 声明额外的选项
	export default {
		inheritAttrs: false
	}
</script>
