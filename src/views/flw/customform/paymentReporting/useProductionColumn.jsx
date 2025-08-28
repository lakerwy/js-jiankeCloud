import { formatNumber } from '../paymentOrder/fundCom'
import tool from '@/utils/tool'

const NatureList = ['外部产值', '经营费', '劳务费', '其他费用', '分包金额']
export function useProductionColumn(options) {
	const partyColumnB = ref([
		{
			label: '合同乙方名称',
			prop: 'contractName',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.contractName} placeholder="" />
			}
		},
		{
			label: '负责业务内容',
			prop: 'businessContent',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.businessContent} type="textarea" autosize={{ minRows: 2 }} />
			}
		},
		{
			// label: '所占合同金额（元）',
			prop: 'contractMoney',
			labelClassName: 'labelRequired',
			renderHeader: ({ column, $index }) => {
				return (
					<el-tooltip effect="light" content="合同中约定乙方的金额" placement="top">
						所占合同金额（元）
					</el-tooltip>
				)
			},
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={options.isDisabled}
						v-model:value={scope.row.contractMoney}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		},
		{
			label: '牵头管理费',
			prop: 'leadFee',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={options.isDisabled}
						v-model:value={scope.row.leadFee}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		},
		{
			label: '备注',
			prop: 'memo',
			renderHeader: ({ column, $index }) => {
				return (
					<el-tooltip effect="light" content="是否从建科走账" placement="top">
						备注
					</el-tooltip>
				)
			},
			render: (h, scope) => {
				return <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
			}
		}
	])
	const partyColumnC = ref([
		{
			label: '单位类型',
			prop: 'unitType',
			labelClassName: 'labelRequired'
		},
		{
			label: '产值合计',
			prop: 'productSum',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				if (scope.row.unitType == '外部合作单位') return <>{options.formData.value.productSumOut}</>
				return <>{options.formData.value.productSumIn}</>
			}
		},
		{
			label: '单位名称',
			prop: 'unitName',
			labelClassName: 'labelRequired'
		},
		{
			label: '产值金额(元)',
			prop: 'productMoney',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={options.isDisabled}
						v-model:value={scope.row.productMoney}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		},
		{
			label: '费用类型',
			prop: 'costType'
		},
		{
			label: '金额/比例',
			prop: 'costExplain',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber v-model={scope.row.costExplain} controls={false} placeholder="" />
			}
		},
		{
			label: '税差(比例）',
			prop: 'taxDiff',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber v-model={scope.row.taxDiff} controls={false} placeholder="" />
			}
		},
		{
			label: '扣款事项/项目成本支出',
			prop: 'deductEvent',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.deductEvent} type="textarea" autosize={{ minRows: 2 }} />
			}
		},
		{
			label: '备注',
			prop: 'memo',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
			}
		},
		{
			align: 'center',
			width: 70,
			fixed: 'right',
			prop: 'control',
			renderHeader: ({ column, $index }) => {
				return (
					<ElButton type="primary" size="small" onClick={() => options.handleAdd()}>
						添加
					</ElButton>
				)
			},
			render: (h, scope) => {
				return (
					<div>
						<ElButton type="danger" size="small" onClick={() => options.handleDelete(scope.$index, scope.row)}>
							删除
						</ElButton>
					</div>
				)
			}
		}
	])
	const partyColumnD = ref([
		{
			label: '开票日期',
			prop: 'invoiceDate',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<ElDatePicker
						disabled={scope.row.noCanEdit}
						type="date"
						v-model={scope.row.invoiceDate}
						placeholder="选择日期"
						className="time-picker"
						style="width: 100%"
						value-format="YYYY-MM-DD"></ElDatePicker>
				)
			}
		},
		{
			label: '发票号码',
			prop: 'invoiceNumber',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<ElInput
						disabled={scope.row.noCanEdit}
						v-model={scope.row.invoiceNumber}
						type="textarea"
						autosize={{ minRows: 2 }}
					/>
				)
			}
		},
		{
			label: '购买方',
			prop: 'buyer',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<ElInput disabled={scope.row.noCanEdit} v-model={scope.row.buyer} type="textarea" autosize={{ minRows: 2 }} />
				)
			}
		},
		{
			label: '内容',
			prop: 'content',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<ElInput
						disabled={scope.row.noCanEdit}
						v-model={scope.row.content}
						type="textarea"
						autosize={{ minRows: 2 }}
					/>
				)
			}
		},
		{
			label: '发票金额（元）',
			prop: 'invoiceMoney',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={scope.row.noCanEdit || options.isDisabled}
						v-model:value={scope.row.invoiceMoney}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		},
		{
			label: '备注',
			prop: 'memo',
			render: (h, scope) => {
				return (
					<ElInput disabled={scope.row.noCanEdit} v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
				)
			}
		}
	])
	const partyColumnE = ref([
		{
			label: '收款序号',
			type: 'index',
			width: 75,
			align: 'center'
		},
		{
			label: '收款日期',
			prop: 'collectionDate',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<ElDatePicker
						disabled={scope.row.noCanEdit}
						type="date"
						v-model={scope.row.collectionDate}
						placeholder="选择日期"
						className="time-picker"
						style="width: 100%"
						value-format="YYYY-MM-DD"></ElDatePicker>
				)
			}
		},
		{
			label: '付款单位名称',
			prop: 'payerName',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.payerName} type="text" />
			}
		},
		{
			label: '收款金额（元）',
			prop: 'collectionMoney',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={scope.row.noCanEdit || options.isDisabled}
						v-model:value={scope.row.collectionMoney}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		},
		{
			label: '备注',
			prop: 'memo',
			render: (h, scope) => {
				return (
					<ElInput disabled={scope.row.noCanEdit} v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
				)
			}
		}
	])
	const partyColumnF = ref([
		{
			label: '产值单位',
			prop: 'outputUnit'
		},
		{
			label: '收款序号',
			prop: 'collectionNumber',
			width: 75
		},
		{
			label: '分包合同编号',
			prop: 'subcontractNumber'
		},
		{
			label: '款项性质',
			prop: 'moneyNature'
		},
		{
			label: '领款单位',
			prop: 'payee'
		},
		{
			label: '出纳拨付金额',
			prop: 'payCashier'
		},
		{
			label: '付款日期',
			prop: 'paymentDate'
		},
		{
			label: '本次应付金额',
			prop: 'payable'
		},
		{
			label: '扣管理费',
			prop: 'deductFee'
		},
		{
			label: '扣税差',
			prop: 'deductTax'
		},
		{
			label: '扣签字费',
			prop: 'deductSignature'
		},
		{
			label: '其他扣款项',
			prop: 'otherDeduct'
		}
	])
	const partyColumnG = ref([
		{
			label: '收款序号',
			prop: 'collectionNumber',
			render: (h, scope) => {
				let item = options.formData.value.ejson.map((item, index) => {
					let temp = index + 1
					return <el-option value={temp}></el-option>
				})
				return (
					<el-select clearable v-model={scope.row.collectionNumber}>
						{item}
					</el-select>
				)
			}
		},
		{
			label: '分包合同编号',
			prop: 'subcontractNumber',
			width: 140,
			render: (h, scope) => {
				let item = options.subHtOptions.value.map((item, index) => {
					return <el-option label={item.subcontractNumber} value={item} key={item.subcontractNumber}></el-option>
				})
				return (
					<el-select
						filterable
						clearable
						v-model={scope.row.subcontractNumber}
						value-key="subcontractNumber"
						onChange={(item) => {
							scope.row.subcontractNumber = item.subcontractNumber
							scope.row.subcontractName = item.subcontractName
							scope.row.subcontractPartyB = item.subcontractPartyB
							scope.row.subcontractMoney = item.subcontractMoney
							scope.row.filingDate = item.filingDate
						}}>
						{item}
					</el-select>
				)
			}
		},
		{
			label: '分包合同名称',
			prop: 'subcontractName',
			showOverflowTooltip: true
		},
		{
			label: '分包合同乙方',
			prop: 'subcontractPartyB'
		},
		{
			label: '分包合同金额',
			prop: 'subcontractMoney'
		},
		{
			label: '分包合同归档日期',
			prop: 'filingDate',
			width: 140,
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<ElDatePicker
						disabled
						type="date"
						v-model={scope.row.filingDate}
						placeholder="选择日期"
						className="time-picker"
						style="width: 100%"
						value-format="YYYY-MM-DD"></ElDatePicker>
				)
			}
		},
		{
			label: '款项性质',
			prop: 'moneyNature',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				let item = NatureList.map((item) => {
					return <el-option value={item}></el-option>
				})
				return (
					<el-select clearable v-model={scope.row.moneyNature}>
						{item}
					</el-select>
				)
			}
		},
		{
			label: '累计提供成本票金额',
			prop: 'totalCostMoney',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={options.isDisabled}
						v-model:value={scope.row.totalCostMoney}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		},
		{
			label: '成本票未付金额(元)',
			prop: 'costUnpaidMoney',
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={options.isDisabled}
						v-model:value={scope.row.costUnpaidMoney}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		}
	])
	const partyColumnH = ref([
		{
			label: '收款序号',
			prop: 'collectionNumber',
			width: 75
		},
		{
			label: '分包合同编号',
			prop: 'subcontractNumber',
			width: 110
		},
		{
			label: '款项性质',
			prop: 'moneyNature'
		},
		{
			label: '领款单位',
			prop: 'payee'
		},
		{
			label: '本次申请付款金额',
			prop: 'thisApplyAmount',
			width: 135,
			render: (h, scope) => {
				return formatNumber(scope.row.thisApplyAmount)
			}
		},
		{
			label: '审定付款金额(元)',
			prop: 'authorizedPaymentMoney',
			width: 135,
			render: (h, scope) => {
				const { row } = scope
				let temp =
					(row.payable ?? 0) -
					(row.deductFee ?? 0) -
					(row.deductTax ?? 0) -
					(row.deductSignature ?? 0) -
					(row.otherDeduct ?? 0)
				temp = temp ? tool.intlNumberFormat(temp) : temp
				if (temp) scope.row.authorizedPaymentMoney = temp
				return <>{temp}</>
			}
		},
		{
			label: '付款日期',
			prop: 'paymentDate',
			width: 135,
			render: (h, scope) => {
				return (
					<ElDatePicker
						disabled={!options.isTeller}
						type="date"
						v-model={scope.row.paymentDate}
						placeholder="选择日期"
						className="time-picker"
						style="width: 100%"
						value-format="YYYY-MM-DD"></ElDatePicker>
				)
			}
		},
		{
			label: '出纳拨付金额(元)',
			prop: 'payCashier',
			width: 135,
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={!options.isTeller}
						v-model:value={scope.row.payCashier}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		},
		{
			label: '产值单位',
			prop: 'outputUnit',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.outputUnit} placeholder="" />
			}
		},
		{
			label: '产值单位本次回款金额(元)',
			prop: 'paymentOutputMoney',
			width: 135,
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={!options.isFinance}
						v-model:value={scope.row.paymentOutputMoney}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		},
		{
			label: '本次应付金额(元)',
			prop: 'payable',
			width: 135,
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={!options.isFinance}
						v-model:value={scope.row.payable}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		},
		{
			label: '扣管理费',
			prop: 'deductFee',
			width: 135,
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={!options.isFinance}
						v-model:value={scope.row.deductFee}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		},
		{
			label: '扣税差',
			prop: 'deductTax',
			width: 135,
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={!options.isFinance}
						v-model:value={scope.row.deductTax}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		},
		{
			label: '扣签字费',
			prop: 'deductSignature',
			width: 135,
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={!options.isFinance}
						v-model:value={scope.row.deductSignature}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		},
		{
			label: '其他扣款项',
			prop: 'otherDeduct',
			width: 135,
			render: (h, scope) => {
				return (
					<AInputNumber
						disabled={!options.isFinance}
						v-model:value={scope.row.otherDeduct}
						formatter={formatNumber}
						parser={(value) => value.replace(/$s?|(,*)/g, '')}
						bordered={false}
						controls={false}
					/>
				)
			}
		},
		{
			label: '备注',
			prop: 'memo',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.memo} type="textarea" autosize={{ minRows: 2 }} />
			}
		}
	])

	return {
		partyColumnB,
		partyColumnC,
		partyColumnD,
		partyColumnE,
		partyColumnF,
		partyColumnG,
		partyColumnH
	}
}
