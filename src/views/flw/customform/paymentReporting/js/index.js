export const indexDetailOption = {
	bigTitle: '生产院及子公司项目拨付',
	formJson: [
		{ label: '基本信息 Basic Information', type: 'group' },
		{ label: '申请部门', prop: 'dept' },
		{ label: '项目负责人', prop: 'prjManager' },
		{ label: '项目责任人', type: 'prjOwner' },
		{ label: '项目性质', prop: 'prjNature' },
		{ label: '是否我方牵头', prop: 'isHead' },
		{ label: '牵头方单位', prop: 'headUnit' },
		{ label: '申请日期', prop: 'applyDate' },
		{ label: '备注', prop: 'infoMemo' },
		{ label: '项目合同基本信息（A）', type: 'group' },
		{ label: '项目合同名称', prop: 'htProjectName' },
		{ label: '项目合同编号', prop: 'htContractNo' },
		{ label: '项目合同金额', prop: 'htContractAmount' },
		{ label: '项目合同盖章日期', prop: 'htSealDate' },
		{ label: '项目合同归档日期', prop: 'filingDate' },
		{ label: '投标保证金（元）', prop: 'bidBondAmount' },
		{ label: '履约保证金（元）', prop: 'perBondAmount' },
		{ label: '质保金比例', prop: 'warrantyRate' },
		{ label: '质保金额（元）', prop: 'warrantyAmount' },
		{ label: '结算金额（元）', prop: 'settleAmount' },
		{ label: '结算资料上传', prop: 'settleAttach' },
		{
			label: '项目合同乙方信息（B）',
			prop: 'bjson',
			type: 'table',
			columns: [
				{ label: '合同乙方名称', prop: 'contractName' },
				{ label: '负责业务内容', prop: 'businessContent' },
				{ label: '所占合同金额', prop: 'contractMoney' },
				{ label: '牵头管理费', prop: 'leadFee' },
				{ label: '备注', prop: 'memo' }
			]
		},
		{
			label: '建科所占合同额——产值划分（C）',
			prop: 'cjson',
			type: 'table',
			columns: [
				{ label: '单位类型', prop: 'unitType' },
				{ label: '产值合计', prop: 'productSum' },
				{ label: '单位名称', prop: 'unitName' },
				{ label: '产值金额(元)', prop: 'productMoney' },
				{ label: '费用类型', prop: 'costType' },
				{ label: '金额/比例', prop: 'costExplain' },
				{ label: '税差(比例）', prop: 'taxDiff' },
				{ label: '扣款事项/项目成本支出', prop: 'deductEvent' },
				{ label: '备注', prop: 'memo' }
			]
		},
		{
			label: '销售发票明细（D）',
			prop: 'djson',
			type: 'table',
			columns: [
				{ label: '开票日期', prop: 'invoiceDate' },
				{ label: '发票号码', prop: 'invoiceNumber' },
				{ label: '购买方', prop: 'buyer' },
				{ label: '内容', prop: 'content' },
				{ label: '发票金额（元）', prop: 'invoiceMoney' },
				{ label: '备注', prop: 'memo' }
			]
		},
		{
			label: '项目收款明细（E）',
			prop: 'ejson',
			type: 'table',
			columns: [
				{ label: '收款日期', prop: 'collectionDate' },
				{ label: '付款单位名称', prop: 'payerName' },
				{ label: '收款金额（元）', prop: 'collectionMoney' },
				{ label: '备注', prop: 'memo' }
			]
		},
		{
			prop: 'gjson',
			type: 'formJson',
			formJson: [
				{
					label: '申请付款信息（G）',
					prop: 'tableListG',
					type: 'table',
					columns: [
						{ label: '收款序号', prop: 'collectionNumber' },
						{ label: '分包合同编号', prop: 'subcontractNumber' },
						{ label: '分包合同名称', prop: 'subcontractName' },
						{ label: '分包合同乙方', prop: 'subcontractPartyB' },
						{ label: '分包合同金额', prop: 'subcontractMoney' },
						{ label: '分包合同归档日期', prop: 'filingDate' },
						{ label: '款项性质', prop: 'moneyNature' },
						{ label: '累计提供成本票金额', prop: 'totalCostMoney' },
						{ label: '成本票未付金额', prop: 'costUnpaidMoney' }
					]
				},
				{ label: '本次申请付款金额', prop: 'thisApplyAmount' },
				{ label: '领款单位名称', prop: 'payee' },
				{ label: '开户行', prop: 'bankName' },
				{ label: '银行账户', prop: 'purchaser' },
				{ label: '付款资料上传', prop: 'dutyAttach', type: 'upload' }
			]
		},
		{
			prop: 'hjson',
			type: 'formJson',
			formJson: [
				{
					label: '资产财务中心审定信息（H）',
					prop: 'tableListH',
					type: 'table',
					columns: [
						{ label: '收款序号', prop: 'collectionNumber' },
						{ label: '分包合同编号', prop: 'subcontractNumber' },
						{ label: '款项性质', prop: 'moneyNature' },
						{ label: '领款单位', prop: 'payee' },
						{ label: '本次申请付款金额', prop: 'thisApplyAmount' },
						{ label: '审定付款金额(元)', prop: 'authorizedPaymentMoney' },
						{ label: '付款日期', prop: 'paymentDate' },
						{ label: '出纳拨付金额(元)', prop: 'payCashier' },
						{ label: '产值单位', prop: 'outputUnit' },
						{ label: '产值单位本次回款金额(元)', prop: 'paymentOutputMoney' },
						{ label: '本次应付金额(元)', prop: 'payable' },
						{ label: '扣管理费', prop: 'deductFee' },
						{ label: '扣税差', prop: 'deductTax' },
						{ label: '扣签字费', prop: 'deductSignature' },
						{ label: '其他扣款项', prop: 'otherDeduct' },
						{ label: '备注', prop: 'memo' }
					]
				},
				{ label: '产值单位本次回款金额合计', prop: 'totalPaymentOutputMoney' },
				{ label: '本次申请付款金额合计', prop: 'totalApplyAmount' },
				{ label: '审定付款金额合计', prop: 'totalDeduct' },
				{ label: '出纳拨付金额合计', prop: 'totalPayCashier' }
			]
		}
	]
}
