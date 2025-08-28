<template>
	<div>
		<user-selector-plus
			ref="userselectorPlusRef"
			:org-tree-api="selectorApiFunction.orgTreeApi"
			:user-page-api="selectorApiFunction.userPageApi"
			:checked-user-list-api="selectorApiFunction.checkedUserListApi"
			@onBack="userCallBack"
			:limit="limit"
		/>
	</div>
</template>

<script setup>
	import roleApi from '@/api/sys/roleApi'
	import userSelectorPlus from '@/components/Selector/userSelectorPlus.vue'
	import userCenterApi from '@/api/sys/userCenterApi'
	const userselectorPlusRef = ref()
	const props = defineProps(['limit'])
	const limit = props.limit

	const emit = defineEmits(['getCallBack'])
	// 打开用户选择器
	const openRoleUserSelector = (val) => {
		const ids = val
			? val.map((v) => {
					return v.id
				})
			: []
		// 打开人员选择器的时候，缓存一个记录数据
		userselectorPlusRef.value.showUserPlusModal(ids)
	}
	// 人员选择器回调
	const userCallBack = async (value) => {
		emit('getCallBack', value)
	}
	// 传递设计器需要的API

	const selectorApiFunction = {
		orgTreeApi: (param) => {
			return roleApi.roleOrgTreeSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		},
		userPageApi: (param) => {
			return roleApi.roleUserSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		},
		checkedUserListApi: (param) => {
			return userCenterApi.userCenterGetUserListByIdList(param).then((data) => {
				return Promise.resolve(data)
			})
		}
	}
	defineExpose({
		openRoleUserSelector
	})
</script>

<style lang="scss" scoped></style>
