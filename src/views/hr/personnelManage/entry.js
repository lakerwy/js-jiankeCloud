export const monthAllColumns = [
	{
		label: '所属区域',
		prop: 'region',
	},
	{
		label: '分公司',
		prop: 'orgName',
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

export const yearAllColumns = [
	{ label: '所属区域', prop: 'region' },
	{ label: '分公司', prop: 'orgName' },
	{
		label: '应发工资人数（人）',
		child: [
			{ label: '1月', prop: 'yfGzNum1' },
			{ label: '2月', prop: 'yfGzNum2' },
			{ label: '3月', prop: 'yfGzNum3' },
			{ label: '4月', prop: 'yfGzNum4' },
			{ label: '5月', prop: 'yfGzNum5' },
			{ label: '6月', prop: 'yfGzNum6' },
			{ label: '7月', prop: 'yfGzNum7' },
			{ label: '8月', prop: 'yfGzNum8' },
			{ label: '9月', prop: 'yfGzNum9' },
			{ label: '10月', prop: 'yfGzNum10' },
			{ label: '11月', prop: 'yfGzNum11' },
			{ label: '12月', prop: 'yfGzNum12' },
			{ label: '平均人数', prop: 'yfGzAvgNum' }
		]
	},
	{
		label: '实发工资人数（人）',
		child: [
			{ label: '1月', prop: 'sfGzNum1' },
			{ label: '2月', prop: 'sfGzNum2' },
			{ label: '3月', prop: 'sfGzNum3' },
			{ label: '4月', prop: 'sfGzNum4' },
			{ label: '5月', prop: 'sfGzNum5' },
			{ label: '6月', prop: 'sfGzNum6' },
			{ label: '7月', prop: 'sfGzNum7' },
			{ label: '8月', prop: 'sfGzNum8' },
			{ label: '9月', prop: 'sfGzNum9' },
			{ label: '10月', prop: 'sfGzNum10' },
			{ label: '11月', prop: 'sfGzNum11' },
			{ label: '12月', prop: 'sfGzNum12' },
			{ label: '平均人数', prop: 'sfGzAvgNum' }
		]
	},
	{
		label: '应发工资总额（元）',
		child: [
			{ label: '1月', prop: 'yfGzAmount1' },
			{ label: '2月', prop: 'yfGzAmount2' },
			{ label: '3月', prop: 'yfGzAmount3' },
			{ label: '4月', prop: 'yfGzAmount4' },
			{ label: '5月', prop: 'yfGzAmount5' },
			{ label: '6月', prop: 'yfGzAmount6' },
			{ label: '7月', prop: 'yfGzAmount7' },
			{ label: '8月', prop: 'yfGzAmount8' },
			{ label: '9月', prop: 'yfGzAmount9' },
			{ label: '10月', prop: 'yfGzAmount10' },
			{ label: '11月', prop: 'yfGzAmount11' },
			{ label: '12月', prop: 'yfGzAmount12' },
			{ label: '小计', prop: 'yfGzTotal' }
		]
	},
	{
		label: '实发工资总额（元）',
		child: [
			{ label: '1月', prop: 'sfGzAmount1' },
			{ label: '2月', prop: 'sfGzAmount2' },
			{ label: '3月', prop: 'sfGzAmount3' },
			{ label: '4月', prop: 'sfGzAmount4' },
			{ label: '5月', prop: 'sfGzAmount5' },
			{ label: '6月', prop: 'sfGzAmount6' },
			{ label: '7月', prop: 'sfGzAmount7' },
			{ label: '8月', prop: 'sfGzAmount8' },
			{ label: '9月', prop: 'sfGzAmount9' },
			{ label: '10月', prop: 'sfGzAmount10' },
			{ label: '11月', prop: 'sfGzAmount11' },
			{ label: '12月', prop: 'sfGzAmount12' },
			{ label: '小计', prop: 'sfGzTotal' }
		]
	},
	{
		label: '实缴五险人数（人）',
		child: [
			{ label: '1月', prop: 'sjWxNum1' },
			{ label: '2月', prop: 'sjWxNum2' },
			{ label: '3月', prop: 'sjWxNum3' },
			{ label: '4月', prop: 'sjWxNum4' },
			{ label: '5月', prop: 'sjWxNum5' },
			{ label: '6月', prop: 'sjWxNum6' },
			{ label: '7月', prop: 'sjWxNum7' },
			{ label: '8月', prop: 'sjWxNum8' },
			{ label: '9月', prop: 'sjWxNum9' },
			{ label: '10月', prop: 'sjWxNum10' },
			{ label: '11月', prop: 'sjWxNum11' },
			{ label: '12月', prop: 'sjWxNum12' },
			{ label: '小计', prop: 'sjWxAvgNum' }
		]
	},
	{
		label: '实缴五险一金总额（元）',
		child: [
			{ label: '1月', prop: 'sjWxYjAmount1' },
			{ label: '2月', prop: 'sjWxYjAmount2' },
			{ label: '3月', prop: 'sjWxYjAmount3' },
			{ label: '4月', prop: 'sjWxYjAmount4' },
			{ label: '5月', prop: 'sjWxYjAmount5' },
			{ label: '6月', prop: 'sjWxYjAmount6' },
			{ label: '7月', prop: 'sjWxYjAmount7' },
			{ label: '8月', prop: 'sjWxYjAmount8' },
			{ label: '9月', prop: 'sjWxYjAmount9' },
			{ label: '10月', prop: 'sjWxYjAmount10' },
			{ label: '11月', prop: 'sjWxYjAmount11' },
			{ label: '12月', prop: 'sjWxYjAmount12' },
			{ label: '小计', prop: 'sjWxYjTotal' }
		]
	}
]
