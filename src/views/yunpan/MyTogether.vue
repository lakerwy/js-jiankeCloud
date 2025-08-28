<template>
	<div>
		<WujieVue width="100%" height="100%" :url="currentUrl" :props="data" :plugins="[InstanceofPlugin()]"></WujieVue>
		<!-- <WujieVue width="100%" height="100%" :url="url.local" :props="data" :plugins="[InstanceofPlugin()]"></WujieVue> -->
	</div>
</template>

<script setup>
	import router from '@/router'
	// import { bus } from 'wujie'
	import { InstanceofPlugin } from 'wujie-polyfill'
	import currentUrl from './yunpanEnv.js'

	const data = {
		TOKEN: window.localStorage.getItem('TOKEN'),
		USER_INFO: window.localStorage.getItem('USER_INFO'),
		VITE_API_BASEURL: import.meta.env.VITE_API_BASEURL,
		jump,
		yunpanProps: {
			fileType: 9
		},
		route: 'MyTogether',
		isTogether: true
	}
	function jump(location) {
		const { href } = router.resolve(location)
		window.open(window.location.origin + href, '_blank')
	}
	// 主应用监听事件
	// bus.$on('routerOnlyoffice', (e) => {
	// 	console.log(e)
	// 	url.value = 'http://10.0.22.198:5173/onlyoffice'
	// })

	// console.log(data)
</script>

<style lang="scss" scoped></style>
