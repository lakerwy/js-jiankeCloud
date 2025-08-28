import XnNewUpload from '@/components/XnNewUpload/index.vue'

export function useAuditColumn({ editType, editIndex, formAudit, dbClickCell, auditBlur }) {
	const TableItme = ({ scope, type }) => {
		if (editType.value === type && editIndex.value === scope.$index) {
			return (
				<>
					<el-input
						type="textarea"
						autosize={{ minRows: 3, maxRows: 30 }}
						clearable
						onblur={() => {
							if (auditBlur) {
								console.log(auditBlur)
								auditBlur()
							}
						}}
						v-model={formAudit.value.content}></el-input>
					{type == 'chief' ? (
						<XnNewUpload v-model={formAudit.value.auditAttachments}></XnNewUpload>
					) : (
						<XnNewUpload v-model={formAudit.value.reviseAttachments}></XnNewUpload>
					)}
				</>
			)
		} else {
			let tempArr = type == 'chief' ? scope.row.attachmentsArr : scope.row.reviseAttachmentsArr
			let items = tempArr?.map((item, index) => {
				return (
					<div class="attach" key={index} onClick={() => handleDowLoad(item.fileId)}>
						{item.name}
						<download-outlined style="margin-left: 8px" />
						<el-tag type="info" style="margin-left: 4px">
							{item.sizeInfo}
						</el-tag>
					</div>
				)
			})
			return (
				<>
					<div class="content chiefContent" ondblclick={() => dbClickCell(scope.row, type, scope.$index)}>
						{type == 'chief' ? scope.row.opinion : scope.row.condition}
					</div>
					{items}
					{type == 'chief'
						? scope.row.opinionTime && <el-tag>{scope.row.opinionTime}</el-tag>
						: scope.row.reviseDate && <el-tag>{scope.row.reviseDate}</el-tag>}
				</>
			)
		}
	}
	const Columns = ref([
		{
			label: '序号',
			prop: 'index',
			width: '60',
			type: 'index',
			align: 'center'
		},
		{
			label: '校审意见(总工)',
			prop: 'opinion',
			render: (h, scope) => <TableItme scope={scope} type="chief" />
		},
		{
			label: '处理情况（设计师）',
			prop: 'content',
			render: (h, scope) => <TableItme scope={scope} type="designer" />
		}
	])
	return {
		Columns
	}
}
function handleDowLoad(fileId) {
	const baseUrl = import.meta.env.VITE_API_BASEURL
	window.open(`${baseUrl}/api/webapp/dev/file/download?id=${fileId}`)
}
