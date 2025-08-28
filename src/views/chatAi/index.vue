<template>
	<!-- <el-form>
		<el-button class="float-right mb-2" type="primary" size="small" @click="clickConfig">设置ApiKey</el-button>
	</el-form> -->
	<div ref="chatListDom">
		<div class="topArea" flex="dir:top">
			<div class="chatArea flex-1 mx-2">
				<div
					class="group flex flex-col px-4 py-3 bg-slate-50 rounded-lg mb-2"
					v-for="(item, index) of messageList.filter((v) => v.role !== 'system')"
				>
					<div class="flex justify-between items-center mb-2">
						<div class="font-bold">{{ roleAlias[item.role] }}：</div>
						<Copy class="invisible group-hover:visible" :content="item.content" />
					</div>
					<div>
						<div
							class="prose text-sm text-slate-600 leading-relaxed p-2"
							v-if="item.content"
							v-html="md.render(item.content)"
						></div>

						<Loding v-else />
					</div>

					<div flex="main:center cross:center" v-if="isTalking == true && messageList.length - 2 == index">
						<el-button @click="stop">中断</el-button>
					</div>
				</div>
			</div>

			<div class="rounded-md w-full p-6 pb-6 bg-gray-100">
				<div class="-mt-2 mb-2 text-sm text-gray-500" v-if="isConfig">请输入 API Key：</div>
				<div class="flex">
					<el-input
						:placeholder="isConfig ? 'sk-xxxxxxxxxx' : '请输入'"
						v-model="messageContent"
						@keydown.enter="isTalking || sendOrSave()"
					/>
					<el-button type="primary" class="ml-2" :disabled="isTalking" @click="sendOrSave()">
						{{ isConfig ? '保存' : '发送' }}
					</el-button>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
	import { chat } from '@/views/chatAi/gpt'
	import cryptoJS from 'crypto-js'
	import Loding from '@/views/chatAi/Loding.vue'
	import Copy from '@/views/chatAi/Copy.vue'
	import { md } from '@/views/chatAi/markdown'
	import { nextTick } from 'vue'
	let apiKey = ''
	let isConfig = ref(true)
	let isTalking = ref(false)
	let messageContent = ref('')
	const chatListDom = ref()
	const decoder = new TextDecoder('utf-8')
	const roleAlias = { user: 'ME', assistant: 'ChatGPT', system: 'System' }
	const messageList = ref([
		{
			role: 'system',
			content: '你是 ChatGPT，OpenAI 训练的大型语言模型，尽可能简洁地回答。'
		},
		{
			role: 'assistant',
			content: `有问题快问`
		}
	])

	onMounted(() => {
		saveAPIKey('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')
		if (getAPIKey()) {
			switchConfigStatus()
		}
	})
	async function stop() {
		await chat(messageList.value, getAPIKey(), true)
		isTalking.value = false
	}
	const sendChatMessage = async (content = messageContent.value) => {
		try {
			isTalking.value = true
			if (messageList.value.length === 2) {
				messageList.value.pop()
			}
			messageList.value.push({ role: 'user', content })
			clearMessageContent()
			messageList.value.push({ role: 'assistant', content: '' })
			const { body, status } = await chat(messageList.value, getAPIKey())
			if (body) {
				const reader = body.getReader()
				await readStream(reader, status)
			}
		} catch (error) {
			// appendLastMessageContent(error)
		} finally {
			isTalking.value = false
		}
	}

	const readStream = async (reader, status) => {
		let partialLine = ''

		while (true) {
			const { value, done } = await reader.read()
			if (done) break

			const decodedText = decoder.decode(value, { stream: true })

			if (status !== 200) {
				const json = JSON.parse(decodedText)
				const content = json.error.message ?? decodedText
				appendLastMessageContent(content)
				return
			}

			const chunk = partialLine + decodedText
			const newLines = chunk.split(/\r?\n/)

			partialLine = newLines.pop() ?? ''

			for (const line of newLines) {
				if (line.length === 0) continue
				if (line.startsWith(':')) continue
				if (line === 'data: [DONE]') return

				const json = JSON.parse(line.substring(6))
				const content = status === 200 ? json.choices[0].delta.content ?? '' : json.error.message
				appendLastMessageContent(content)
			}
		}
	}

	const appendLastMessageContent = (content) => (messageList.value[messageList.value.length - 1].content += content)

	const sendOrSave = () => {
		if (!messageContent.value.length) return
		if (isConfig.value) {
			if (saveAPIKey(messageContent.value.trim())) {
				switchConfigStatus()
			}
			clearMessageContent()
		} else {
			sendChatMessage()
		}
	}

	const clickConfig = () => {
		if (!isConfig.value) {
			messageContent.value = getAPIKey()
		} else {
			clearMessageContent()
		}
		switchConfigStatus()
	}

	const getSecretKey = () => 'lianginx'

	const saveAPIKey = (apiKey) => {
		if (apiKey.slice(0, 3) !== 'sk-' || apiKey.length !== 51) {
			alert('API Key 错误，请检查后重新输入！')
			return false
		}
		const aesAPIKey = cryptoJS.AES.encrypt(apiKey, getSecretKey()).toString()
		localStorage.setItem('apiKey', aesAPIKey)
		return true
	}

	const getAPIKey = () => {
		if (apiKey) return apiKey
		const aesAPIKey = localStorage.getItem('apiKey') ?? ''
		apiKey = cryptoJS.AES.decrypt(aesAPIKey, getSecretKey()).toString(cryptoJS.enc.Utf8)
		return apiKey
	}

	const switchConfigStatus = () => (isConfig.value = !isConfig.value)

	const clearMessageContent = () => (messageContent.value = '')

	const scrollToBottom = () => {
		if (!chatListDom.value) return
		nextTick(() => {
			let scrollBox = document.querySelector('.chatArea')
			scrollBox.scrollTop = scrollBox.scrollHeight
		})
	}

	watch(messageList.value, () => nextTick(() => scrollToBottom()))
</script>

<style lang="scss" scoped>
	pre {
		font-family: -apple-system, 'Noto Sans', 'Helvetica Neue', Helvetica, 'Nimbus Sans L', Arial, 'Liberation Sans',
			'PingFang SC', 'Hiragino Sans GB', 'Noto Sans CJK SC', 'Source Han Sans SC', 'Source Han Sans CN',
			'Microsoft YaHei', 'Wenquanyi Micro Hei', 'WenQuanYi Zen Hei', 'ST Heiti', SimHei, 'WenQuanYi Zen Hei Sharp',
			sans-serif;
	}
	.topArea {
		height: calc(100vh - 120px);
		// background-color: aqua;
	}
	.chatArea {
		overflow: auto;
	}
	.chatArea::-webkit-scrollbar {
		display: none;
	}
</style>
