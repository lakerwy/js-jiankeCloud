<template>
	<div class="report-onlyoffice">
		<div id="placeholder"></div>
	</div>
</template>

<script setup>
	// import { createOfficeFile, editOfficeFile, previewOfficeFile } from '_r/onlyoffice.js'
	import onlyoffice from '@/api/file/onlyoffice'
	import { ref, onMounted, onBeforeUnmount } from 'vue'
	import { useRoute } from 'vue-router'
	const route = useRoute()
	const docEditor = ref(null)
	const platform = ref('desktop')
	const fileInfo = ref({})
	const judgePlatform = () => {
		platform.value = 'desktop'
		if (
			/AppleWebKit.*Mobile/i.test(navigator.userAgent) ||
			/MIDP|SymbianOS|NOKIA|SAMSUNG|LG|NEC|TCL|Alcatel|BIRD|DBTEL|Dopod|PHILIPS|HAIER|LENOVO|MOT-|Nokia|SonyEricsson|SIE-|Amoi|ZTE/.test(
				navigator.userAgent
			)
		) {
			if (window.location.href.indexOf('?mobile') < 0) {
				try {
					if (/Android|webOS|iPhone|iPod|BlackBerry/i.test(navigator.userAgent)) {
						platform.value = 'mobile'
					}
				} catch (e) {
					console.log(e)
				}
			}
		}
	}

	const initOnlyoffice = () => {
		const data = {
			userFileId: fileInfo.value.userFileId,
			fileId: fileInfo.value.fileId,
			fileName: fileInfo.value.fileName,
			filePath: fileInfo.value.filePath,
			fileCategory: fileInfo.value.fileCategory,
			type: fileInfo.value.type,
			memo: fileInfo.value.memo
		}
		onlyoffice.createOfficeFile(data).then((res) => {
			if (res.code === 200) {
				const config = {
					...res.data.file.editorConfig,
					type: platform.value
				}
				initDocEditor(res.data.docServiceApiUrl, config)
			}
		})
	}

	const initDocEditor = (docServiceApiUrl, config) => {
		loadOnlyOfficeAPI(docServiceApiUrl).then(() => {
			/* global DocsAPI */
			docEditor.value = new DocsAPI.DocEditor('placeholder', {
				...config,
				editorConfig: {
					...config.editorConfig,
					lang: 'zh', //  语言设置为中文
					customization: {
						...config.editorConfig.customization,
						zoom: 100 //  缩放比例为 100
					}
				}
			})
		})
	}

	const showDocDetail = () => {
		const data = {
			userFileId: fileInfo.value.userFileId
			// previewUrl: fileInfo.value.fileUrl
		}
		onlyoffice.previewOfficeFile(data).then((res) => {
			if (res.code === 200) {
				// let config = {
				// 	...res.data.file,
				// 	type: this.platform
				// }
				// config.document.permissions.edit = false //  预览模式下编辑权限为 false
				initDocEditor(res.data.docServiceApiUrl, res.data.file)
			}
		})
	}

	const editDoc = () => {
		const data = {
			userFileId: fileInfo.value.userFileId,
			previewUrl: fileInfo.value.fileUrl
		}
		console.log('sdfsd', data)
		onlyoffice.editOfficeFile(data).then((res) => {
			console.log(res)
			if (res.code === 200) {
				initDocEditor(res.data.docServiceApiUrl, res.data.file)
			}
		})
	}
	/**
	 * 加载 onlyoffice api
	 * @return {Promise} 返回 api 加载状态
	 */
	const loadOnlyOfficeAPI = (src) => {
		return new Promise((resolve, reject) => {
			const script = document.createElement('script')
			script.type = 'text/javascript'
			script.src = src
			document.body.appendChild(script)
			script.onload = () => {
				resolve()
			}
			script.onerror = () => {
				reject()
			}
		})
	}

	onMounted(() => {
		judgePlatform()
		fileInfo.value = route.query
		switch (fileInfo.value.ot) {
			case 'add':
				initOnlyoffice()
				break
			case 'edit':
				editDoc()
				break
			case 'detail':
				// editDoc()
				showDocDetail()
				break
		}
	})

	onBeforeUnmount(() => {
		docEditor.value.destroyEditor()
	})
</script>

<style lang="scss" scoped>
	.report-onlyoffice {
		height: 100%;
		width: 100%;
	}
	#app .main-content {
		height: 100%;
		width: 100%;
	}
</style>
