<template>
	<div v-if="isShow()" id="printArea" style="max-width: 1000px; margin-left: 30px">
		<h4>自选审批人</h4>
		<JkForm>
			<template v-for="(item, index) in activities">
				<tr>
					<JkFormItem :label="item.title" :required="isRequired(item)">
						<JkUserSelect
							:limit="item.participateInfo[0].extJson.selectMode == 'single' ? 1 : null"
							v-model="item.userlist"
							:userType="item.participateInfo[0].extJson.userType || ''"
						></JkUserSelect>
					</JkFormItem>
				</tr>
			</template>
		</JkForm>
	</div>
</template>

<script setup>
	import { Swall } from '@/utils/common'

	const props = defineProps({
		propsData: {
			type: Object,
			default: () => {}
		},
		disabled: {
			type: Boolean,
			default: false
		}
	})
	const initiatorSelectData = ref([])
	const activities = ref([])

	function isShow() {
		//判断是否有自选审批人这个节点
		const node = props.propsData
		if (node) {
			const activities = flattenData(node)
			return activities.some(
				(item) => item.actionType !== 'endEvent' && item.participateInfo && item.participateInfo[0]?.key === 'CUSTOM'
			)
		}
		return false
	}
	function flattenData(node, codeId) {
		const list = []

		function traverse(currentNode) {
			const { id, type, title, properties, conditionNodeList, childNode } = currentNode
			const activity = {
				id,
				actionType: type,
				title,
				participateInfo: properties?.participateInfo
			}

			if (
				activity.actionType &&
				activity.actionType !== 'sequenceFlow' &&
				activity.participateInfo?.[0]?.key === 'CUSTOM'
			) {
				list.push(activity)
			}

			if (type === 'exclusiveGateway') {
				if (conditionNodeList) {
					activity.branchList = conditionNodeList.map(({ title, id }) => ({ label: title, value: id }))
					activity.branchId = codeId || activity.branchList[0]?.value
					conditionNodeList.forEach(traverse)
				}
			} else if (type === 'parallelGateway') {
				if (conditionNodeList) conditionNodeList.forEach(traverse)
			}

			if (childNode) traverse(childNode)
		}

		traverse(node)
		return list
	}

	function isRequired(item) {
		return (
			['userTask', 'serviceTask'].includes(item.actionType) &&
			item.participateInfo &&
			item.participateInfo[0].key == 'CUSTOM' &&
			item.participateInfo[0].extJson.isRequired == 'YES'
		)
	}
	function checkInitiatorSelectData() {
		if (isShow()) {
			return new Promise((resolve, reject) => {
				//清空发起人自选数据
				initiatorSelectData.value = []
				activities.value.forEach((item) => {
					if (
						['userTask', 'serviceTask'].includes(item.actionType) &&
						item.participateInfo &&
						item.participateInfo[0].key === 'CUSTOM'
					) {
						if (item.userlist && item.userlist.length > 0) {
							initiatorSelectData.value.push({
								id: item.id,
								label: item.title,
								type: 'USER',
								value: item.userlist.map((item) => item.id)
							})
						} else if (isRequired(item)) {
							Swall('error', '请补全自选审批人')
							reject()
						}
					}
				})
				resolve()
			})
		}
	}
	onBeforeMount(() => {
		nextTick(() => {
			activities.value = flattenData(props.propsData)
		})
	})
	defineExpose({
		checkInitiatorSelectData,
		initiatorSelectData
	})
</script>
<style scoped lang="scss">
	@import '@/style/printArea.scss';
</style>
