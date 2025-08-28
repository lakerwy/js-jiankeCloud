<!--
 * @Descripttion: 审批节点审批配置项
 * @Author: 付柏磊
 * @Date: 2024-10-17 15:21:43
 * @LastEditors: 付柏磊
 * @LastEditTime: 2024-10-17 15:21:43
-->
<template>
	<div>
		<span class="left-span-label">配置审批方式</span>
		<a-form label-position="top" layout="vertical" class="mt-2">
			<!--							<div v-show="!nodeLegal" style="margin-bottom: 10px">-->
			<!--								<a-alert message="请配置节点相关人员！" type="error" />-->
			<!--							</div>-->
			<a-form-item label="任务节点类型">
				<a-radio-group v-model:value="form.properties.configInfo.userTaskType">
					<a-radio v-for="userTaskType in userTaskTypeList" :key="userTaskType.value" :value="userTaskType.value">{{
						userTaskType.label
					}}</a-radio>
				</a-radio-group>
			</a-form-item>
			<a-form-item label="审批退回类型">
				<a-radio-group v-model:value="form.properties.configInfo.userTaskRejectType">
					<a-radio
						v-for="userTaskRejectType in userTaskRejectTypeList"
						:key="userTaskRejectType.value"
						:value="userTaskRejectType.value"
						>{{ userTaskRejectType.label }}
					</a-radio>
					<br />
				</a-radio-group>
			</a-form-item>
			<a-form-item label="多人审批类型">
				<a-radio-group v-model:value="form.properties.configInfo.userTaskMulApproveType">
					<a-radio
						v-for="userTaskMulApproveType in userTaskMulApproveTypeList"
						:key="userTaskMulApproveType.value"
						:value="userTaskMulApproveType.value"
						>{{ userTaskMulApproveType.label }}
					</a-radio>
					<br />
				</a-radio-group>
			</a-form-item>
			<a-form-item label="审批人员为空时">
				<a-radio-group v-model:value="form.properties.configInfo.userTaskEmptyApproveType">
					<a-radio
						v-for="userTaskEmptyApproveType in userTaskEmptyApproveTypeList"
						:key="userTaskEmptyApproveType.value"
						:value="userTaskEmptyApproveType.value"
						@change="userTaskEmptyApproveTypeChange"
						>{{ userTaskEmptyApproveType.label }}
					</a-radio>
				</a-radio-group>
			</a-form-item>

			<a-form-item
				v-if="form.properties.configInfo.userTaskEmptyApproveType === 'AUTO_TURN'"
				label="审批人为空时转交人"
			>
				<p><a-button type="primary" size="small" @click="seleApproveUser">选择人员</a-button></p>
				<a-tag
					v-if="form.properties.configInfo.userTaskEmptyApproveUserArray.length > 0"
					color="orange"
					closable
					@close="closeApproveUserTag"
				>
					{{ form.properties.configInfo.userTaskEmptyApproveUserArray[0].name }}</a-tag
				>
			</a-form-item>

			<!-- 同意时指定审批人 -->
			<a-form-item label="同意时指定审批人">
				<a-radio-group v-model:value="form.properties.configInfo.userTaskPassAppointApprove">
					<a-radio value="APPOINT">指定 </a-radio>
					<a-radio value="NOT_APPOINT">不指定</a-radio>
				</a-radio-group>
			</a-form-item>

			<!-- 同意时指定审批人 -->
			<a-form-item label="是否参与去重">
				<a-radio-group v-model:value="form.properties.configInfo.userTaskEnableAutoDistinct">
					<a-radio :value="true">是 </a-radio>
					<a-radio :value="false">否</a-radio>
				</a-radio-group>
			</a-form-item>

			<!-- 指定人员再审 -->
			<a-form-item label="指定人员再审">
				<a-tree-select
					v-model:value="form.properties.configInfo.userTaskTwiceNode"
					style="width: 100%"
					:dropdown-style="{ maxHeight: '400px', overflow: 'auto' }"
					placeholder="请选择"
					allow-clear
					tree-default-expand-all
					:tree-data="treeDataTwice"
					tree-node-filter-prop="label"
				>
					{{ label }}
				</a-tree-select>
			</a-form-item>

			<!-- 指派某个节点 -->
			<a-form-item label="指派某个节点">
				<a-tree-select
					v-model:value="form.properties.configInfo.userTaskAssignedNode"
					style="width: 100%"
					:dropdown-style="{ maxHeight: '400px', overflow: 'auto' }"
					placeholder="请选择"
					allow-clear
					tree-default-expand-all
					:tree-data="treeDataTwice"
					tree-node-filter-prop="label"
				>
					{{ label }}
				</a-tree-select>
			</a-form-item>
		</a-form>
	</div>
	<user-selector-plus
		ref="userSelectorApproveRef"
		:org-tree-api="selectorApiFunction.orgTreeApi"
		:user-page-api="selectorApiFunction.userPageApi"
		:checked-user-list-api="selectorApiFunction.checkedUserListApi"
		:radio-model="true"
		@onBack="callBackApprove"
	/>
</template>

<script setup name="nodeAuditConfig">
	import { cloneDeep } from 'lodash-es'
	import config from '@/components/XnWorkflow/nodes/config/config'
	import UserSelectorPlus from '@/components/Selector/userSelectorPlus.vue'

	const props = defineProps({
		modelValue: Object,
		treeDataTwice: {
			type: Array,
			default: () => []
		}
	})
	const emits = defineEmits(['update:modelValue'])
	const form = computed({
		get() {
			return props.modelValue
		},
		set(value) {
			emits('update:modelValue', value)
		}
	})
	console.log('form', form.value)

	// 任务节点类型
	const userTaskTypeList = cloneDeep(config.userTaskConfig.userTaskTypeList)
	// 审批退回类型
	const userTaskRejectTypeList = cloneDeep(config.userTaskConfig.userTaskRejectTypeList)
	// 多人审批时类型
	const userTaskMulApproveTypeList = cloneDeep(config.userTaskConfig.userTaskMulApproveTypeList)
	// 审批人为空时类型
	const userTaskEmptyApproveTypeList = cloneDeep(config.userTaskConfig.userTaskEmptyApproveTypeList)

	const recordData = inject('recordData')
	const selectorApiFunction = inject('selectorApiFunction')
	// 清除转交人
	const closeApproveUserTag = () => {
		form.value.properties.configInfo.userTaskEmptyApproveUser = ''
		form.value.properties.configInfo.userTaskEmptyApproveUserArray = []
	}
	// 点击自动转交给某人单选时
	const userTaskEmptyApproveTypeChange = (value) => {
		const type = value.target.value
		if (type === 'AUTO_TURN') {
			// 赋值默认的管理员
			form.value.properties.configInfo.userTaskEmptyApproveUser = JSON.parse(recordData.value.extJson)[0].id
			form.value.properties.configInfo.userTaskEmptyApproveUserArray = JSON.parse(recordData.value.extJson)
		} else {
			// 置为空
			closeApproveUserTag()
		}
	}
	const userSelectorApproveRef = ref()
	// 选择转交人
	const seleApproveUser = () => {
		const data = [form.value.properties.configInfo.userTaskEmptyApproveUser]
		userSelectorApproveRef.value.showUserPlusModal(data)
	}
	// 选择转交人回调
	const callBackApprove = (value) => {
		form.value.properties.configInfo.userTaskEmptyApproveUser = value[0].id
		form.value.properties.configInfo.userTaskEmptyApproveUserArray = value
	}
</script>

<style scoped lang="scss"></style>
