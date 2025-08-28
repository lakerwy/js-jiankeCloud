import subcontractApi from '@/api/crm/subcontractApi'

export function useTableColumns(options) {
	const pastColumuns = ref([
		{ label: '序号', type: 'index', width: 80 },
		{
			label: '分包合同编号',
			prop: 'subcontractNo',
			width: 140,
			showOverflowTooltip: true,
			render: (h, scope) => {
				return (
					<ElText
						onClick={() => options.toFlow(scope.row.subcontractProcessInstanceId)}
						class="text-blue-400 cursor-pointer text-center">
						{scope.row.subcontractNo}
					</ElText>
				)
			}
		},

		{
			label: '分包合同金额',
			prop: 'subcontractAmount'
		},
		{ label: '付款日期', prop: 'paymentDate' },
		{
			label: '拨付金额',
			prop: 'allotmentAmount'
		},
		{
			label: '拨付流水号',
			prop: 'allotmentSn',
			render: (h, scope) => {
				return (
					<ElText
						onClick={() => options.toFlow(scope.row.allotmentProcessInstanceId)}
						class="text-blue-400 cursor-pointer text-center">
						{scope.row.allotmentSn}
					</ElText>
				)
			}
		},
		{
			label: '拨付金额合计',
			prop: 'settlementAmountTotal'
		}
	])

	return {
		pastColumuns
	}
}
