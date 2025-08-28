export function useTableColumns(options) {
	const Columuns = ref([
		{ label: '序号', type: 'index', width: 60 },
		{
			label: '冲账流水号',
			prop: 'sn',
			width: 140,
			showOverflowTooltip: true,
			render: (h, scope) => {
				return (
					<ElText
						onClick={() => options.toFlow(scope.row.processInstanceId)}
						class="text-blue-400 cursor-pointer text-center"
						size="small">
						{scope.row.sn}
					</ElText>
				)
			}
		},

		{
			label: '冲账类型',
			prop: 'offsetType'
		},
		{ label: '冲账金额（元）', prop: 'verifyOffsetAmount' },
		{
			label: '审核状态',
			prop: 'status',
			render: (h, scope) => {
				return (
					<ElTag type={scope.row.status == '1' ? 'success' : 'warning'}>
						{scope.row.status == '1' ? '已完成' : '审批中'}
					</ElTag>
				)
			}
		},
		{
			label: '冲账时间',
			prop: 'expDate'
		}
	])

	return {
		Columuns
	}
}
