export const refuseFmt = {
	1: '初筛不通过',
	2: '面试不通过',
	3: 'Offer拒收'
}
// export const refuseTypeFmt = {
//     1: '通过',
//     2: '不通过',
//     3: '未到面'
// }
export const recordFmt = {
	1: '本科',
	2: '硕士',
	3: '博士'
}
export const menuList = {
	COLLECT: 0, // 简历收集分析
	CLASSIFICATION: 1, // 专业类别分析
	LEVELS: 2, // 学历层次分析
	FILTER: 3, // 有效简历&初筛合格
	PASSING: 4, // 到面率&通过率
	REFUSE: 5, // offer拒绝部门分布
	PASSPERSON: 6, // 录取到岗分析
	REFUSERESON: 7 // offer拒绝原因分析
}
export const navigationList = [
	{
		name: '简历收集分析',
		ref: 'collect',
		value: 1
	},
	{
		name: '专业类别分析',
		ref: 'classification',
		value: 2
	},
	{
		name: '学历层次分析',
		ref: 'levels',
		value: 3
	},
	{
		name: '有效简历&初筛合格',
		ref: 'filter',
		value: 4
	},
	{
		name: '到面率&通过率',
		ref: 'passing',
		value: 5
	},
	{
		name: 'offer拒绝部门分布',
		ref: 'refuse',
		value: 6
	},
	{
		name: '录取到岗分析',
		ref: 'passPerson',
		value: 7
	},
	{
		name: 'offer拒绝原因分析',
		ref: 'refuseReson',
		value: 8
	}
]
export const rusumeTitleList = [
	{
		name: '数据统计',
		ref: 'totalRef',
		value: 0
	},
	{
		name: '招聘转化率',
		ref: 'ld_ZHL',
		value: 1
	},
	{
		name: '渠道投递占比分析',
		ref: 'classification',
		value: 2
	},
	{
		name: '有效简历占比分析',
		ref: 'levels',
		value: 3
	},
	{
		name: '面试人数占比分析',
		ref: 'filter',
		value: 4
	},
	{
		name: '试用人数占比分析',
		ref: 'passing',
		value: 5
	},
	{
		name: '招聘未达成原因分析',
		ref: 'refuse',
		value: 6
	},
	{
		name: '社会招聘完成情况',
		ref: 'passPerson',
		value: 7
	},
	{
		name: '入职人渠道来源',
		ref: 'refuseReson',
		value: 8
	}
]

export const resumeStatusEnum = {
	Send: '1',
	NotPass: '2',
	ReSend: '3',
	PreInterview: '4',
	Notified: '5',
	NotFace: '6',
	Break: '7',
	PreOffer: '8',
	Arrived: '9',
	Refuse: '10'
}

export const resumeStatusText = {
	1: 'Send',
	2: 'NotPass',
	3: 'ReSend',
	4: 'PreInterview',
	5: 'Notified',
	6: 'NotFace',
	7: 'Break',
	8: 'PreOffer',
	9: 'Arrived',
	10: 'Refuse'
}

export const resumeActionEnum = {
	HRFilter: 1,
	DeptFilter: 2,
	InterviewNotice: 3,
	InterviewRigster: 4,
	Offer: 5,
	Assign: 6,
	CancelAssign: 7
}

export const resumeResultEnum = {
	1: '通过',
	2: '不通过',
	3: '未到面',
	4: '接收 Offer',
	5: '拒绝 Offer',
	6: '转发部门'
}

export const resumeTypeEnum = {
	1: '初筛不通过',
	2: '面试不通过',
	3: 'Offer 不通过'
}

// 老板娘
export const generalUserid = '1666651349682008066'

// '殷伟哲', '宋光', '李黎', '毛定华', '严驰', '韩明旭', '刘进军'
export const specificArray = [
	'1666651343210196993',
	'1666651343793205249',
	'1666651347924594689',
	'1666651350030135298',
	'1666651351250677761',
	'1666651358435520514',
	'1666651361690300417'
]
