<template>
	<div class="report-onlyoffice">
		<div id="placeholder"></div>
	</div>
</template>

<script setup>
	import onlyoffice from '@/api/file/onlyoffice'
	const props = defineProps({
		src: {
			type: String,
			default: ''
		}
	})
	const docEditor = ref(null)
	const platform = ref('desktop')
	const fileInfo = ref({})
	const judgePlatform = async () => {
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
	function getFileIdsFromUrl(url, filedName) {
		const params = new URLSearchParams(url.split('?')[1])
		const match = params.get(filedName)
		return match
	}
	const showDocDetail = () => {
		const data = {
			userFileId: getFileIdsFromUrl(props.src, 'fileIds'),
			previewUrl: getFileIdsFromUrl(props.src, 'panFileFlag') == 'true' ? '' : props.src
		}
		onlyoffice.previewOfficeFile(data).then((res) => {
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

	onMounted(async () => {
		await judgePlatform()
		showDocDetail()
	})

	onBeforeUnmount(() => {
		docEditor.value && docEditor.value.destroyEditor()
	})
</script>

<style lang="scss" scoped>
	.report-onlyoffice {
		height: calc(100vh - 50px) !important;
		width: 100%;
	}
</style>
