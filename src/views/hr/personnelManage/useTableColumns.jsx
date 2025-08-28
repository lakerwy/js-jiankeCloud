export function useTableColumns(options) {
	const monthColumns = [
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true,
			fixed: 'left'
		},
		{
			label: '所属区域',
			prop: 'region',
			width: 100,
			fixed: 'left'
		},
		{
			label: '分公司',
			prop: 'orgName',
			width: 100,
			fixed: 'left'
		},
		{
			label: '工资总额（元）',
			align: 'center',
			child: [
				{
					label: '工资应发人数',
					width: 110,
					prop: 'gzYfNum'
				},
				{
					label: '工资实发人数',
					width: 110,
					prop: 'gzSfNum'
				},
				{
					label: '应发工资合计',
					width: 110,
					prop: 'yfGzTotal'
				},
				{
					label: '五险一金扣款(个人部分)',
					align: 'center',
					child: [
						{
							label: '五险',
							align: 'center',
							width: 95,
							prop: 'insTotal'
						},
						{
							label: '公积金',
							align: 'center',
							width: 95,
							prop: 'gjjTotal'
						}
					]
				},
				{
					label: '工资应扣税额合计',
					prop: 'gzTaxTotal',
					width: 110
				},
				{
					label: '实发工资合计',
					prop: 'sfGzTotal',
					width: 110
				}
			]
		},
		{
			label: '奖金（元）',
			align: 'center',
			hidden: true,
			child: [
				{
					label: '奖金应发人数',
					prop: 'jjYfNum',
					width: 110
				},
				{
					label: '奖金实发人数',
					prop: 'jjSfNum',
					width: 110
				},
				{
					label: '应发奖金合计',
					prop: 'yfJjTotal',
					width: 110
				},
				{
					label: '奖金应扣税额合计',
					prop: 'jjTaxTotal',
					width: 110
				},
				{
					label: '实发奖金合计',
					prop: 'sfJjTotal',
					width: 110
				}
			]
		},
		{
			label: '法定福利（五险一金）（元）',
			align: 'center',
			child: [
				{
					label: '社会保险',
					align: 'center',
					child: [
						{
							label: '应缴五险人数',
							prop: 'yjWxNum',
							width: 110
						},
						{
							label: '实缴五险人数',
							prop: 'sjWxNum',
							width: 110
						},
						{
							label: '应缴五险总额(含公司+个人)',
							prop: 'yjWxTotal',
							width: 120
						},
						{
							label: '实缴五险总额(含公司+个人)',
							prop: 'sjWxTotal',
							width: 120
						}
					]
				},
				{
					label: '公积金',
					align: 'center',
					child: [
						{
							label: '应缴公积金人数',
							prop: 'yjGjjNum',
							width: 110
						},
						{
							label: '实缴公积金人数',
							prop: 'sjGjjNum',
							width: 110
						},
						{
							label: '应缴公积金总额(含公司+个人)',
							prop: 'yjGjjTotal',
							width: 130
						},
						{
							label: '实缴公积金总额(含公司+个人)',
							prop: 'sjGjjTotal',
							width: 130
						}
					]
				}
			]
		}
	]

	return {
		monthColumns
	}
}
