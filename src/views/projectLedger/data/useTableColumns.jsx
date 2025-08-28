import moment from 'moment'

const moneyWidth = 120
const monthWidth = 120
export function useTableColumns(form) {
	const yearStr = form?.startDay ? moment(form?.startDay).format('YYYY') + '年' : moment().format('YYYY') + '年'

	// 非施工  geotechnical investigation and design 勘察设计
	const gidColumns = [
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true,
			fixed: 'left'
		},
		{
			label: '合同编号',
			prop: 'contractNo',
			width: 100,
			fixed: 'left'
		},

		{
			label: '项目名称',
			prop: 'projectName',
			showOverflowTooltip: true,
			width: 200,
			fixed: 'left'
		},
		{
			label: '项目类型',
			prop: 'bizPrjType',
			width: 120
		},
		{
			label: '项目地点',
			prop: 'bizPrjLocation',
			width: 120
		},
		{
			label: '合同类型',
			prop: 'contractType',
			width: 120
		},
		{
			label: '与其他院合作',
			prop: 'otherJoin',
			width: 120
		},
		{
			label: '甲方',
			prop: 'counterparty',
			showOverflowTooltip: true,
			width: 200
		},
		{
			label: '合同签订日期',
			prop: 'effectiveDate',
			width: 120
		},
		{
			label: '开工日期',
			prop: 'realStartDate',
			width: 120
		},
		{
			label: '结束日期',
			prop: 'realEndDate',
			width: 120
		},
		{
			label: '项目总合同额',
			prop: 'sumAmount',
			width: 120
		},
		{
			label: '建科所占合同额',
			prop: 'contractAmount',
			width: 140
		},

		{
			label: '收入',
			align: 'center',
			child: [
				{
					label: '应收款',
					prop: 'srYsAmount',
					align: 'center',
					width: moneyWidth
				},
				{
					label: '已收款',
					prop: 'srHsAmount',
					align: 'center',
					width: moneyWidth
				},
				{
					label: '待收款',
					prop: 'srDsAmount',
					width: moneyWidth
				}
			]
		},
		{
			label: '责任上缴费用',
			prop: 'zrSjAmount'
		},
		{
			label: '签字费',
			align: 'center',
			hidden: true,
			child: [
				{
					label: '应收',
					prop: 'signYsAmount',
					align: 'center',
					width: moneyWidth
				},
				{
					label: '已收',
					prop: 'signHsAmount',
					align: 'center',
					width: moneyWidth
				}
			]
		},
		{
			label: '支出',
			align: 'center',
			child: [
				{
					label: '汇总',
					align: 'center',
					child: [
						{
							label: '应付',
							prop: 'zcHzYfAmount',
							align: 'center',
							width: moneyWidth
						},
						{
							label: '实付',
							prop: 'zcHzSfAmount',
							align: 'center',
							width: moneyWidth
						}
					]
				},
				{
					label: '经营费',
					align: 'center',
					child: [
						{
							label: '应付',
							prop: 'zcJyfYfAmount',
							align: 'center',
							width: moneyWidth
						},
						{
							label: '实付',
							prop: 'zcJyfSfAmount',
							align: 'center',
							width: moneyWidth
						}
					]
				},
				{
					label: '分包',
					align: 'center',
					child: [
						{
							label: '应付',
							prop: 'zcFbYfAmount',
							align: 'center',
							width: moneyWidth
						},
						{
							label: '实付',
							prop: 'zcFbSfAmount',
							align: 'center',
							width: moneyWidth
						}
					]
				}
			]
		},
		{
			label: '项目进度',
			align: 'center',
			child: [
				{
					label: `${yearStr}1月`,
					prop: 'reportRate1',
					align: 'center',
					width: monthWidth
				},
				{
					label: `${yearStr}2月`,
					prop: 'reportRate2',
					align: 'center',
					width: monthWidth
				},
				{
					label: `${yearStr}3月`,
					prop: 'reportRate3',
					align: 'center',
					width: monthWidth
				},
				{
					label: `${yearStr}4月`,
					prop: 'reportRate4',
					align: 'center',
					width: monthWidth
				},
				{
					label: `${yearStr}5月`,
					prop: 'reportRate5',
					align: 'center',
					width: monthWidth
				},
				{
					label: `${yearStr}6月`,
					prop: 'reportRate6',
					align: 'center',
					width: monthWidth
				},
				{
					label: `${yearStr}7月`,
					prop: 'reportRate7',
					align: 'center',
					width: monthWidth
				},
				{
					label: `${yearStr}8月`,
					prop: 'reportRate8',
					align: 'center',
					width: monthWidth
				},
				{
					label: `${yearStr}9月`,
					prop: 'reportRate9',
					align: 'center',
					width: monthWidth
				},
				{
					label: `${yearStr}10月`,
					prop: 'reportRate10',
					align: 'center',
					width: monthWidth
				},
				{
					label: `${yearStr}11月`,
					prop: 'reportRate11',
					align: 'center',
					width: monthWidth
				},
				{
					label: `${yearStr}12月`,
					prop: 'reportRate12',
					align: 'center',
					width: monthWidth
				}
			]
		}
	]

	// 施工 construction
	const constrColumns = [
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true,
			fixed: 'left'
		},
		{
			label: '合同编号',
			prop: 'contractNo',
			width: 120,
			fixed: 'left'
		},
		{
			label: '项目名称',
			prop: 'projectName',
			showOverflowTooltip: true,
			width: 200,
			fixed: 'left'
		},
		{
			label: '项目地点',
			prop: 'bizPrjLocation',
			width: 120
		},

		{
			label: '合同类型',
			prop: 'contractType',
			width: 120
		},
		{
			label: '甲方',
			prop: 'counterparty',
			showOverflowTooltip: true,
			width: 200
		},
		{
			label: '合同签订日期',
			prop: 'effectiveDate',
			width: 120
		},
		{
			label: '开工日期',
			prop: 'realStartDate',
			width: 120
		},
		{
			label: '竣工日期',
			prop: 'realEndDate',
			width: 120
		},
		{
			label: '合同额',
			prop: 'sumAmount',
			width: 140
		},
		{
			label: '预算总价',
			prop: 'ysSum',
			width: 120
		},
		{
			label: '竣工结算金额',
			prop: 'jgJsSum',
			width: 120
		},
		{
			label: '已收款',
			prop: 'ysAmount',
			width: 120
		},
		{
			label: '质量保证金',
			prop: 'qualityBondAmount',
			width: 120
		},

		{
			label: '收入',
			align: 'center',
			child: [
				{
					label: '汇总',
					align: 'center',
					child: [
						{
							label: '结算金额',
							prop: 'srHzJsAmount',
							width: moneyWidth
						},
						{
							label: '已收款',
							prop: 'srHzHsAmount',
							width: moneyWidth
						}
					]
				},
				{
					label: `${yearStr}1月`,
					align: 'center',
					child: [
						{
							label: '结算金额',
							prop: 'srJsAmount1',
							width: moneyWidth
						},
						{
							label: '已收款',
							prop: 'srHsAmount1',
							width: moneyWidth
						}
					]
				},
				{
					label: `${yearStr}2月`,
					align: 'center',
					child: [
						{
							label: '结算金额',
							prop: 'srJsAmount2',
							width: moneyWidth
						},
						{
							label: '已收款',
							prop: 'srHsAmount2',
							width: moneyWidth
						}
					]
				},
				{
					label: `${yearStr}3月`,
					align: 'center',
					child: [
						{
							label: '结算金额',
							prop: 'srJsAmount3',
							width: moneyWidth
						},
						{
							label: '已收款',
							prop: 'srHsAmount3',
							width: moneyWidth
						}
					]
				},
				{
					label: `${yearStr}4月`,
					align: 'center',
					child: [
						{
							label: '结算金额',
							prop: 'srJsAmount4',
							width: moneyWidth
						},
						{
							label: '已收款',
							prop: 'srHsAmount4',
							width: moneyWidth
						}
					]
				},
				{
					label: `${yearStr}5月`,
					align: 'center',
					child: [
						{
							label: '结算金额',
							prop: 'srJsAmount5',
							width: moneyWidth
						},
						{
							label: '已收款',
							prop: 'srHsAmount5',
							width: moneyWidth
						}
					]
				},
				{
					label: `${yearStr}6月`,
					align: 'center',
					child: [
						{
							label: '结算金额',
							prop: 'srJsAmount6',
							width: moneyWidth
						},
						{
							label: '已收款',
							prop: 'srHsAmount6',
							width: moneyWidth
						}
					]
				},
				{
					label: `${yearStr}7月`,
					align: 'center',
					child: [
						{
							label: '结算金额',
							prop: 'srJsAmount7',
							width: moneyWidth
						},
						{
							label: '已收款',
							prop: 'srHsAmount7',
							width: moneyWidth
						}
					]
				},
				{
					label: `${yearStr}8月`,
					align: 'center',
					child: [
						{
							label: '结算金额',
							prop: 'srJsAmount8',
							width: moneyWidth
						},
						{
							label: '已收款',
							prop: 'srHsAmount8',
							width: moneyWidth
						}
					]
				},
				{
					label: `${yearStr}9月`,
					align: 'center',
					child: [
						{
							label: '结算金额',
							prop: 'srJsAmount9',
							width: moneyWidth
						},
						{
							label: '已收款',
							prop: 'srHsAmount9',
							width: moneyWidth
						}
					]
				},
				{
					label: `${yearStr}10月`,
					align: 'center',
					child: [
						{
							label: '结算金额',
							prop: 'srJsAmount10',
							width: moneyWidth
						},
						{
							label: '已收款',
							prop: 'srHsAmount10',
							width: moneyWidth
						}
					]
				},
				{
					label: `${yearStr}11月`,
					align: 'center',
					child: [
						{
							label: '结算金额',
							prop: 'srJsAmount11',
							width: moneyWidth
						},
						{
							label: '已收款',
							prop: 'srHsAmount11',
							width: moneyWidth
						}
					]
				},
				{
					label: `${yearStr}12月`,
					align: 'center',
					child: [
						{
							label: '结算金额',
							prop: 'srJsAmount12',
							width: moneyWidth
						},
						{
							label: '已收款',
							prop: 'srHsAmount12',
							width: moneyWidth
						}
					]
				}
			]
		},
		{
			label: '责任上缴费用',
			prop: 'zrSjAmount'
		},
		{
			label: '签字费',
			align: 'center',

			child: [
				{
					label: '应收款',
					prop: 'signYsAmount',
					align: 'center',
					width: moneyWidth
				},
				{
					label: '已收款',
					prop: 'signSsAmount',
					align: 'center',
					width: moneyWidth
				}
			]
		},
		{
			label: '支出',
			align: 'center',
			child: [
				{
					label: '汇总',
					align: 'center',
					child: [
						{
							label: '应付',
							prop: 'zcHzYfAmount',
							align: 'center',
							width: moneyWidth
						},
						{
							label: '实付',
							prop: 'zcHzSfAmount',
							align: 'center',
							width: moneyWidth
						}
					]
				},
				{ label: '税费(实付)', prop: 'zcTaxSfAmount' },
				{
					label: '经营费',
					align: 'center',
					child: [
						{
							label: '应付款',
							prop: 'zcJyfYfAmount',
							align: 'center',
							width: moneyWidth
						},
						{
							label: '实付款',
							prop: 'zcJyfSfAmount',
							align: 'center',
							width: moneyWidth
						}
					]
				},
				{
					label: '分包、采购、租赁',
					align: 'center',
					child: [
						{
							label: '合计',
							align: 'center',
							child: [
								{
									label: '结算金额',
									prop: 'zcFbHjJsAmount',

									width: moneyWidth
								},
								{
									label: '付款金额',
									prop: 'zcFbHjFkAmount',

									width: moneyWidth
								}
							]
						},
						{
							label: `${yearStr}1月`,
							align: 'center',
							child: [
								{
									label: '结算金额',
									prop: 'zcFbJsAmount1',
									width: moneyWidth
								},
								{
									label: '付款金额',
									prop: 'zcFbFkAmount1',
									width: moneyWidth
								}
							]
						},
						{
							label: `${yearStr}2月`,
							align: 'center',
							child: [
								{
									label: '结算金额',
									prop: 'zcFbJsAmount2',
									width: moneyWidth
								},
								{
									label: '付款金额',
									prop: 'zcFbFkAmount2',
									width: moneyWidth
								}
							]
						},
						{
							label: `${yearStr}3月`,
							align: 'center',
							child: [
								{
									label: '结算金额',
									prop: 'zcFbJsAmount3',
									width: moneyWidth
								},
								{
									label: '付款金额',
									prop: 'zcFbFkAmount3',
									width: moneyWidth
								}
							]
						},
						{
							label: `${yearStr}4月`,
							align: 'center',
							child: [
								{
									label: '结算金额',
									prop: 'zcFbJsAmount4',
									width: moneyWidth
								},
								{
									label: '付款金额',
									prop: 'zcFbFkAmount4',
									width: moneyWidth
								}
							]
						},
						{
							label: `${yearStr}5月`,
							align: 'center',
							child: [
								{
									label: '结算金额',
									prop: 'zcFbJsAmount5',
									width: moneyWidth
								},
								{
									label: '付款金额',
									prop: 'zcFbFkAmount5',
									width: moneyWidth
								}
							]
						},
						{
							label: `${yearStr}6月`,
							align: 'center',
							child: [
								{
									label: '结算金额',
									prop: 'zcFbJsAmount6',
									width: moneyWidth
								},
								{
									label: '付款金额',
									prop: 'zcFbFkAmount6',
									width: moneyWidth
								}
							]
						},
						{
							label: `${yearStr}7月`,
							align: 'center',
							child: [
								{
									label: '结算金额',
									prop: 'zcFbJsAmount7',
									width: moneyWidth
								},
								{
									label: '付款金额',
									prop: 'zcFbFkAmount7',
									width: moneyWidth
								}
							]
						},
						{
							label: `${yearStr}8月`,
							align: 'center',
							child: [
								{
									label: '结算金额',
									prop: 'zcFbJsAmount8',
									width: moneyWidth
								},
								{
									label: '付款金额',
									prop: 'zcFbFkAmount8',
									width: moneyWidth
								}
							]
						},
						{
							label: `${yearStr}9月`,
							align: 'center',
							child: [
								{
									label: '结算金额',
									prop: 'zcFbJsAmount9',
									width: moneyWidth
								},
								{
									label: '付款金额',
									prop: 'zcFbFkAmount9',
									width: moneyWidth
								}
							]
						},
						{
							label: `${yearStr}10月`,
							align: 'center',
							child: [
								{
									label: '结算金额',
									prop: 'zcFbJsAmount10',
									width: moneyWidth
								},
								{
									label: '付款金额',
									prop: 'zcFbFkAmount10',
									width: moneyWidth
								}
							]
						},
						{
							label: `${yearStr}11月`,
							align: 'center',
							child: [
								{
									label: '结算金额',
									prop: 'zcFbJsAmount11',
									width: moneyWidth
								},
								{
									label: '付款金额',
									prop: 'zcFbFkAmount11',
									width: moneyWidth
								}
							]
						},
						{
							label: `${yearStr}12月`,
							align: 'center',
							child: [
								{
									label: '结算金额',
									prop: 'zcFbJsAmount12',
									width: moneyWidth
								},
								{
									label: '付款金额',
									prop: 'zcFbFkAmount12',
									width: moneyWidth
								}
							]
						}
					]
				},
				{
					label: '项目现场管理费用',
					align: 'center',
					child: [
						{
							label: `合计`,
							prop: 'zcXcHjAmount',
							align: 'center',
							width: monthWidth
						},

						{
							label: `${yearStr}1月`,
							prop: 'zcXcAmount1',
							align: 'center',
							width: monthWidth
						},
						{
							label: `${yearStr}2月`,
							prop: 'zcXcAmount2',
							align: 'center',
							width: monthWidth
						},
						{
							label: `${yearStr}3月`,
							prop: 'zcXcAmount3',
							align: 'center',
							width: monthWidth
						},
						{
							label: `${yearStr}4月`,
							prop: 'zcXcAmount4',
							align: 'center',
							width: monthWidth
						},
						{
							label: `${yearStr}5月`,
							prop: 'zcXcAmount5',
							align: 'center',
							width: monthWidth
						},
						{
							label: `${yearStr}6月`,
							prop: 'zcXcAmount6',
							align: 'center',
							width: monthWidth
						},
						{
							label: `${yearStr}7月`,
							prop: 'zcXcAmount7',
							align: 'center',
							width: monthWidth
						},
						{
							label: `${yearStr}8月`,
							prop: 'zcXcAmount8',
							align: 'center',
							width: monthWidth
						},
						{
							label: `${yearStr}9月`,
							prop: 'zcXcAmount9',
							align: 'center',
							width: monthWidth
						},
						{
							label: `${yearStr}10月`,
							prop: 'zcXcAmount10',
							align: 'center',
							width: monthWidth
						},
						{
							label: `${yearStr}11月`,
							prop: 'zcXcAmount11',
							align: 'center',
							width: monthWidth
						},
						{
							label: `${yearStr}12月`,
							prop: 'zcXcAmount12',
							align: 'center',
							width: monthWidth
						}
					]
				}
			]
		}
	]
	return {
		gidColumns,
		constrColumns
	}
}
