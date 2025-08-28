<template>
	<xn-form-container
		title="详情"
		:width="drawerWidth"
		:visible="visible"
		:destroy-on-close="true"
		:bodyStyle="{ 'padding-top': '0px' }"
		:footer="null"
		@close="onClose"
	>
		<div style="position: absolute; top: 15px; right: 15px" flex="">
			<FlowCopy :processInstanceId="recordData.id" />
			<el-button id="btn-print" type="primary" class="el-icon-printer btn-print" v-print="'#printForm'">
				打印
			</el-button>
		</div>
		<a-tabs v-model:activeKey="activeKey">
			<a-tab-pane key="flowForm" tab="表单">
				<div id="printForm">
					<process-detail-state-img :state-code="recordData.stateCode" />
					<snowy-form-build v-if="formType === 'DESIGN'" ref="formBuildRef" :value="jsonData" />
					<component
						v-else-if="formType === 'DEFINE'"
						:is="customFormsLayouts"
						:value="initiatorDataJson"
						:disabled="true"
					/>
					<InitiatorTags :data="initiatorSelectData"></InitiatorTags>

					<ProcessTable
						v-if="formType === 'DEFINE'"
						:commentList="commentList"
						@deleteComment="visible = false"
					></ProcessTable>
					<div v-else>
						<a-empty :image="Empty.PRESENTED_IMAGE_SIMPLE" description="流程表单类型不正确，请联系管理员重置流程。" />
					</div>
				</div>
			</a-tab-pane>
			<a-tab-pane key="flowChart" tab="流程图">
				<flow-chart v-model="modelDesignData" />
			</a-tab-pane>
			<!-- <a-tab-pane key="flowTrunRecord" tab="流转记录">
				<timeline-form :commentList="commentList" />
			</a-tab-pane> -->
			<a-tab-pane key="addComment" tab="添加评论">
				<processComment :recordData="recordData"></processComment>
			</a-tab-pane>
		</a-tabs>
	</xn-form-container>
</template>

<script setup name="myApplyDetail">
	import processComment from '../../process/processComment.vue'
	import processApi from '@/api/flw/processApi'
	import { nextTick } from 'vue'
	import { Empty } from 'ant-design-vue'
	import FlowChart from '@/components/XnWorkflow/chart/index.vue'
	import ProcessDetailStateImg from '../../process/processDetailStateImg.vue'
	import TimelineForm from '../../process/timelineForm.vue'
	import { loadComponent } from '@/components/XnWorkflow/customForm'
	import workFlowUtils from '@/components/XnWorkflow/nodes/utils'
	import ProcessTable from '../../customform/components/processTable.vue'
	import tool from '@/utils/tool'

	const visible = ref(false)
	const recordData = ref({})

	const activeKey = ref('flowForm')
	const formType = ref('DESIGN')
	const customFormsLayouts = ref()
	const formBuildRef = ref()
	const initiatorDataJson = ref()
	const jsonData = ref({})
	const modelDesignData = ref({})
	const commentList = ref([])
	// 流程状态
	const stateCode = ref()
	const initiatorSelectData = ref([])
	provide('tableList', commentList)
	provide('stateCode', stateCode)

	// 自动获取宽度，默认获取浏览器的宽度的90%
	let drawerWidth = '1100'

	const onOpen = (record) => {
		recordData.value = record
		stateCode.value = record.stateCode

		visible.value = true
		// 获取详情
		const param = {
			id: record.id
		}
		processApi.processDetail(param).then((data) => {
			modelDesignData.value = workFlowUtils.coalesceDataListChildNode(
				JSON.parse(data.initiatorModelJson),
				data.commentList
			)
			commentList.value = data.commentList
			formType.value = data.formType
			initiatorSelectData.value = data.initiatorSelectData ? JSON.parse(data.initiatorSelectData) : []
			// 判断表单类型
			if (data.formType === 'DESIGN') {
				jsonData.value = workFlowUtils.convFormComponentsDisabled(JSON.parse(data.initiatorFormJson))
				const formData = Object.values(JSON.parse(data.initiatorDataJson))[0]
				nextTick(() => {
					// 设置表单参数
					formBuildRef.value.setData(formData)
				})
			} else if (data.formType === 'DEFINE') {
				// 注意这里用全局配置的表单
				const formUrl = modelDesignData.value.properties.configInfo.processUserTaskFormUrl
				customFormsLayouts.value = loadComponent(formUrl)
				let tempValue = JSON.parse(data.initiatorDataJson)
				initiatorDataJson.value = tool.serializeOrDeserialize({ ...tempValue }, false)
			}
		})
	}
	// 关闭抽屉
	const onClose = () => {
		recordData.value = {}
		activeKey.value = 'flowForm'
		visible.value = false

		// 财务报销不显示打印按钮
		document.querySelector('#btn-print').style.display = 'block'
	}

	provide('onClose', onClose)
	defineExpose({
		onOpen
	})
</script>
