<template>
	<div>
		<div v-show="formVerify" style="margin-bottom: 10px">
			<a-alert message="请切换标签查看，填写完必填项！" type="error" />
		</div>
		<div v-show="alertShow" style="margin-bottom: 10px">
			<a-alert message="未选择任何类型的人员配置，默认所有人均可参与此流程。" type="warning" />
		</div>
		<div class="mb-2">
			<span class="left-span-label">配置使用该流程的人员</span>
		</div>
		<a-button type="primary" round @click="selectionParticipants('ORG')" size="small">
			<plus-outlined />
			选择机构
		</a-button>
		<p />
		<prop-tag :tagList="getTagList('ORG')" />
		<a-divider />
		<a-button type="primary" round @click="selectionParticipants('ROLE')" size="small">
			<plus-outlined />
			选择角色
		</a-button>
		<p />
		<prop-tag :tagList="getTagList('ROLE')" />
		<a-divider />
		<a-button type="primary" round @click="selectionParticipants('USER')" size="small">
			<plus-outlined />
			选择用户
		</a-button>
		<p />
		<prop-tag :tagList="getTagList('USER')" />
		<a-divider />
	</div>
	<role-selector-plus
		ref="roleSelectorPlusRef"
		:org-tree-api="selectorApiFunction.orgTreeApi"
		:role-page-api="selectorApiFunction.rolePageApi"
		:checked-role-list-api="selectorApiFunction.checkedRoleListApi"
		:data-is-converter-flw="true"
		@onBack="callBack"
	/>
	<user-selector-plus
		ref="userSelectorPlusRef"
		:org-tree-api="selectorApiFunction.orgTreeApi"
		:user-page-api="selectorApiFunction.userPageApi"
		:checked-user-list-api="selectorApiFunction.checkedUserListApi"
		:data-is-converter-flw="true"
		@onBack="callBack"
	/>
	<pos-selector-plus
		ref="posSelectorPlusRef"
		:org-tree-api="selectorApiFunction.orgTreeApi"
		:pos-page-api="selectorApiFunction.posPageApi"
		:checked-pos-list-api="selectorApiFunction.checkedPosListApi"
		:data-is-converter-flw="true"
		@onBack="callBack"
	/>
	<org-selector-plus
		ref="orgSelectorPlusRef"
		:org-tree-api="selectorApiFunction.orgTreeApi"
		:org-page-api="selectorApiFunction.orgPageApi"
		:checked-org-list-api="selectorApiFunction.checkedOrgListApi"
		:data-is-converter-flw="true"
		@onBack="callBack"
	/>
</template>

<script setup name="personnel">
	import roleSelectorPlus from '@/components/Selector/roleSelectorPlus.vue'
	import userSelectorPlus from '@/components/Selector/userSelectorPlus.vue'
	import posSelectorPlus from '@/components/Selector/posSelectorPlus.vue'
	import orgSelectorPlus from '@/components/Selector/orgSelectorPlus.vue'

	const props = defineProps({
		modelValue: {
			type: Object,
			default: () => {}
		},
		formVerify: {
			type: Boolean,
			default: false
		},
		alertShow: {
			type: Boolean,
			default: false
		}
	})
	const form = ref({})
	watch(
		() => props.modelValue,
		(newValue, oldValue) => {
			if (newValue) {
				nextTick(() => {
					form.value = newValue
				})
			}
		},
		{ deep: true, immediate: true }
	)

	const orgSelectorPlusRef = ref()
	const roleSelectorPlusRef = ref()
	const userSelectorPlusRef = ref()
	const posSelectorPlusRef = ref()
	const emit = defineEmits(['update:modelValue'])
	// 选择参与人
	const selectionParticipants = (type) => {
		let participateInfo = form.value.properties.participateInfo
		let data = []
		if (participateInfo.length > 0) {
			participateInfo.forEach((item) => {
				if (item.key === type) {
					data.push(item)
				}
			})
		}
		if (type === 'ORG') {
			orgSelectorPlusRef.value.showOrgPlusModal(data)
		}
		if (type === 'ROLE') {
			roleSelectorPlusRef.value.showRolePlusModal(data)
		}
		if (type === 'POSITION') {
			posSelectorPlusRef.value.showPosPlusModal(data)
		}
		if (type === 'USER') {
			userSelectorPlusRef.value.showUserPlusModal(data)
		}
	}
	// 回调函数，这几个选择人员相关的设计器，都是的
	const callBack = (value) => {
		let participateInfo = form.value.properties.participateInfo
		if (participateInfo.length > 0) {
			let mark = 0
			for (let a = 0; a < participateInfo.length; a++) {
				if (value.key === participateInfo[a].key) {
					if (value.label === '') {
						participateInfo.splice(a, 1)
					} else {
						participateInfo[a] = value
					}
					mark = 1
				}
			}
			if (mark === 0) {
				participateInfo.push(value)
			}
		} else {
			form.value.properties.participateInfo.push(value)
			emit('update:modelValue', form.value)
		}
	}
	// 获取tag标签的内容
	const getTagList = (type) => {
		const participateInfo = form.value?.properties?.participateInfo
		if (participateInfo?.length >= 0) {
			return participateInfo.find((item) => item.key === type)
		} else {
			return undefined
		}
	}
	const selectorApiFunction = inject('selectorApiFunction')
</script>

<style scoped lang="scss"></style>
