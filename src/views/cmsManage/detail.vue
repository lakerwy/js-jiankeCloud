<template>
	<div class="app-container style-fmt cms-detail">
		<div class="title">{{ detail.title }}</div>
		<div class="subTitle">{{ detail.subTitle }}</div>
		<div>
			发布日期：{{ detail.shelfTime }} <span style="margin-left: 22px">浏览次数：{{ detail.hits }}</span>
		</div>
		<div class="tags">
			<el-tag :key="tag" v-for="tag in detail.tagsArr" type="info" class="tag">{{ tag }}</el-tag>
		</div>
		<div class="preText" v-html="detail.content"></div>

		<div v-if="attachObj && attachObj.length" class="attach">
			<div style="font-size: 16px">附件：</div>
			<div :key="obj.fileId" v-for="obj in attachObj" class="attachObj" @click="handleDownload(obj.fileId)">
				{{ obj.name }}
			</div>
		</div>
	</div>
</template>

<script setup>
	import { useRoute } from 'vue-router'
	import router from '@/router'
	import { getFileById } from '@/api/upload'
	import { getCmsArticleDetail, articleClick } from '@/api/yun/cms'
	import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import _ from 'lodash'
	import sysConfig from '@/config/index'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import { globalStore } from '@/store'

	const baseUrl = import.meta.env.VITE_API_BASEURL
	const userDictionary = ref(tool.data.get('userDictionary'))
	const userInfo = tool.data.get('USER_INFO')
	const store = globalStore()
	const domain = ref(sysConfig.YUN_DOMAIN)
	const id = ref('')
	const detail = ref({})
	const attachObj = ref([])

	// ueditor 配置
	// 编辑器实例，必须用 shallowRef，重要！
	const editorRef = shallowRef()
	const mode = ref('default')
	// 内容 HTML
	const valueHtml = ref('')

	// 模拟 ajax 异步获取内容
	const Route = useRoute()
	onMounted(async () => {
		id.value = Route.query?.id || ''

		const ret = await getCmsArticleDetail({ id: id.value })
		if (ret.code === 200) {
			detail.value = ret.data
			detail.value.tagsArr = _.compact(ret.data.tags.split(','))

			if (detail.value.attach) {
				const resp = await getFileById({ ids: detail.value.attach })
				if (resp.code === 200) {
					attachObj.value = resp.data
				}
			}
			await articleClick({ id: id.value })
		} else {
			Swall('error', ret.msg)
			goHome()
		}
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

	// 下拉框
	const typeOptions = ref(tool.dictList('CMSCATE'))
	const tagsOptions = ref(tool.dictList('TAGS'))

	const goHome = () => {
		router.push({ path: '/' })
	}

	const handleDownload = (fileId) => {
		window.open(`${baseUrl}/api/webapp/dev/file/download?id=${fileId}`)
	}
</script>

<style lang="scss" scoped>
	.cms-detail {
		width: 1000px;
		text-align: center;

		.title {
			font-size: 22px;
		}

		.subTitle {
			font-size: 16px;
		}

		.tags {
			margin: 16px;

			.tag {
				margin-left: 8px;
			}
		}
	}
	.preText {
		margin-top: 22px;
	}
	:deep() .preText img {
		width: 90%;
	}

	.attach {
		text-align: left;
		border-top: 1px solid grey;
		padding-top: 16px;
	}

	.attachObj {
		font-size: 16px;
		cursor: pointer;
	}
	.attachObj:hover {
		color: var(--primary-color);
	}
</style>
