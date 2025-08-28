<template>
	<div style="text-align: left" :style="{ width: editorWidth }">
		<Toolbar :editor="editorRef" :defaultConfig="toolbarConfig" :mode="mode" style="border-bottom: 1px solid #ccc" />
		<Editor
			:defaultConfig="editorConfig"
			:mode="mode"
			v-model="editorValue"
			@onCreated="handleCreated"
			@onChange="handleChange"
			@onDestroyed="handleDestroyed"
			@onFocus="handleFocus"
			@onBlur="handleBlur"
			@customAlert="customAlert"
			@customPaste="customPaste"
		/>
	</div>
</template>

<script setup>
	import { Editor, Toolbar } from '@wangeditor/editor-for-vue'

	const props = defineProps({
		modelValue: String,
		width: {
			type: [String, Number],
			default: '100%'
		},
		disabled: {
			type: Boolean,
			default: false
		}
	})
	const editorWidth = computed(() => {
		if (typeof props.width === 'string' && (props.width.endsWith('px') || props.width.endsWith('%'))) {
			return props.width
		} else {
			return `${props.width}px`
		}
	})
	const emits = defineEmits(['update:modelValue'])
	const editorValue = computed({
		get() {
			return props.modelValue
		},
		set(value) {
			emits('update:modelValue', value)
		}
	})
	const editorRef = shallowRef()
	watch(
		() => props.disabled,
		(disabled) => {
			if (editorRef.value) {
				disabled ? editorRef.value.disable() : editorRef.value.enable()
			}
		}
	)
	//富文本开始
	const toolbarConfig = {}
	const mode = ref('default')
	const baseUrl = import.meta.env.VITE_API_BASEURL
	const editorConfig = { placeholder: '', MENU_CONF: {} }
	editorConfig.MENU_CONF['uploadImage'] = {
		server: `${baseUrl}/api/webapp/dev/attachment/fileUpload`,
		fieldName: 'file',
		onSuccess(file, res) {
			// JS 语法
			console.log(`${file.name} 上传成功`, res)
		},
		// 单个文件上传失败
		onFailed(file, res) {
			// JS 语法
			console.log(`${file.name} 上传失败`, res)
		},

		// 上传错误，或者触发 timeout 超时
		onError(file, err, res) {
			// JS 语法
			console.log(`${file.name} 上传出错`, err, res)
		},

		customInsert(res, insertFn) {
			// JS 语法
			// res 即服务端的返回结果
			const data = res.data[0]
			let url = baseUrl + data.url
			let alt = data.name
			// 从 res 中找到 url alt href ，然后插入图片
			insertFn(url, alt, url)
		}
	}
	// 编辑器回调函数
	const handleCreated = (editor) => {
		editorRef.value = editor // 记录 editor 实例，重要！
	}
	const handleChange = (newContent) => {}
	const handleDestroyed = (editor) => {}
	const handleFocus = (editor) => {}
	const handleBlur = (editor) => {}
	const customAlert = (info, type) => {}
	const customPaste = (editor, event, callback) => {
		// 自定义插入内容
		// editor.insertText('xxx')
		// 返回值（注意，vue 事件的返回值，不能用 return）
		// callback(false) // 返回 false ，阻止默认粘贴行为
		callback(true) // 返回 true ，继续默认的粘贴行为
	}
	// 组件销毁时，也及时销毁编辑器，重要！
	onBeforeUnmount(() => {
		if (editorRef.value) {
			editorRef.value.destroy()
		}
	})
</script>

<style lang="scss" scoped>
	:deep(.w-e-text-container) {
		.w-e-scroll > div {
			min-height: 400px !important;
		}
	}
</style>
