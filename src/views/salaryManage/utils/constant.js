export const monthlyStandardColumns = [
	{
		label: '所属年月',
		prop: 'yearMonth'
	},
	{
		label: '姓名',
		prop: 'userName',
		width: '100'
	},
	{
		label: '一级部门',
		prop: 'firstOrgName'
	},
	{
		label: '二级部门',
		prop: 'orgName'
	},
	{
		label: '工资发放公司',
		prop: 'company',
		width: '150'
	},
	{
		label: '身份证号',
		prop: 'idCardNumber'
	},
	{
		label: '员工类别',
		prop: 'userType'
	},
	{
		label: '职位',
		prop: 'position',
		width: '100'
	},
	{
		label: '入职日期',
		prop: 'hireDate'
	},
	{
		label: '生日',
		prop: 'birthDay'
	},
	{
		label: '基本工资',
		prop: 'basicAmount'
	},
	{
		label: '岗位工资',
		prop: 'postAmount'
	},
	{
		label: '绩效工资',
		prop: 'meritAmount'
	},
	{
		label: '绩效系数',
		prop: 'meritRate'
	},
	{
		label: '月工资标准',
		prop: 'standardAmount'
	},
	{
		label: '是否有生日福利',
		prop: 'haveBirthdayPay',
		width: '130'
	},
	{
		label: '是否实习生',
		prop: 'isTry'
	},
	{
		label: '是否标记',
		prop: 'isSpec'
	},
	{
		label: '当月变动',
		prop: 'monthChange'
	}
]
export const seniorityPayColumns = [
	{
		title: '所属年月',
		dataIndex: 'yearMonth'
	},
	{
		title: '一级部门',
		dataIndex: 'firstOrgName'
	},
	// {
	//     title: '二级部门',
	//     dataIndex: 'orgName'
	// },
	{
		title: '姓名',
		dataIndex: 'userName',
		width: '210'
	},
	{
		title: '职位',
		dataIndex: 'position',
		width: '100'
	},
	{
		title: '入职日期',
		dataIndex: 'hireDate'
	},
	{
		title: '转正日期',
		dataIndex: 'positiveTime'
	},
	{
		title: '转正工龄',
		dataIndex: 'positiveAge'
	},
	{
		title: '本月工龄工资',
		dataIndex: 'amount'
	}
]
export const birthdayBenefitsColumns = [
	{
		title: '所属年月',
		dataIndex: 'yearMonth'
	},
	{
		title: '所属公司',
		dataIndex: 'company'
	},
	{
		title: '一级部门',
		dataIndex: 'firstOrgName'
	},
	{
		title: '姓名',
		dataIndex: 'userName',
		width: '210'
	},
	{
		title: '发放单位',
		dataIndex: 'unitName'
	},
	{
		title: '入职日期',
		dataIndex: 'hireDate',
		width: '150'
	},
	{
		title: '转正日期',
		dataIndex: 'positiveTime',
		width: '150'
	},
	{
		title: '福利类型',
		dataIndex: 'itemType'
	},
	{
		title: '生日',
		dataIndex: 'birthDay',
		width: '180'
	},
	{
		title: '员工福利(元)',
		dataIndex: 'amount',
		width: '180'
	}
]
export const registerSubsidyColumns = [
	{
		title: '所属年月',
		dataIndex: 'yearMonth'
	},
	{
		title: '所属公司',
		dataIndex: 'company'
	},
	// {
	//     title: '用户类型',
	//     dataIndex: 'userType'
	// },
	{
		title: '一级部门',
		dataIndex: 'firstOrgName'
	},
	// {
	//     title: '二级部门',
	//     dataIndex: 'orgName'
	// },
	{
		title: '姓名',
		dataIndex: 'userName'
	},
	{
		title: '当月注册补贴标准',
		dataIndex: 'amount'
	},
	{
		title: '备注',
		dataIndex: 'memo'
	}
]
export const dutySubsidyColumns = [
	{
		title: '所属年月',
		dataIndex: 'yearMonth'
	},
	{
		title: '所属公司',
		dataIndex: 'company'
	},
	{
		title: '姓名',
		dataIndex: 'userName'
	},
	{
		title: '值班日期',
		dataIndex: 'btDate'
	},
	{
		title: '补助金额(元)',
		dataIndex: 'amount'
	},
	{
		title: '备注',
		dataIndex: 'memo'
	}
]
export const teacherSubsidyColumns = [
	{
		title: '所属年月',
		dataIndex: 'yearMonth'
	},
	{
		title: '所属公司',
		dataIndex: 'company'
	},
	{
		title: '姓名',
		dataIndex: 'userName'
	},
	{
		title: '所属部门',
		dataIndex: 'orgName'
	},
	{
		title: '岗位名称',
		dataIndex: 'position'
	},
	{
		title: '内部讲师级别',
		dataIndex: 'btNo',
		width: '180'
	},
	{
		title: '所讲授课程名称',
		dataIndex: 'btName',
		width: '180'
	},
	{
		title: '课程日期',
		dataIndex: 'btDate'
	},
	{
		title: '参训人数(人)',
		dataIndex: 'btContent',
		width: '120'
	},
	{
		title: '评估分数(分)',
		dataIndex: 'btScore',
		width: '120'
	},
	{
		title: '课时(精确到0.5h)',
		dataIndex: 'btNum',
		width: '180'
	},
	{
		title: '津贴标准(元/h)',
		dataIndex: 'btStandard1',
		width: '180'
	},
	{
		title: '津贴总计(元)',
		dataIndex: 'amount',
		width: '120'
	}
]
export const attendanceColumns = [
	{
		title: '所属年月',
		dataIndex: 'yearMonth',
		fixed: 'left'
	},

	{
		title: '部门',
		dataIndex: 'orgName',
		width: 150,
		fixed: 'left'
	},
	{
		title: '姓名',
		dataIndex: 'userName',
		fixed: 'left'
	},

	{
		title: '应计薪天数',
		dataIndex: 'requiredDay'
	},
	{
		title: '实勤天数',
		dataIndex: 'realDay'
	},
	{
		title: '迟到-A类',
		dataIndex: 'lateNumA'
	},
	{
		title: '迟到-B类',
		dataIndex: 'lateNumB'
	},
	{
		title: '迟到-C类',
		dataIndex: 'lateNumC'
	},
	{
		title: '实扣未打卡-上班',
		dataIndex: 'realUpMissNum',
		width: '130'
	},
	{
		title: '实扣未打卡-下班',
		dataIndex: 'realDownMissNum',
		width: '130'
	},
	{
		title: '未打卡-上班',
		dataIndex: 'upMissNum',
		width: '120'
	},
	{
		title: '未打卡-下班',
		dataIndex: 'downMissNum',
		width: '120'
	},

	{
		title: '旷工天数',
		dataIndex: 'minerDay'
	},
	{
		title: '事假天数',
		dataIndex: 'workDay'
	},
	{
		title: '病假天数',
		dataIndex: 'sickDay'
	},
	{
		title: '婚假天数',
		dataIndex: 'marryDay'
	},
	{
		title: '产假天数',
		dataIndex: 'materDay'
	},
	{
		title: '丧假天数',
		dataIndex: 'funDay'
	},
	{
		title: '年假天数',
		dataIndex: 'yearDay'
	},
	{
		title: '调休(h)',
		dataIndex: 'adjustHour'
	},
	//实扣
	// {
	//     title: '实扣旷工',
	//     dataIndex: 'realMinerDay',
	// },
	// {
	//     title: '实扣事假',
	//     dataIndex: 'realWorkDay',
	// },
	{
		title: '实扣全月病假',
		dataIndex: 'realMonthSickDay',
		width: '120'
	},
	{
		title: '实扣非全月病假',
		dataIndex: 'realUnMonthSickDay',
		width: '130'
	},
	{
		title: '产假',
		dataIndex: 'realMaterDay'
	},
	{
		title: '加班时长',
		dataIndex: 'overtimeHour'
	},
	{
		title: '备注',
		dataIndex: 'memo'
	},
	{
		title: '全勤奖',
		dataIndex: 'isFull',
		fixed: 'right'
	}
]
export const fieldSubsidiesColumns = [
	{
		title: '所属年月',
		dataIndex: 'yearMonth'
	},
	{
		title: '所属公司',
		dataIndex: 'company'
	},
	{
		title: '姓名',
		dataIndex: 'userName'
	},
	{
		title: '岗位',
		dataIndex: 'position'
	},
	{
		title: '部门',
		dataIndex: 'firstOrgName'
	},
	{
		title: '合同编号',
		dataIndex: 'btNo'
	},
	{
		title: '项目名称',
		dataIndex: 'btName'
	},
	{
		title: '开工日期',
		dataIndex: 'btDate'
	},
	{
		title: '竣工日期',
		dataIndex: 'btFinishDate'
	},
	{
		title: '项目所在地',
		dataIndex: 'btContent'
	},

	{
		title: '开始日期',
		dataIndex: 'btStartDate'
	},
	{
		title: '结束日期',
		dataIndex: 'btEndDate'
	},
	{
		title: '外业天数',
		dataIndex: 'btNum'
	},
	{
		title: '伙食补贴标准',
		dataIndex: 'btStandard1'
	},
	{
		title: '伙食补贴小计',
		dataIndex: 'btStandard1Total'
	},
	{
		title: '交通补贴标准',
		dataIndex: 'btStandard2'
	},
	{
		title: '交通补贴小计',
		dataIndex: 'btStandard2Total'
	},
	{
		title: '外业补助合计',
		dataIndex: 'amount'
	},
	{
		title: '备注',
		dataIndex: 'memo'
	}
]
export const socialSecurityColumns = [
	{
		title: '所属年月',
		dataIndex: 'yearMonth'
	},
	{
		title: '所属公司',
		dataIndex: 'company'
	},
	{
		title: '公司名称',
		dataIndex: 'unitName'
	},
	{
		title: '姓名',
		dataIndex: 'userName'
	},
	{
		title: '身份证号',
		dataIndex: 'idCardNumber'
	},
	// {
	//     title: '一级部门',
	//     dataIndex: 'firstOrgName',
	// },
	// {
	//     title: '二级部门',
	//     dataIndex: 'orgName',
	// },
	{
		title: '缴费基数',
		dataIndex: 'base'
	},
	{
		title: '合计-个人',
		dataIndex: 'per'
	},
	{
		title: '合计-单位',
		dataIndex: 'unit'
	},
	{
		title: '合计-应缴总金额',
		dataIndex: 'amount',
		width: 150
	},
	{
		title: '养老应缴金额',
		dataIndex: 'needPay'
	},
	{
		title: '养老-个人',
		dataIndex: 'ynPer'
	},
	{
		title: '养老-单位',
		dataIndex: 'ynUnit'
	},
	{
		title: '失业-个人',
		dataIndex: 'syPer'
	},
	{
		title: '失业-单位',
		dataIndex: 'syUnit'
	},
	{
		title: '工伤-单位',
		dataIndex: 'gsUnit'
	},
	{
		title: '医疗-个人',
		dataIndex: 'ylPer'
	},
	{
		title: '医疗-单位',
		dataIndex: 'ylUnit'
	},
	{
		title: '医疗-大额医疗',
		dataIndex: 'ylSale',
		width: 150
	},
	{
		title: '备注',
		dataIndex: 'memo'
	}
]
export const fundSubsidyColumns = [
	{
		title: '所属年月',
		dataIndex: 'yearMonth'
	},
	{
		title: '所属公司',
		dataIndex: 'company'
	},
	{
		title: '姓名',
		dataIndex: 'userName'
	},
	{
		title: '一级部门',
		dataIndex: 'firstOrgName'
	},
	{
		title: '公司名称',
		dataIndex: 'unitName'
	},
	{
		title: '缴费基数',
		dataIndex: 'base'
	},
	{
		title: '个人实际缴纳',
		dataIndex: 'per'
	},
	{
		title: '单位实际缴纳',
		dataIndex: 'unit'
	},
	{
		title: '差额',
		dataIndex: 'amount'
	},
	{
		title: '系统个人缴纳',
		dataIndex: 'sysPer'
	},
	{
		title: '备注',
		dataIndex: 'memo'
	}
]
export const specialDeductionsColumns = [
	{
		title: '所属年月',
		dataIndex: 'yearMonth'
	},
	{
		title: '所属公司',
		dataIndex: 'company'
	},
	{
		title: '姓名',
		dataIndex: 'userName'
	},
	{
		title: '一级部门',
		dataIndex: 'firstOrgName'
	},
	{
		title: '公司名称',
		dataIndex: 'unitName'
	},
	{
		title: '赡养老人',
		dataIndex: 'taxSy'
	},
	{
		title: '子女教育',
		dataIndex: 'taxZn'
	},
	{
		title: '房贷利息',
		dataIndex: 'taxFd'
	},
	{
		title: '住房租金',
		dataIndex: 'taxZf'
	},
	{
		title: '继续教育',
		dataIndex: 'taxJy'
	},
	{
		title: '婴幼儿照护',
		dataIndex: 'taxZh'
	},
	{
		title: '合计',
		dataIndex: 'amount'
	},
	{
		title: '备注',
		dataIndex: 'memo'
	}
]
export const indexColumns = [
	{
		title: '序号',
		align: 'center',
		type: 'index',
		notExport: true,
		width: '60'
	},
	{
		title: '所属月份',
		dataIndex: 'yearMonth'
	},
	{
		title: '工资发放公司',
		dataIndex: 'company',
		width: '130'
	},
	{
		title: '一级部门',
		dataIndex: 'firstOrgName',
		width: '130'
	},
	{
		title: '二级部门',
		dataIndex: 'orgName',
		width: '130'
	},
	{
		title: '姓名',
		dataIndex: 'userName'
	},
	{
		title: '员工类型',
		dataIndex: 'userType'
	},
	{
		title: '身份证',
		dataIndex: 'idCardNumber',
		showOverflowTooltip: true
	},
	{
		title: '工资结构',
		align: 'center',
		child: [
			{
				title: '基本工资',
				dataIndex: 'basicAmount'
			},
			{
				title: '岗位工资',
				dataIndex: 'postAmount'
			},
			{
				title: '考核工资',
				dataIndex: 'meritAmount'
			}
		]
	},
	{
		title: '绩效工资',
		align: 'center',
		child: [
			{
				title: '绩效系数',
				dataIndex: 'meritRate'
			},
			{
				title: '实发绩效',
				dataIndex: 'realMeritAmount'
			}
		]
	},
	{
		title: '附加工资',
		align: 'center',
		child: [
			{
				title: '注册补贴',
				dataIndex: 'registerAmount'
			},
			{
				title: '工龄工资',
				dataIndex: 'workAgeAmount'
			},
			{
				title: '全勤奖',
				dataIndex: 'fullAmount'
			},
			{
				title: '讲师津贴',
				dataIndex: 'teacherAmount'
			},
			{
				title: '值班补贴',
				dataIndex: 'dutyAmount'
			}
		]
	},
	{
		title: '考勤扣款',
		align: 'center',
		child: [
			{
				title: '病假',
				dataIndex: 'sickAmount'
			},
			{
				title: '事假',
				dataIndex: 'workAmount'
			},
			{
				title: '迟到',
				dataIndex: 'lateAmount'
			},
			{
				title: '旷工',
				dataIndex: 'minerAmount'
			},
			{
				title: '产假',
				dataIndex: 'materAmount'
			}
		]
	},
	{
		title: '当月入离职未满勤扣款',
		dataIndex: 'inOutAmount'
	},
	{
		title: '税前补发补扣',
		align: 'center',
		child: [
			{
				title: '其他税前补发',
				dataIndex: 'addAmount',
				width: '100'
			},
			{
				title: '其他税前补扣',
				dataIndex: 'minusAmount',
				width: '100'
			}
		]
	},
	{
		title: '公积金差额',
		dataIndex: 'gjjDiffAmount'
	},
	{
		title: '应发工资',
		dataIndex: 'grossPayAmount'
	},
	{
		title: '个人社保扣款',
		align: 'center',
		child: [
			{
				title: '养老',
				dataIndex: 'ynPer'
			},
			{
				title: '医疗',
				dataIndex: 'ylPer'
			},
			{
				title: '大额医疗',
				dataIndex: 'ylSale'
			},
			{
				title: '失业',
				dataIndex: 'syPer'
			},
			{
				title: '小计',
				dataIndex: 'per'
			}
		]
	},
	{
		title: '个人公积金扣款',
		dataIndex: 'sysPer',
		width: '120'
	},
	{
		title: '专项附加扣除项',
		align: 'center',
		child: [
			{
				title: '赡养老人',
				dataIndex: 'taxSy'
			},
			{
				title: '子女教育',
				dataIndex: 'taxZn'
			},
			{
				title: '房贷利息',
				dataIndex: 'taxFd'
			},
			{
				title: '住房租金',
				dataIndex: 'taxZf'
			},
			{
				title: '继续教育',
				dataIndex: 'taxJy'
			},
			{
				title: '婴幼儿照护',
				dataIndex: 'taxZh'
			}
		]
	},
	{
		title: '员工福利扣税额',
		dataIndex: 'empWelfareAmount',
		width: '110'
	},
	{
		title: '外业补助扣税额',
		dataIndex: 'outerAmount',
		width: '110'
	},
	{
		title: '其他税后补发',
		dataIndex: 'lastAddAmount',
		width: '110'
	},
	{
		title: '其他税后补扣',
		dataIndex: 'lastMinusAmount',
		width: '100'
	},
	{
		title: '本月应纳税所得额',
		dataIndex: 'taxIncomeAmount',
		width: '120'
	},
	{
		title: '累计应纳税所得额',
		dataIndex: 'ljTaxIncomeAmount',
		width: '120'
	},
	{
		title: '累计税额',
		dataIndex: 'ljTaxAmount',
		width: '120'
	},
	{
		title: '已缴累计税额',
		dataIndex: 'haveLjTaxAmount',
		width: '120'
	},
	{
		title: '本月应扣税额',
		dataIndex: 'monthTaxAmount',
		width: '120'
	},
	{
		title: '实发工资',
		dataIndex: 'realPayAmount',
		width: '120'
	}
]
// --------------------导入模板---------------------
export const monthlyStandardObj = {
	所属年月: 'yearMonth',
	身份证号: 'idCardNumber',
	姓名: 'userName',
	员工类别: 'userType',
	一级部门: 'firstOrgName',
	二级部门: 'orgName',
	公司: 'company',
	职位: 'position',
	入职日期: 'hireDate',
	生日: 'birthDay',
	离职日期: 'leaveDate',
	转正日期: 'positiveTime',
	基本工资: 'basicAmount',
	岗位工资: 'postAmount',
	绩效工资: 'meritAmount',
	月度标准工资: 'standardAmount',
	是否有工龄工资: 'haveSeniorityPay',
	是否有生日福利: 'haveBirthdayPay',
	是否实习生: 'isTry',
	是否标记: 'isSpec',
	绩效系数: 'meritRate',
	当月变动: 'monthChange',
	备注: 'memo'
}
export const attendanceObj = {
	所属年月: 'yearMonth',
	所属公司: 'company',
	身份证号: 'idCardNumber',
	姓名: 'userName',
	'实扣未打卡(上班)': 'realUpMissNum',
	'实扣未打卡(下班)': 'realDownMissNum',
	'未打卡（上班）': 'upMissNum',
	'未打卡（下班）': 'downMissNum',
	'迟到次数-A类': 'lateNumA',
	'迟到次数-B类': 'lateNumB',
	'迟到次数-C类': 'lateNumC',
	病假天数: 'sickDay',
	事假天数: 'workDay',
	旷工天数: 'minerDay',
	年假天数: 'yearDay',
	产假天数: 'materDay',
	婚假天数: 'marryDay',
	丧假天数: 'funDay',
	'调休（h）': 'adjustHour',
	'加班时长（h）': 'overtimeHour',
	实勤天数: 'realDay',
	'实扣-产假': 'realMaterDay',
	全月病假: 'realMonthSickDay',
	非全月病假: 'realUnMonthSickDay',
	应计薪天数: 'requiredDay',
	全勤奖: 'isFull',
	备注: 'memo'
}
export const socialSecurityObj = {
	所属年月: 'yearMonth',
	所属公司: 'company',
	公司名称: 'unitName',
	姓名: 'userName',
	身份证号: 'idCardNumber',
	缴费基数: 'base',

	'合计-个人': 'per',
	'合计-单位': 'unit',
	'合计-应缴总金': 'amount',
	养老应缴金额: 'needPay',
	'养老-个人': 'ynPer',
	'养老-单位': 'ynUnit',
	'失业-个人': 'syPer',
	'失业-单位': 'syUnit',
	'工伤-单位': 'gsUnit',
	'医疗-个人': 'ylPer',
	'医疗-单位': 'ylUnit',
	'医疗-大额医疗': 'ylSale'
}
export const fundSubsidyObj = {
	所属年月: 'yearMonth',
	所属公司: 'company',
	身份证号: 'idCardNumber',
	姓名: 'userName',
	公司名称: 'unitName',
	缴费基数: 'base',
	个人实际缴纳: 'per',
	单位实际缴纳: 'unit',
	差额: 'amount',
	系统个人缴纳: 'sysPer'
}
export const specialDeductionsObj = {
	所属年月: 'yearMonth',
	所属公司: 'company',
	身份证号: 'idCardNumber',
	姓名: 'userName',
	公司: 'unitName',
	赡养老人: 'taxSy',
	子女教育: 'taxZn',
	房贷利息: 'taxFd',
	住房租金: 'taxZf',
	继续教育: 'taxJy',
	婴幼儿照护: 'taxZh',
	合计: 'amount'
}

export const registerSubsidyObj = {
	所属年月: 'yearMonth',
	所属公司: 'company',
	姓名: 'userName',
	身份证号: 'idCardNumber',
	当月注册补贴金额: 'amount',
	备注: 'memo'
}
export const dutySubsidyObj = {
	所属年月: 'yearMonth',
	所属公司: 'company',
	姓名: 'userName',
	身份证号: 'idCardNumber',
	值班日期: 'btDate',
	补助金额: 'amount',
	备注: 'memo'
}
export const teacherSubsidyObj = {
	所属年月: 'yearMonth',
	所属公司: 'company',
	姓名: 'userName',
	身份证号: 'idCardNumber',
	所属部门: 'firstOrgName',
	岗位名称: 'position',
	内部讲师级别: 'btNo',
	所讲授课程名称: 'btName',
	课程日期: 'btDate',
	'参训人数(人)': 'btContent',
	'评估分数(分)': 'btScore',
	'课时(精确到0.5h)': 'btNum',
	'津贴标准(元/h)': 'btStandard1',
	'津贴总计(元)': 'amount',
	备注: 'memo'
}
export const fieldSubsidiesObj = {
	所属年月: 'yearMonth',
	所属公司: 'company',
	姓名: 'userName',
	身份证号: 'idCardNumber',
	岗位: 'position',
	部门: 'firstOrgName',
	合同编号: 'btNo',
	项目名称: 'btName',
	开工日期: 'btDate',
	竣工日期: 'btFinishDate',
	项目所在地: 'btContent',
	开始时间: 'btStartDate',
	结束时间: 'btEndDate',
	外业天数: 'btNum',
	伙食补助标准: 'btStandard1',
	伙食补助小计: 'btStandard1Total',
	交通补贴标准: 'btStandard2',
	交通补贴小计: 'btStandard2Total',
	外业补助合计: 'amount',
	备注: 'memo'
}
export const birthdayBenefitsObj = {
	所属年月: 'yearMonth',
	所属公司: 'company',
	身份证号: 'idCardNumber',
	发放单位: 'unitName',
	姓名: 'userName',
	福利类别: 'itemType',
	福利金额: 'amount',
	备注: 'memo'
}
export const indexObj = {
	姓名: 'userName',
	用户类型: 'userType',
	所属年月: 'yearMonth',
	身份证号: 'idCardNumber',
	工资发放公司: 'company',
	一级部门: 'firstOrgName',
	二级部门: 'orgName',
	基本工资: 'basicAmount',
	岗位工资: 'postAmount',
	考核工资: 'meritAmount',
	绩效系数: 'meritRate',
	实发绩效: 'realMeritAmount',
	注册补贴: 'registerAmount',
	工龄工资: 'workAgeAmount',
	全勤奖: 'fullAmount',
	讲师津贴: 'teacherAmount',
	值班补贴: 'dutyAmount',
	病假: 'sickAmount',
	事假: 'workAmount',
	迟到: 'lateAmount',
	旷工: 'minerAmount',
	产假: 'materAmount',
	当月入离职未满勤扣款: 'inOutAmount',
	其他税前补发: 'addAmount',
	其他税前补扣: 'minusAmount',
	公积金差额: 'gjjDiffAmount',
	应发工资: 'grossPayAmount',
	养老: 'ynPer',
	医疗: 'ylPer',
	大额医疗: 'ylSale',
	失业: 'syPer',
	小计: 'per',
	个人公积金扣款: 'sysPer',
	赡养老人: 'taxSy',
	子女教育: 'taxZn',
	房贷利息: 'taxFd',
	住房租金: 'taxZf',
	继续教育: 'taxJy',
	婴幼儿照护: 'taxZh',
	员工福利扣税额: 'empWelfareAmount',
	外业补助扣税额: 'outerAmount',
	其他税后补发: 'lastAddAmount',
	其他税后补扣: 'lastMinusAmount',
	本月应纳税所得额: 'taxIncomeAmount',
	累计应纳税所得额: 'ljTaxIncomeAmount',
	累计税额: 'ljTaxAmount',
	已缴累计税额: 'haveLjTaxAmount',
	本月应扣税额: 'monthTaxAmount',
	实发工资: 'realPayAmount'
}
// --------------------------------------------其他常量------------------------------------------------------------

// 人员类型
export const personOptionFmt = {
	总部: '1',
	分公司: '2',
	其他人员: '3'
}

export function getColumnProps(column) {
	const { title, dataIndex } = column
	return { label: title, prop: dataIndex, ...column }
}
