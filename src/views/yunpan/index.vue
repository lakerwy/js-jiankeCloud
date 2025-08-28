<template>
	<div>
		<WujieVue width="100%" height="100%" :url="currentUrl" :props="data" :plugins="[InstanceofPlugin()]"></WujieVue>
		<selectorRight ref="rightRef" @getSelectorRight="getSelectorRight" />
	</div>
</template>

<script setup>
	import router from '@/router'
	import { bus } from 'wujie'
	import { InstanceofPlugin } from 'wujie-polyfill'
	import currentUrl from './yunpanEnv.js'
	import userselectorplus from '@/components/TwicePack/personSelect.vue'
	import selectorRight from './components/selectorRight.vue'
	const rightRef = ref()
	onMounted(() => {
		// 在这里注册
		// 主应用监听事件

		bus.$on('openUserSelectorplus', openUserSelectorplusFn)
	})
	const openUserSelectorplusFn = (e) => {
		console.log(e)

		if (!e) throw new Error('参数错误')

		rightRef.value.openSelectorRight(null, 'together')
	}
	const data = {
		TOKEN: window.localStorage.getItem('TOKEN'),
		USER_INFO: window.localStorage.getItem('USER_INFO'),
		VITE_API_BASEURL: import.meta.env.VITE_API_BASEURL,
		jump,
		yunpanProps: {},
		route: 'index'
	}
	function jump(location) {
		const { href } = router.resolve(location)
		window.open(window.location.origin + href, '_blank')
	}

	function getUserSelectorplus(val) {
		const commonUsers = val.map((v) => {
			return v.id
		})
		const selectUsers = val.map((v) => {
			return v.name
		})
		bus.$emit('openUserSelectorplusSuccess', {
			commonUsers,
			selectUsers
		})
	}

	function getSelectorRight(data) {
		const { handleData, type } = data
		const commonUsers = handleData
		const selectUsers = handleData.map((v) => {
			return v.name
		})
		switch (type) {
			case 'together':
				console.log(123)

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
				bus.$emit('openSelectorRightSuccess', {
					commonUsers,
					selectUsers
				})
				break
		}
	}

	onBeforeUnmount(() => {
		bus.$off('openUserSelectorplus', openUserSelectorplusFn)
	})
</script>

<style lang="scss" scoped></style>
