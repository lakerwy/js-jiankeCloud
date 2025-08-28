import { formatNumber } from './index'
import moment from 'moment'
import { carTypeFmts } from '@/utils/carConstants'
import tool from '@/utils/tool'

export function useTableColumns(options) {
	const userDictionary = tool.data.get('userDictionary')
	const Columns = [
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true,
			fixed: 'left'
		},
		{
			label: '登记时间',
			prop: 'createTime',
			fixed: 'left',
			width: 160,
			formatter: (row, column, cellValue, index) => row.updateTime || row.createTime,
			excelFmt: (val, row) => {
				return !row.updateTime ? row.createTime : row.createTime
			}
		},
		{
			label: '项目名称/合同名称',
			prop: 'projectName',
			fixed: 'left',
			width: 200,
			showOverflowTooltip: true
		},
		{
			label: '合作类型',
			prop: 'contractType',
			width: 120
		},
		{
			label: '合作单位',
			prop: 'unitName',
			width: 120
		},
		{
			label: '所属区域',
			prop: 'region',
			width: 120
		},
		{
			label: '合同金额（元）',

			prop: 'contractAmount',
			width: 150,
			render: (h, scope) => {
				return formatNumber(scope.row.contractAmount)
			}
		},
		{
			label: '累计回款（元）',
			prop: 'receiveAmountAcc',
			width: 150,
			render: (h, scope) => {
				return formatNumber(scope.row.receiveAmountAcc)
			}
		},
		{
			label: '本次回款（元）',
			prop: 'receiveAmount',
			width: 150,
			render: (h, scope) => {
				return formatNumber(scope.row.receiveAmount)
			}
		},
		{
			label: '本次回款时间',
			prop: 'receiveAmountTime',
			width: 120,
			render: (h, scope) => {
				return scope.row.receiveAmountTime ? h('span', moment(scope.row.receiveAmountTime).format('YYYY-MM-DD')) : ''
			},
			excelFmt: (val) => {
				return val ? moment(val).format('YYYY-MM-DD') : ''
			}
		},
		{
			label: '本次管理费（元）',
			prop: 'manageAmount',
			width: 150,
			render: (h, scope) => {
				return formatNumber(scope.row.manageAmount)
			}
		},
		{
			label: '本次拨付金额（元）',
			prop: 'payAmount',
			width: 160,
			render: (h, scope) => {
				return formatNumber(scope.row.payAmount)
			}
		},
		{
			label: '递交行政时间',
			prop: 'submitXzTime',
			width: 120,
			render: (h, scope) => {
				return scope.row.submitXzTime ? h('span', moment(scope.row.submitXzTime).format('YYYY-MM-DD')) : ''
			},
			excelFmt: (val) => {
				return val ? moment(val).format('YYYY-MM-DD') : ''
			}
		},
		{
			label: '递交财务时间',
			prop: 'submitCwTime',
			width: 120,
			render: (h, scope) => {
				return scope.row.submitCwTime ? h('span', moment(scope.row.submitCwTime).format('YYYY-MM-DD')) : ''
			},
			excelFmt: (val, row) => {
				return row.submitCwTime ? moment(row.submitCwTime).format('YYYY-MM-DD') : ''
			}
		},
		{
			label: '备注',
			prop: 'memo',
			width: 200,
			showOverflowTooltip: true
		},
		{
			label: '登记人',
			prop: 'createUser',
			formatter: (row, column, cellValue, index) =>
				userDictionary[row.updateUser]?.name || userDictionary[row.createUser]?.name,
			excelFmt: (val, row) => {
				return row.updateUser ? userDictionary[row.updateUser]?.name : userDictionary[row.createUser]?.name
			}
		},
		{
			label: '操作',
			prop: 'controls',
			width: 120,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<ElButton size="small" type="primary" onClick={() => options.toEdit(scope.row, 'see')} class="op_button_css">
						查看
					</ElButton>
				)
			}
		}
	]

	return {
		Columns
	}
}
