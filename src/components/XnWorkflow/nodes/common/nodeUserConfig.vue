<!--
 * @Descripttion: 审批节点人员配置项
 * @Author: 付柏磊
 * @Date: 2024-10-17 15:09:53
 * @LastEditors: 付柏磊
 * @LastEditTime: 2024-10-17 15:09:53
-->
<template>
	<div>
		<div v-show="!nodeLegal" style="margin-bottom: 10px">
			<a-alert message="请配置节点相关人员！" type="error" />
		</div>
		<a-form layout="vertical" :model="userTypeForm" ref="userTypeFormRef">
			<div class="mb-3">
				<span class="left-span-label">选择审批人员类型</span>
			</div>
			<a-radio-group v-model:value="userSelectionType" style="width: 100%">
				<a-row style="padding-bottom: 10px">
					<a-col :span="8">
						<a-radio value="ORG" @click="selectionClick('ORG')">机构</a-radio>
					</a-col>
					<a-col :span="8">
						<a-radio value="ROLE" @click="selectionClick('ROLE')">角色</a-radio>
					</a-col>
					<a-col :span="8">
						<a-radio value="POSITION" @click="selectionClick('POSITION')">职位</a-radio>
					</a-col>
				</a-row>
				<a-row style="padding-bottom: 10px">
					<a-col :span="8">
						<a-radio value="ORG_LEADER" @click="selectionClick('ORG_LEADER')">部门主管</a-radio>
					</a-col>
					<a-col :span="8">
						<a-radio value="SUPERVISOR" @click="selectionClick('SUPERVISOR')">上级主管</a-radio>
					</a-col>
					<a-col :span="8">
						<a-radio value="MUL_LEVEL_SUPERVISOR" @click="selectionClick('MUL_LEVEL_SUPERVISOR')">连续多级主管</a-radio>
					</a-col>
				</a-row>
				<a-row style="padding-bottom: 10px">
					<a-col :span="8">
						<a-radio value="USER" @click="selectionClick('USER')">用户</a-radio>
					</a-col>
					<a-col :span="8">
						<a-radio value="FORM_USER" @click="selectionClick('FORM_USER')">表单内的人</a-radio>
					</a-col>
					<a-col :span="8">
						<a-radio value="FORM_USER_SUPERVISOR" @click="selectionClick('FORM_USER_SUPERVISOR')"
							>表单内的人上级主管</a-radio
						>
					</a-col>
				</a-row>
				<a-row style="padding-bottom: 10px">
					<a-col :span="8">
						<a-radio value="FORM_USER_MUL_LEVEL_SUPERVISOR" @click="selectionClick('FORM_USER_MUL_LEVEL_SUPERVISOR')"
							>表单内的人连续多级主管</a-radio
						>
					</a-col>
					<a-col :span="8">
						<a-radio value="INITIATOR" @click="selectionClick('INITIATOR')">发起人</a-radio>
					</a-col>
					<a-col :span="8">
						<a-radio value="CUSTOM" @click="selectionClick('CUSTOM')">发起人自选</a-radio>
					</a-col>
				</a-row>
			</a-radio-group>
			<a-form-item
				class="mt-2"
				v-if="
					recordData.formType === 'DEFINE' &&
					(userSelectionType === 'FORM_USER' ||
						userSelectionType === 'FORM_USER_SUPERVISOR' ||
						userSelectionType === 'FORM_USER_MUL_LEVEL_SUPERVISOR')
				"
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
			<template v-if="recordData.formType === 'DEFINE' && userSelectionType === 'CUSTOM'">
				<a-form-item class="mt-2" name="selectMode">
					<template #label> 审批人数量 </template>
					<a-select
						style="width: 50%"
						@change="(val) => handleSelectModeChange(val, 'selectMode')"
						:rules="[{ required: true, message: '请选择审批人数量' }]"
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
						@change="(val) => handleSelectModeChange(val, 'isRequired')"
						:rules="[{ required: true, message: '请选择审批人数量' }]"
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
				<a-form-item class="mt-2" name="userType">
					<template #label> 审批人类型 </template>
					<a-select
						style="width: 50%"
						@change="(val) => handleSelectModeChange(val, 'userType')"
						:rules="[{ required: true, message: '请选择审批人类型' }]"
						v-model:value="userTypeForm.userType"
						placeholder=""
						:options="[
							{
								label: '分管领导',
								value: '副总'
							},
							{
								label: '公司领导',
								value: '公司领导'
							},
							{
								label: '审核人',
								value: ''
							},
							{
								label: '区域经理',
								value: '区域经理'
							}
						]"
					/>
				</a-form-item>
			</template>

			<div v-if="seleType" class="mt-2">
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
			<a-form-item
				class="mt-2"
				v-if="
					userSelectionType === 'SUPERVISOR' ||
					userSelectionType === 'FORM_USER_SUPERVISOR' ||
					userSelectionType === 'MUL_LEVEL_SUPERVISOR' ||
					userSelectionType === 'FORM_USER_MUL_LEVEL_SUPERVISOR'
				"
				:label="
					userSelectionType === 'SUPERVISOR' || userSelectionType === 'FORM_USER_SUPERVISOR'
						? '上级主管级别'
						: '审批终点主管级别'
				"
				name="levelSupervisor"
				:rules="[{ required: true, message: '请选择主管级别' }]"
			>
				<a-select
					style="width: 50%"
					v-model:value="userTypeForm.levelSupervisor"
					placeholder="请选择主管级别"
					@change="levelSupervisorChange"
					:options="levelSupervisorList"
				/>
			</a-form-item>
		</a-form>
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
	<form-user-selector ref="formUserSelectorRef" :form-field-list="formFieldListValue" @click="formUserClick" />
</template>

<script setup name="nodeUserConfig">
	import { cloneDeep, isEmpty } from 'lodash-es'
	import config from '@/components/XnWorkflow/nodes/config/config'
	import FormUserSelector from '../prop/formUserSelector.vue'
	import RoleSelectorPlus from '@/components/Selector/roleSelectorPlus.vue'
	import UserSelectorPlus from '@/components/Selector/userSelectorPlus.vue'
	import PosSelectorPlus from '@/components/Selector/posSelectorPlus.vue'
	import OrgSelectorPlus from '@/components/Selector/orgSelectorPlus.vue'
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
	const form = computed({
		get() {
			return props.modelForm
		},
		set(value) {
			emits('update:modelForm', value)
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
	const userSelectionTypeList = cloneDeep(config.userTaskConfig.userSelectionTypeList)
	// 主管级别
	const levelSupervisorList = cloneDeep(config.userTaskConfig.levelSupervisorList)
	const roleSelectorPlusRef = ref()
	const userSelectorPlusRef = ref()
	const posSelectorPlusRef = ref()
	const orgSelectorPlusRef = ref()
	const formUserSelectorRef = ref()
	const recordData = inject('recordData')
	const selectorApiFunction = inject('selectorApiFunction')
	const formFieldListValue = inject('formFieldListValue')
	const seleType = ref(false)
	const levelSupervisorChange = (value) => {
		form.value.properties.participateInfo[0].value = value
	}
	const handleSelectModeChange = (value, type) => {
		form.value.properties.participateInfo[0].extJson[type] = value
	}
	// 打开各种选择器
	const openSelector = () => {
		let type = userSelectionType.value
		let data = form.value.properties.participateInfo
		if (type === 'ROLE') {
			roleSelectorPlusRef.value.showRolePlusModal(data)
		}
		if (type === 'USER') {
			userSelectorPlusRef.value.showUserPlusModal(data)
		}
		if (type === 'POSITION') {
			posSelectorPlusRef.value.showPosPlusModal(data)
		}
		if (type === 'ORG') {
			orgSelectorPlusRef.value.showOrgPlusModal(data)
		}
		if (type === 'FORM_USER' || type === 'FORM_USER_SUPERVISOR' || type === 'FORM_USER_MUL_LEVEL_SUPERVISOR') {
			formUserSelectorRef.value.showFormUserModal(data[0])
		}
	}
	const nodeLegal = ref(false)
	// 校验节点是否合法
	function isNodeLegal() {
		if (form.value.properties.participateInfo.length > 0) {
			if (isEmpty(form.value.properties.participateInfo[0].label)) {
				nodeLegal.value = false
				return false
			} else {
				// 再看看默认转交人是否OK
				// eslint-disable-next-line no-lonely-if
				if (form.value.properties.configInfo.userTaskEmptyApproveType === 'AUTO_TURN') {
					if (!isEmpty(form.value.properties.configInfo.userTaskEmptyApproveUser)) {
						nodeLegal.value = true
						return true
					} else {
						nodeLegal.value = false
						return false
					}
				} else {
					nodeLegal.value = true
					return true
				}
			}
		} else {
			nodeLegal.value = false
			return false
		}
	}
	// 公共回调方法，因为它们返回的数据结构一致
	const callBack = (value) => {
		if (isEmpty(value.label)) {
			nodeLegal.value = false
		} else {
			form.value.properties.participateInfo[0] = value
		}
		isNodeLegal()
	}
	// 表单内的人选择器回调
	const formUserClick = (value) => {
		if (value) {
			const participateInfo = form.value.properties.participateInfo[0].key
			const result = []
			const obj = {}
			if (participateInfo === 'FORM_USER_SUPERVISOR' || participateInfo === 'FORM_USER_MUL_LEVEL_SUPERVISOR') {
				obj.key = participateInfo
				obj.label = userSelectionTypeList.filter((item) => item.value === participateInfo)[0].label
				obj.value = userTypeForm.value.levelSupervisor
				const extJson = {
					key: 'FORM_USER',
					label: '表单内的人',
					value: value.model
				}
				obj.extJson = JSON.stringify(extJson)
			} else {
				obj.key = 'FORM_USER'
				obj.label = userSelectionTypeList.filter((item) => item.value === 'FORM_USER')[0].label
				obj.value = value.model
			}
			result.push(obj)
			form.value.properties.participateInfo = result
		} else {
			nodeLegal.value = false
		}
		isNodeLegal()
	}
	// 监听自定义表单人员输入
	const customFormUser = () => {
		if (userTypeForm.value.formUser) {
			const participateInfo = form.value.properties.participateInfo[0].key
			const result = []
			const obj = {}
			if (participateInfo === 'FORM_USER_SUPERVISOR' || participateInfo === 'FORM_USER_MUL_LEVEL_SUPERVISOR') {
				obj.key = participateInfo
				obj.label = userSelectionTypeList.filter((item) => item.value === participateInfo)[0].label
				obj.value = userTypeForm.value.levelSupervisor
				const extJson = {
					key: 'FORM_USER',
					label: '表单内的人',
					value: userTypeForm.value.formUser
				}
				obj.extJson = JSON.stringify(extJson)
			} else {
				obj.key = 'FORM_USER'
				obj.label = userSelectionTypeList.filter((item) => item.value === 'FORM_USER')[0].label
				obj.value = userTypeForm.value.formUser
			}
			result.push(obj)
			form.value.properties.participateInfo = result
			nodeLegal.value = false
		} else {
			form.value.properties.participateInfo = []
			nodeLegal.value = true
		}
		isNodeLegal()
	}
	const selectionClick = (value) => {
		const type = value
		const result = []
		form.value.properties.participateInfo = []
		const obj = {}
		obj.key = type
		obj.label = ''
		obj.value = ''
		if (type === 'ORG_LEADER' || type === 'INITIATOR') {
			// 部门主管 发起人
			seleType.value = false
			obj.label = userSelectionTypeList.filter((item) => item.value === type)[0].label
			obj.value = userSelectionTypeList.filter((item) => item.value === type)[0].label + ':${' + type + '}'
		} else if (type === 'SUPERVISOR' || type === 'MUL_LEVEL_SUPERVISOR') {
			seleType.value = false
			// 直属主管 连续多级审批 默认选中直接主管
			obj.label = userSelectionTypeList.filter((item) => item.value === type)[0].label
			obj.value = userTypeForm.value.levelSupervisor
		} else if (type === 'FORM_USER') {
			seleType.value = recordData.value.formType === 'DESIGN'
		} else if (type === 'FORM_USER_SUPERVISOR' || type === 'FORM_USER_MUL_LEVEL_SUPERVISOR') {
			seleType.value = recordData.value.formType === 'DESIGN'
		} else if (type === 'CUSTOM') {
			seleType.value = false
			obj.label = '发起人自选'
			obj.value = '发起人自选:${CUSTOM}'
			obj.extJson = {
				selectMode: userTypeForm.value.selectMode,
				isRequired: userTypeForm.value.isRequired,
				userType: userTypeForm.value.userType,
				selectType: 'user'
			}
		} else {
			seleType.value = true
		}
		result.push(obj)
		form.value.properties.participateInfo = result

		// 清空自定义表单内的人员输入框
		userTypeForm.value.formUser = ''

		isNodeLegal()
	}

	defineExpose({
		seleType,
		isNodeLegal
	})
</script>

<style scoped lang="scss"></style>
