let controller = new AbortController()
export async function chat(messageList, apiKey, isStop = false) {
	try {
		if (isStop) {
			controller.abort()
		} else {
			controller = new AbortController()
		}
		const result = await fetch('https://api.openai.com/v1/chat/completions', {
			method: 'post',
			signal: controller.signal,
			// 开启后到达设定时间会中断流式输出
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${apiKey}`
			},
			body: JSON.stringify({
				model: 'gpt-3.5-turbo',
				stream: true,
				messages: messageList
			})
		})
		return result
	} catch (error) {
		throw error
	}
}
