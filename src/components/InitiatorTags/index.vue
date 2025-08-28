<template>
	<div id="printArea" style="max-width: 1000px; margin-left: 26px" v-if="props.data&&props.data.length > 0">
		<h4>自选审批人</h4>
		<JkForm>
			<template v-for="item in props.data">
				<tr>
					<JkFormItem :label="item.label">
						<div style="min-height: 40px">
							<el-tag
								v-if="item.value.length > 0"
								v-for="i in item.value"
								size="large"
								style="margin: 5px"
								type="info"
								>{{ allUserObj[i]?.name }}</el-tag
							>
						</div>
					</JkFormItem>
				</tr>
			</template>
		</JkForm>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import _ from 'lodash'
	const props = defineProps({
		data: {
			type: Array,
			default: () => []
		}
	})
	const allUserObj = ref(_.keyBy(tool.data.get('allUserList') || [], 'id'))
</script>
<style scoped lang="scss">
	@import '@/style/printArea.scss';
</style>
