<template>
	<div style="margin-bottom: 10px">
		<el-button v-if="actionType !== 'see'" type="primary" @click="save" class="el-icon-circle-check"> 保存</el-button>
		<el-button v-if="actionType !== 'see' && actionType !== ''" type="warning" @click="closeDrawer"> 取消</el-button>
		<el-button v-show="actionType == 'see'" type="primary" class="el-icon-circle-check" @click="actionType = 'edit'">
			编辑</el-button
		>
	</div>
	<div>{{ props.currentId }}</div>
	<el-form ref="cmsForm" label-position="right" label-width="120px" size="default" :disabled="actionType == 'see'">
		<el-form-item label="标题">
			<el-input v-model="detail.title" />
		</el-form-item>
		<el-form-item label="副标题">
			<el-input v-model="detail.subTitle" />
		</el-form-item>
		<el-form-item label="文章分类">
			<el-select v-model="detail.type" value-key="" placeholder="请选择文章分类" clearable>
				<el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.label"> </el-option>
			</el-select>
		</el-form-item>

		<el-form-item label="标签" class="article-tags">
			<el-select
				v-model="detail.tags"
				multiple
				placeholder=""
				clearable
				filterable
				value-key="id"
				@change="selectTag"
				style="width: 100%"
			>
				<el-option v-for="item in tagsOptions" :key="item.value" :label="item.label" :value="item.label"> </el-option>
			</el-select>
		</el-form-item>

		<el-form-item label="封面图片">
			<img v-if="detail.coverPhoto" :src="detail.coverPhoto" />
			<XnNewUpload  v-model="argInfo.attachments"></XnNewUpload >
		</el-form-item>

		<el-form-item label="内容详情">
			<div style="border: 1px solid #ccc">
				<Toolbar
					:editor="editorRef"
					:defaultConfig="toolbarConfig"
					:mode="mode"
					style="border-bottom: 1px solid #ccc"
				/>
				<Editor
					:defaultConfig="editorConfig"
					:mode="mode"
					v-model="valueHtml"
					style="height: 400px; overflow-y: hidden"
					@onCreated="handleCreated"
					@onChange="handleChange"
					@onDestroyed="handleDestroyed"
					@onFocus="handleFocus"
					@onBlur="handleBlur"
					@customAlert="customAlert"
					@customPaste="customPaste"
				/>
			</div>
		</el-form-item>
	</el-form>
</template>

<script setup>
	import { getCmsArticleDetail, addCmsArticle, editCmsArticle } from '@/api/yun/cms'
	import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import _ from 'lodash'
	import sysConfig from '@/config/index'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import { globalStore } from '@/store'

	const store = globalStore()
	const baseUrl = import.meta.env.VITE_API_BASEURL
	const actionType = ref('see')
	const domain = ref(sysConfig.YUN_DOMAIN)
	// -----------------------检索部分结束--------------------------

	async function getDetail() {}

	// 抽屉部分
	const detail = ref({
		title: '',
		subTitle: '',
		type: '',
		coverPhoto: '',
		desc: '',
		content: 'hello',
		tags: '',
		attachments: ''
	})

	// 封面图片
	// const setAttachment = (obj) => {
	// 	detail.value.attachments = domain.value + obj
	// }
	function setAttachments(val, refName) {
		detail.value[`${refName}`] = val
	}

	// ueditor 配置
	// 编辑器实例，必须用 shallowRef，重要！
	const editorRef = shallowRef()
	const mode = ref('default')
	// 内容 HTML
	const valueHtml = ref('')

	// 模拟 ajax 异步获取内容
	onMounted(() => {
		console.log('currentid', props.currentId)
	})

	const toolbarConfig = {}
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
			console.log('res', domain.value, res)
			const data = res.data[0]
			let url = sysConfig.YUN_DOMAIN + data.url
			let alt = data.name
			let href = sysConfig.YUN_DOMAIN + data.url
			// 从 res 中找到 url alt href ，然后插入图片
			insertFn(url, alt, href)
		}
	}
	// 组件销毁时，也及时销毁编辑器，重要！
	onBeforeUnmount(() => {
		const editor = editorRef.value
		if (editor == null) return

		editor.destroy()
	})

	// 编辑器回调函数
	const handleCreated = (editor) => {
		console.log('created', editor)
		editorRef.value = editor // 记录 editor 实例，重要！
	}
	const handleChange = (editor) => {
		console.log('change:', editor.getHtml())
	}
	const handleDestroyed = (editor) => {
		console.log('destroyed', editor)
	}
	const handleFocus = (editor) => {
		console.log('focus', editor)
	}
	const handleBlur = (editor) => {
		console.log('blur', editor)
	}
	const customAlert = (info, type) => {
		alert(`【自定义提示】${type} - ${info}`)
	}
	const customPaste = (editor, event, callback) => {
		console.log('ClipboardEvent 粘贴事件对象', event)

		// 自定义插入内容
		editor.insertText('xxx')

		// 返回值（注意，vue 事件的返回值，不能用 return）
		callback(false) // 返回 false ，阻止默认粘贴行为
		// callback(true) // 返回 true ，继续默认的粘贴行为
	}

	const insertText = () => {
		const editor = editorRef.value
		if (editor == null) return

		editor.insertText('hello world')
	}

	const printHtml = () => {
		const editor = editorRef.value
		if (editor == null) return
		console.log(editor.getHtml())
	}

	const disable = () => {
		const editor = editorRef.value
		if (editor == null) return
		editor.disable()
	}

	// 定义emit事件
	const emit = defineEmits(['closeDrawer'])
	const closeDrawer = () => {
		emit('closeDrawer')
	}

	const props = defineProps(['currentId'])
	// 下拉框
	const typeOptions = ref(tool.dictList('CMSCATE'))
	const tagsOptions = ref(tool.dictList('TAGS'))
	function selectTag(item) {}

	function add() {
		resetInfo()
		actionType.value = ''
	}
	async function save() {
		const ret = actionType.value == 'edit' ? await editCmsArticle(subInfo.value) : await addCmsArticle(subInfo.value)
		if (ret.code == 200) {
		}
	}
</script>

<style lang="scss" scoped></style>
