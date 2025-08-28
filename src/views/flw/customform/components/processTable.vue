<template>
	<div style="width: 1000px; margin: auto">
		<h4 class="pt-4">流转记录 Approval Process</h4>
		<a-table
			class="pt-2"
			size="small"
			:columns="columns"
			:data-source="loadData"
			bordered
			:row-key="(record) => record.taskId"
			:pagination="false"
		>
			<template #bodyCell="{ column, record }">
				<template v-if="column.dataIndex === 'operateText'">
					<a-tag style="cursor: pointer" :color="getColor(record.operateType)" @click="handleClick(record)">{{
						record.operateText
					}}</a-tag>
				</template>
				<template v-if="column.dataIndex === 'attachmentList'">
					<a-popover title="附件列表" v-if="record.attachmentList.length > 0">
						<template #content>
							<a
								v-for="attachment in record.attachmentList"
								@click="previewFile(attachment, record.attachmentList)"
								:key="attachment.attachmentName"
								><p><file-outlined />{{ attachment.attachmentName }}</p></a
							>
						</template>
						<a-badge :count="record.attachmentList.length"> <file-outlined />附件</a-badge>
					</a-popover>
					<span v-else>无</span>
				</template>
			</template>
		</a-table>
		<timeline-form-file-preview ref="timelineFormFilePreviewRef" />
	</div>
</template>

<script setup name="timelineForm">
	import { Empty } from 'ant-design-vue'
	import TimelineFormFilePreview from '../../process/timelineFormFilePreview.vue'
	import tool from '@/utils/tool'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import taskApi from '@/api/flw/taskApi'
	import { Swall } from '@/utils/common'
	const userInfo = ref(tool.data.get('USER_INFO'))
	const timelineFormFilePreviewRef = ref()
	const props = defineProps({
		commentList: {
			type: Array,
			// eslint-disable-next-line vue/require-valid-default-prop
			default: [],
			required: true
		}
	})
	const loadData = inject('tableList')
	const emits = defineEmits(['deleteComment'])
	const columns = [
		{
			title: '节点名称',
			dataIndex: 'taskName',
			width: 100,
			ellipsis: true
		},
		{
			title: '操作人',
			dataIndex: 'userName',
			width: 100,
			ellipsis: true
		},
		{
			title: '操作类型',
			dataIndex: 'operateText',
			width: 100,
			align: 'center',
			ellipsis: true
		},
		{
			title: '意见',
			dataIndex: 'comment'
		},
		{
			title: '耗时',
			dataIndex: 'approveExpendHours',
			width: 100
		},
		{
			title: '附件',
			dataIndex: 'attachmentList',
			width: 80
		},
		{
			title: '操作时间',
			dataIndex: 'approveTime',
			width: 160
		}
	]
	// 预览文件
	const previewFile = (attachment, attachmentArray) => {
		const fileName = attachment.attachmentName
		const fileExtension = fileName.substring(fileName.lastIndexOf('.') + 1)
		const param = {
			downloadPath: attachment.previewUrl,
			suffix: fileExtension
		}
		timelineFormFilePreviewRef.value.onOpen(param, attachmentArray)
	}
	// 获取颜色
	const getColor = (value) => {
		if (value === 'START') {
			return '#1890FF'
		} else if (value === 'PASS') {
			return '#52C41A'
		} else if (value === 'REJECT') {
			return '#FF4D4F'
		} else if (value === 'BACK') {
			return '#BFBFBF'
		} else if (value === 'REVOKE') {
			return '#BFBFBF'
		} else if (value === 'JUMP') {
			return '#BFBFBF'
		} else if (value === 'TURN') {
			return '#BFBFBF'
		} else if (value === 'END') {
			return '#FF4D4F'
		} else if (value === 'COMMENT') {
			return '#8FBC8F'
		} else {
			return '#1890FF'
		}
	}
	async function handleClick(record) {
		const now = new Date().getTime()
		const time = new Date(record.approveTime).getTime()
		const canDeleteByPermission = hasPerm('flwCommentDelete')
		const isUserComment = record.operateType === 'COMMENT' && record.userId === userInfo.value.id
		const isWithinTimeLimit = now - time <= 120000

		if (canDeleteByPermission || (isUserComment && isWithinTimeLimit)) {
			ElMessageBox.confirm('是否删除评论吗？', '通知', {
				confirmButtonText: '确定',
				cancelButtonText: '取消',
				type: 'warning'
			})
				.then(async () => {
					const ret = await taskApi.deleteComment({
						commentId: record.commentId
					})
					if (ret.code === 200) {
						emits('deleteComment', record)
						Swall('success', '操作成功')
					}
				})
				.catch(() => {})
		} else if (isUserComment && !isWithinTimeLimit) {
			ElMessage.error('超过两分钟，不允许删除')
		}
	}
</script>
<style scoped>
	h4 {
		display: block;
		font-size: 1.2em;

		font-weight: bold;
	}
	.mt-4 {
		margin: 0 20px 10px 20px;
	}
	.timeline-comment-taskname {
		font-weight: 700;
	}
	.timeline-icon {
		margin-right: 5px;
	}
	.timeline-comment-div {
		border: 1px solid rgb(244 244 245);
		border-radius: 5px;
		background: rgb(244 244 245);
	}
	.timeline-comment-font {
		font-size: 12px;
	}
	.timeline-comment-datetime {
		color: rgb(188 189 190);
	}
</style>
