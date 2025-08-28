import subcontractApi from '@/api/crm/subcontractApi'

export function useTableColumns(options) {
	const subColumns = ref([
		{
			label: '合同编号',
			prop: 'contractNo',
			width: 140,
			showOverflowTooltip: true,
			render: (h, scope) => {
				return (
					<ElText onClick={() => options.toFlow(scope.row)} class="text-blue-400 cursor-pointer text-center">
						{scope.row.contractNo}
					</ElText>
				)
			}
		},

		{
			label: '合同名称',
			prop: 'projectName'
		},
		{ label: '合同类型', prop: 'secondLevel' },
		{
			label: '合同金额(元)',
			prop: 'contractAmount'
		},
		{
			label: '分包单位',
			prop: 'counterparty'
		},
		{
			label: '责任部门',
			prop: 'companyOrDepartment'
		},
		{
			label: '责任人',
			prop: 'owner'
		},
		{
			label: '合同盖章日期',
			prop: 'sealDate'
		},
		{
			label: '归档日期',
			prop: 'filingDate'
		},
		{
			label: '原件归档',
			prop: 'isFiling'
		}
	])

	return {
		subColumns
	}
}
