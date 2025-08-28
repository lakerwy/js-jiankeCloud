<template>
	<div>
		<WujieVue width="100%" height="100%" :url="currentUrl" :props="data" :plugins="[InstanceofPlugin()]"></WujieVue>
		<selectorRight ref="rightRef" @getSelectorRight="getSelectorRight" />
	</div>
</template>

<script setup>
	import router from '@/router'
	import { InstanceofPlugin } from 'wujie-polyfill'
	import currentUrl from './yunpanEnv.js'
	import { bus } from 'wujie'
	import selectorRight from './components/selectorRight.vue'
	import { ref } from 'vue'
	const rightRef = ref(null)

	const data = {
		TOKEN: window.localStorage.getItem('TOKEN'),
		USER_INFO: window.localStorage.getItem('USER_INFO'),
		VITE_API_BASEURL: import.meta.env.VITE_API_BASEURL,
		jump,
		yunpanProps: {
			allFlag: 1
		},
		route: 'Public'
	}
	function jump(location) {
		const { href } = router.resolve(location)
		window.open(window.location.origin + href, '_blank')
	}
	// ----打开用户选择器----
	// 主应用监听事件
	onMounted(() => {
		bus.$on('openUserSelectorplus', openUserSelectorplusFn)
		bus.$on('openSelectorRight', openSelectorRightFn)
	})
	const openUserSelectorplusFn = (e) => {
		console.log(e)

		if (!e) throw new Error('参数错误')
		rightRef.value.openSelectorRight(null, 'together')
	}

	// 获取权限
	const openSelectorRightFn = (rowData) => {
		if (!rowData) throw new Error('参数错误')
		const res = rowData
		rightRef.value.openSelectorRight(res, 'permission')
	}
	const openSelectManagerFn = (rowData) => {
		if (!rowData) throw new Error('参数错误')
		const res = rowData
		rightRef.value.openSelectorRight(res, 'manager')
	}

	bus.$on('openSelectManager', openSelectManagerFn)

	function getSelectorRight(data) {
		const { handleData, type } = data
		let commonUsers
		let selectUsers
		switch (type) {
			case 'together':
				commonUsers = handleData
				selectUsers = handleData.map((v) => {
					return v.name
				})
				bus.$emit('openUserSelectorplusSuccess', {
					commonUsers,
					selectUsers
				})
				break
			case 'permission':
				bus.$emit('openSelectorRightSuccess', {
					commonUsers,
					selectUsers
				})
				break
			case 'manager':
				commonUsers = handleData
				selectUsers = handleData.map((v) => {
					return v.name
				})
				bus.$emit('openUserSelectorplusSuccess', {
					commonUsers,
					selectUsers
				})
				bus.$emit('openSelectorRightSuccess', {
					commonUsers,
					selectUsers
				})
				break
		}
	}
	onBeforeUnmount(() => {
		bus.$off('openUserSelectorplus', openUserSelectorplusFn)
		bus.$off('openSelectorRight', openSelectorRightFn)
		bus.$off('openSelectManager', openSelectManagerFn)
	})
</script>

<style lang="scss" scoped></style>
