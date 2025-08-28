<template>
	<a-card :bordered="false">
		<div id="playWind"></div>
	</a-card>
</template>

<script setup name="hikvision">
	import router from '@/router'
	import { onBeforeUnmount } from 'vue'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	const userInfo = tool.data.get('USER_INFO')
	const hikToken = tool.data.get('hikToken')
	const hikTokenExpire = tool.data.get('hikTokenExpire')
	const timestamp = Date.parse(new Date())

	onMounted(() => {
		console.log('timestamp', timestamp)

		let width = document.documentElement.clientWidth - 300
		let height = document.documentElement.clientHeight
		let accessToken
		let domain = 'https://open.ys7.com'
		var EZOPENDemo
		window.EZOPENDemo = EZOPENDemo
		// if (timestamp < hikTokenExpire && hikToken) {
		// 	accessToken = hikToken
		// } else {
		// 	let apiUrl = `https://open.ys7.com/api/lapp/token/get?appKey=ae4cf64a56844df5b4b65c442919d66c&appSecret=68ba94f6ce69fa0104a70dd1be085414`
		// 	let data = {
		// 		appKey: 'ae4cf64a56844df5b4b65c442919d66c',
		// 		appSecret: '68ba94f6ce69fa0104a70dd1be085414'
		// 	}
		// 	fetch(apiUrl, {
		// 		method: 'POST',
		// 		headers: {
		// 			'Content-Type': 'application/x-www-form-urlencoded'
		// 		}
		// 	})
		// 		.then((response) => response.json())
		// 		.then((res) => {
		// 			console.log('res', res)

		// 			if (res.code == 200) {
		// 				tool.data.set('hikToken', res.data.accessToken)
		// 				tool.data.set('hikTokenExpire', res.data.expireTime)
		// 				accessToken = res.data.accessToken
		// 			} else {
		// 				Swall('error', res.msg)
		// 			}
		// 		})
		// }
		nextTick(() => {
			const ezopenInit = () => {
				EZOPENDemo = new EZUIKit.EZUIKitPlayer({
					id: 'playWind',
					width: width,
					height: height,
					template: 'pcLive',
					url: 'ezopen://SLVICG@open.ys7.com/D31582497/1.live',
					accessToken: 'at.bn81kt5g4cubk8iydcjky3ed2xtqomrp-5fk5qq2g4s-0r4ny64-eepyp1py9'
				})
			}
			// const ezopenInit = () => {
			// 	EZOPENDemo = new EZUIKit.EZUIKitPlayer({
			// 		id: 'playWind',
			// 		width: width,
			// 		height: height,
			// 		template: 'pcRec',
			// 		url: 'ezopen://SLVICG@open.ys7.com/D31582497/1.cloud.rec',
			// 		accessToken: accessToken
			// 	})
			// }
			ezopenInit()
		})
	})
	// 这个界面不在我们视线中的时候，关闭定时器
	onBeforeUnmount(() => {})
</script>

<style scoped></style>
