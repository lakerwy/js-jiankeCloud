<!--
 * @Descripttion: 抄送节点-抄送配置
 * @Author: 付柏磊
 * @Date: 2024-10-17 15:43:46
 * @LastEditors: 付柏磊
 * @LastEditTime: 2024-10-17 15:43:46
-->
<template>
	<div>
		<a-form layout="vertical" :model="userTypeForm">
			<div v-show="!nodeLegal" style="margin-bottom: 10px">
				<a-alert message="请选择抄送人员！" type="error" />
			</div>
			<div class="mb-2">
				<span class="left-span-label">选择要抄送的人员</span>
			</div>
			<a-radio-group v-model:value="userSelectionType" style="width: 100%">
				<a-row style="padding-bottom: 10px">
					<a-col :span="8" v-for="item in userSelectionTypeList" :key="item.value">
						<a-radio :value="item.value" @click="selectionClick(item.value)">
							{{ item.label }}
						</a-radio>
					</a-col>
				</a-row>
			</a-radio-group>
			<a-form-item v-if="['ROLE', 'USER'].includes(userSelectionType)">
				<a-button class="mt-2" type="primary" size="small" round @click="openSelector">
					<template #icon>
						<search-outlined />
					</template>
					选择
				</a-button>
				<p />
				<!-- <prop-tag :tag-list="getTagList('USER')" /> -->
				<prop-tag
					v-if="form.properties.participateInfo.length > 0 && form.properties.participateInfo[0].value !== ''"
					:tag-list="form.properties.participateInfo[0]"
				/>
			</a-form-item>
			<a-form-item v-if="recordData.formType === 'DESIGN' && userSelectionType === 'FORM_USER'">
				<div class="mt-2">
					<a-button type="primary" @click="openSelector" size="small">
						<template #icon>
							<search-outlined />
						</template>
						选择
					</a-button>
				</div>
				<div class="mt-2">
					<prop-tag
						v-if="form.properties.participateInfo.length > 0 && form.properties.participateInfo[0].value !== ''"
						:tag-list="form.properties.participateInfo[0]"
					/>
				</div>
			</a-form-item>
			<a-form-item
				class="mt-2"
				v-if="recordData.formType === 'DEFINE' && userSelectionType === 'FORM_USER'"
				name="formUser"
				:rules="[{ required: true, message: '请输入人员变量' }]"
			>
				<template #label>
					<a-tooltip>
						<template #title>单个字段可以采用：字段名，多个采用：字段名1,字段名2,字段名3</template>
						<question-circle-outlined />
						人员变量：
					</a-tooltip>
				</template>
				<a-input
					style="width: 50%"
					v-model:value="userTypeForm.formUser"
					allow-clear
					@input="customFormUser"
					@keyup.enter="customFormUser"
					placeholder="请输入人员变量"
				/>
			</a-form-item>

			<!-- 发起人自选变量 -->
			<template v-if="recordData.formType === 'DEFINE' && userSelectionType === 'CUSTOM'">
				<a-form-item class="mt-2" name="selectMode">
					<template #label> 审批人数量 </template>
					<a-select
						style="width: 50%"
						:rules="[{ required: true, message: '请选择审批人数量' }]"
						@change="(val) => selectModeChange(val, 'selectMode')"
						v-model:value="userTypeForm.selectMode"
						placeholder="请选择审批人数量"
						:options="[
							{
								label: '自选单个',
								value: 'single'
							},
							{
								label: '自选多个',
								value: 'multiple'
							}
						]"
					/>
				</a-form-item>
				<a-form-item class="mt-2" name="isRequired">
					<template #label> 是否必填 </template>
					<a-select
						style="width: 50%"
						:rules="[{ required: true, message: '请选择审批人数量' }]"
						@change="(val) => selectModeChange(val, 'isRequired')"
						v-model:value="userTypeForm.isRequired"
						placeholder=""
						:options="[
							{
								label: '是',
								value: 'YES'
							},
							{
								label: '否',
								value: 'NO'
							}
						]"
					/>
				</a-form-item>
			</template>
		</a-form>
	</div>
	<form-user-selector ref="formUserSelectorRef" :form-field-list="formFieldListValue" @click="userCallBack" />
	<!-- 角色 -->
	<role-selector-plus
		ref="roleSelectorPlusRef"
		:org-tree-api="selectorApiFunction.orgTreeApi"
		:role-page-api="selectorApiFunction.rolePageApi"
		:checked-role-list-api="selectorApiFunction.checkedRoleListApi"
		:data-is-converter-flw="true"
		@onBack="userCallBack"
	/>

	<!-- 人员 -->
	<user-selector-plus
		ref="userSelectorPlusRef"
		:org-tree-api="selectorApiFunction.orgTreeApi"
		:user-page-api="selectorApiFunction.userPageApi"
		:checked-user-list-api="selectorApiFunction.checkedUserListApi"
		:data-is-converter-flw="true"
		@onBack="userCallBack"
	/>
</template>

<script setup name="nodeCopyConfig">
	import FormUserSelector from '../prop/formUserSelector.vue'
	import RoleSelectorPlus from '@/components/Selector/roleSelectorPlus.vue'
	import UserSelectorPlus from '@/components/Selector/userSelectorPlus.vue'
	import { cloneDeep, isEmpty } from 'lodash-es'
	import config from '@/components/XnWorkflow/nodes/config/config'
	import PropTag from '../prop/propTag.vue'

	const props = defineProps({
		modelValue: Object,
		modelForm: Object,
		modelType: {
			type: String,
			default: ''
		}
	})
	const emits = defineEmits(['update:modelValue', 'update:modelType', 'update:modelForm'])
	const userTypeForm = computed({
		get() {
			return props.modelValue
		},
		set(value) {
			emits('update:modelValue', value)
		}
	})
	const userSelectionType = computed({
		get() {
			return props.modelType
		},
		set(value) {
			emits('update:modelType', value)
		}
	})

	const form = computed({
		get() {
			return props.modelForm
		},
		set(value) {
			emits('update:modelForm', value)
		}
	})
	const nodeLegal = ref(false)
	if (['CUSTOM', 'INITIATOR'].includes(userSelectionType.value)) {
		nodeLegal.value = true
	}
	const userSelectionTypeList = cloneDeep(config.serviceTaskConfig.userSelectionTypeList)
	const recordData = inject('recordData')
	const formFieldListValue = inject('formFieldListValue')
	const selectorApiFunction = inject('selectorApiFunction')
	// 选择抄送人员类型
	const selectionClick = (value) => {
		userSelectionType.value = value

		nodeLegal.value = false
		if (value === 'CUSTOM') {
			form.value.properties.participateInfo = [
				{
					key: value,
					label: '发起人自选',
					value: '发起人自选:${CUSTOM}',
					extJson: {
						selectMode: 'single',
						isRequired: 'YES',
						selectType: 'user'
					}
				}
			]
			userTypeForm.value = { selectMode: 'single', isRequired: 'YES' }
			nodeLegal.value = true
		} else if (value === 'INITIATOR') {
			form.value.properties.participateInfo = [
				{
					key: value,
					label: '发起人',
					value: '发起人'
				}
			]
			nodeLegal.value = true
		} else {
			form.value.properties.participateInfo = []
		}
	}

	const roleSelectorPlusRef = ref()
	const userSelectorPlusRef = ref()
	const formUserSelectorRef = ref()
	// 打开选择器
	const openSelector = () => {
		let data = form.value.properties.participateInfo
		if (userSelectionType.value === 'USER') {
			userSelectorPlusRef.value.showUserPlusModal(data)
		} else if (userSelectionType.value === 'ROLE') {
			roleSelectorPlusRef.value.showRolePlusModal(data)
		} else if (userSelectionType.value === 'FORM_USER') {
			formUserSelectorRef.value.showFormUserModal(data[0])
		}
	}
	// 获取tag标签的内容
	const getTagList = (type) => {
		const participateInfo = form.value.properties.participateInfo

		if (participateInfo.length > 0) {
			const obj = participateInfo.find((item) => item.key === type)
			if (isEmpty(obj.label)) {
				return undefined
			} else {
				return obj
			}
		} else {
			return undefined
		}
	}
	// 监听自定义表单人员输入
	const customFormUser = () => {
		if (userTypeForm.value.formUser) {
			form.value.properties.participateInfo = [
				{
					key: 'FORM_USER',
					label: '表单内的人',
					value: userTypeForm.value.formUser
				}
			]
			nodeLegal.value = true
		} else {
			nodeLegal.value = false
		}
	}
	function selectModeChange(val, type) {
		form.value.properties.participateInfo[0].extJson[type] = val
	}
	// 选择器回调
	const userCallBack = (value) => {
		if (isEmpty(value.label)) {
			nodeLegal.value = false
		} else {
			nodeLegal.value = true
		}
		if (userSelectionType.value === 'USER' || userSelectionType.value === 'ROLE') {
			form.value.properties.participateInfo[0] = value
		} else if (userSelectionType.value === 'FORM_USER') {
			form.value.properties.participateInfo = [
				{
					key: 'FORM_USER',
					label: userSelectionTypeList.value.filter((item) => item.value === 'FORM_USER')[0].label,
					value: value.model
				}
			]
		}
	}
	defineExpose({
		nodeLegal
	})
</script>

<style scoped lang="scss"></style>
