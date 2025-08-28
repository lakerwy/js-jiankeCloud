export const basicOption = [
	{ label: '试用人员', prop: 'personnelId' },
	// { label: '岗位职责', prop: 'dutyAttach' },
	{ label: '申请人类型', prop: 'applyType' },
	{ label: '审核人', prop: 'auditor' }
]

export const goalOption = [
	{ label: '考核指标', prop: 'title' },
	{ label: '目标', prop: 'goal' },
	{ label: '权重', prop: 'weight' }
]

export const becomeBasicOption = [
	{ label: '试用人员', prop: 'hrTryDutyId' },
	{ label: '毕业时间', prop: 'graduateDate' },
	{ label: '最高职称', prop: 'highTitleLever' },
	{ label: '考核类型', prop: 'type' },
	{ label: '注册证书', prop: 'certNo' }
]
export const becomeDeptOption = [
	{ label: '优点', prop: 'advantage' },
	{ label: '不足', prop: 'insufficient' },
	{ label: '工作改进建议', prop: 'workSuggestion' },
	{ label: '考核评定结果', prop: 'khResult' }
]
export const becomeHrOption = [
	{ label: '意见内容', prop: 'content' },
	{ label: '试用期薪资', prop: 'tryPay' },
	{ label: '转正后薪资', prop: 'turnPay' },
	{ label: '试用期职级', prop: 'tryLevel' },
	{ label: '转正后职级', prop: 'turnLevel' },
	{ label: '转正考察审批附件', prop: 'khspAttach' }
]
export const indexDetailOption = {
	bigTitle: '试用期考核责任',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '试用人员', prop: 'name' },
		{ label: '身份证号', prop: 'idNumber' },
		{ label: '部门', prop: 'dept' },
		{ label: '职务', prop: 'duty' },
		{ label: '入职日期', prop: 'hireDate' },
		{ label: '转正时间', prop: 'positiveTime' },
		{ label: '试用期', prop: 'trialPeriod' },
		{ label: '签约单位', prop: 'contractUnit' },
		{ label: '岗位职责', prop: 'dutyAttach', type: 'upload' },
		{ label: '申请人类型', prop: 'applyType' },
		{
			label: '试用期目标责任',
			prop: 'pointJson',
			type: 'table',
			columns: [
				{
					label: '考核指标/重点工作',
					prop: 'title'
				},
				{
					label: '目标',
					prop: 'goal'
				},
				{
					label: '权重（%）',
					prop: 'weight'
				}
			]
		}
	]
}
export const indexProbationAssessment = {
	bigTitle: '试用期转正考核',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '试用人员', prop: 'name' },
		{ label: '部门', prop: 'dept' },
		{ label: '职务', prop: 'duty' },
		{ label: '入职时间', prop: 'hireDate' },
		{ label: '转正时间', prop: 'positiveTime' },
		{ label: '毕业学校', prop: 'graduateSchool' },
		{ label: '最高学历', prop: 'highestEducation' },
		{ label: '专业', prop: 'major' },
		{ label: '毕业时间', prop: 'graduateDate' },
		{ label: '最高职称', prop: 'highTitleLever' },
		{ label: '考核类型', prop: 'type' },
		{ label: '注册证书', prop: 'certNo' },
		{ label: '申请人类型', prop: 'applyType' },
		{
			label: '试用期责任得分（70%）',
			prop: 'pointScoreJson',
			type: 'table',
			columns: [
				{
					label: '考核指标/重点工作',
					prop: 'title'
				},
				{
					label: '目标',
					prop: 'goal'
				},
				{
					label: '目标完成情况',
					prop: 'finish'
				},
				{
					label: '权重（%）',
					prop: 'weight'
				},
				{
					label: '评分（10）',
					prop: 'mark'
				}
			]
		},
		{
			label: '综合素质得分（30%）',
			prop: 'zhszScoreJson',
			type: 'table',
			columns: [
				{
					label: '考核项目',
					prop: 'title'
				},
				{
					label: '考核标准',
					prop: 'goal'
				},
				{
					label: '权重',
					prop: 'weight'
				},
				{
					label: '评分（10）',
					prop: 'mark'
				}
			]
		},
		{ label: '试用期部门转正意见', type: 'group' },
		{ label: '试用期责任得分 （70%）', prop: 'syzrScore' },
		{ label: '综合素质得分（占30%）', prop: 'zhszScore' },
		{ label: '总分（100）', prop: 'totalScore' },
		{ label: '优点', prop: 'advantage' },
		{ label: '不足', prop: 'insufficient' },
		{ label: '工作改进建议', prop: 'workSuggestion' },
		{ label: '考核评定结果', prop: 'khResult' },
		{ label: '人力资源中心意见', type: 'group' },
		{ label: '意见内容', prop: 'content' },
		{ label: '试用期薪资', prop: 'tryPay' },
		{ label: '转正后薪资', prop: 'turnPay' },
		{ label: '试用期职级', prop: 'tryLevel' },
		{ label: '转正后职级', prop: 'turnLevel' },
		{ label: '转正考察审批附件', prop: 'khspAttach', type: 'upload' },
		{ label: '备注', prop: 'memo' }
	]
}
export const indexEmployeeEntry = {
	bigTitle: '人员面试入职流程',
	formJson: [
		{ label: '人员登记信息', type: 'group' },
		{ label: '应聘登记信息', prop: 'imgInfo', type: 'upload' },
		{ label: '基本信息', type: 'group' },
		{ label: '姓名', prop: 'name' },
		{ label: '年龄', prop: 'age' },
		{ label: '职称', prop: 'professionalTitle' },
		{ label: '职称专业', prop: 'professionalMajor' },
		{ label: '应聘部门', prop: 'needDept' },
		{ label: '应聘岗位', prop: 'applyPost' },
		{ label: '应聘信息来源', prop: 'infoResource' },
		{ label: '简历', prop: 'resumeAttach', type: 'upload' },
		{
			label: '教育情况',
			prop: 'eduJson',
			type: 'table',
			columns: [
				{
					label: '起止时间',
					prop: 'timedOut'
				},
				{
					label: '学校名称',
					prop: 'schoolName'
				},
				{
					label: '专业',
					prop: 'specialized'
				},
				{
					label: '学历',
					prop: 'degree'
				},
				{
					label: '学校类别',
					prop: 'schoolAtegory'
				},
				{
					label: '是否统招',
					fixed: 'right',
					prop: 'isMap'
				}
			]
		},
		{ label: '学历证明', type: 'group' },
		{ label: '毕业证扫描件', prop: 'graduationCert', type: 'upload' },
		{ label: '学业证扫描件', prop: 'academicCert', type: 'upload' },
		{ label: '学籍查询报告', prop: 'studentReport', type: 'upload' },

		{ label: '面试评估/录用意见', type: 'group' },
		{ label: '执业资格证书核查', prop: 'backgroundReport', type: 'upload' },
		{ label: '学历验证', prop: 'educationReport', type: 'upload' },
		{ label: '收入证明', prop: 'incomeReport', type: 'upload' },
		{ label: '其他附件', prop: 'otherAttach', type: 'upload' },
		{ label: '试用期薪资(月薪)', prop: 'trialSalary' },
		{ label: '试用期绩效', prop: 'contractPerformance' },
		{ label: '社保缴纳基数', prop: 'socialSecurityBase' },
		{ label: '转正薪资(月薪)', prop: 'transferSalary' },
		{ label: '转正绩效', prop: 'transferPerformance' },
		{ label: '公积金基数', prop: 'fundBase' },
		{ label: '试用期限(月)', prop: 'trialPeriod' },
		{ label: '综合年薪(万元/年)', prop: 'yearSalary' },
		{ label: '其他(如注册补贴)', prop: 'otherCompensation' },
		{ label: '拟入职日期', prop: 'joinDate' }
	]
}

// 校招部门审核
export const indexSchoolDept = {
	bigTitle: '校招部门审核',
	formJson: [
		{ label: '部门审核', type: 'group' },

		{ label: '审核人', prop: 'name' },
		{ label: '审核时间', prop: 'age' },

		{
			label: '面试详情',
			prop: 'resumeJson',
			type: 'table',
			columns: [
				{
					label: '起止时间',
					prop: 'timedOut'
				},
				{
					label: '学校名称',
					prop: 'schoolName'
				},
				{
					label: '专业',
					prop: 'specialized'
				},
				{
					label: '学历',
					prop: 'degree'
				},
				{
					label: '学校类别',
					prop: 'schoolAtegory'
				},
				{
					label: '是否统招',
					prop: 'isMap'
				}
			]
		}
	]
}

export const indexSchoolJoin = {
	bigTitle: '校招人员面试入职流程',
	formJson: [
		{ label: '人员登记信息', type: 'group' },
		{ label: '应聘登记信息', prop: 'imgInfo', type: 'upload' },
		{ label: '基本信息', type: 'group' },
		{ label: '姓名', prop: 'name' },
		{ label: '年龄', prop: 'age' },
		{ label: '应聘部门', prop: 'dept' },
		{ label: '岗位类别', prop: 'postType' },

		{ label: '简历', prop: 'resumeAttach', type: 'upload' },
		{
			label: '教育情况',
			prop: 'eduJson',
			type: 'table',
			columns: [
				{
					label: '起止时间',
					prop: 'timedOut'
				},
				{
					label: '学校名称',
					prop: 'schoolName'
				},
				{
					label: '专业',
					prop: 'specialized'
				},
				{
					label: '学历',
					prop: 'degree'
				},
				{
					label: '学校类别',
					prop: 'schoolAtegory'
				},
				{
					label: '是否统招',
					prop: 'isMap'
				}
			]
		},
		{ label: '匹配岗位说明书任职资格要求', type: 'group' },
		{ label: '学历', prop: 'educationLevel' },
		{ label: '专业', prop: 'degreeLevel' },
		{ label: '学习成绩', prop: 'academicPerformance' },
		{ label: '实践经验', prop: 'experienceLevel' },
		{ label: '素质能力', prop: 'abilityLevel' },

		{ label: '建议薪酬', type: 'group' },
		{ label: '试用期薪资(月薪)', prop: 'trialSalary' },
		{ label: '试用期限(月)', prop: 'trialMonth' },
		{ label: '社保缴纳基数', prop: 'socialSecurityBase' },
		{ label: '转正薪资(月薪)', prop: 'transferSalary' },
		{ label: '公积金基数', prop: 'fundBase' },
		{ label: '其他(如注册补贴)', prop: 'transferOther' },
		{ label: '拟入职日期', prop: 'joinDate' }
	]
}
/*--------注册补贴申请-----------*/
export const applyRules = [
	{ label: '注册等级', prop: 'level' },
	{ label: '注册类别', prop: 'type' },
	{ label: '注册专业', prop: 'major' }
]
export const resultRules1 = [
	{ label: '费用类型', prop: 'feeType' },
	{ label: '费用归属部门', prop: 'belongType' }
]
export const resultRules2 = [
	{ label: '注册等级', prop: 'level' },
	{ label: '注册类别', prop: 'type' },
	{ label: '注册专业', prop: 'major' },
	{ label: '补贴标准', prop: 'standard' },
	{ label: '系数', prop: 'rate' },
	{ label: '是否通过审核', prop: 'isPass' }
]
export const indexSubsidyReg = {
	bigTitle: '注册补贴申请',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '申请人', prop: 'name' },
		{ label: '职位', prop: 'position' },
		{ label: '身份证号', prop: 'idCardNumber' },
		{ label: '一级部门', prop: 'firstOrgName' },
		{ label: '二级部门', prop: 'orgName' },
		{ label: '入职时间', prop: 'hireDate' },
		{ label: '最高学历', prop: 'education' },
		{ label: '毕业院校', prop: 'college' },
		{ label: '专业', prop: 'major' },
		{ label: '毕业时间', prop: 'gradTime' },
		{ label: '职称等级', prop: 'certLevel' },
		{ label: '职称专业', prop: 'certMajor' },
		{
			label: '已有证书',
			prop: 'haveJson',
			type: 'table',
			columns: [
				{
					label: '注册等级',
					prop: 'level'
				},
				{
					label: '注册类别',
					prop: 'type'
				},
				{
					label: '注册专业',
					prop: 'major'
				},
				{
					label: '补贴金额',
					prop: 'amount'
				},
				{
					label: '身份证号',
					prop: 'idCardNumber'
				}
			]
		},
		{
			label: '本次申请',
			prop: 'applyJson',
			type: 'table',
			columns: [
				{
					label: '注册等级',
					prop: 'level'
				},
				{
					label: '注册类别',
					prop: 'type'
				},
				{
					label: '注册专业',
					prop: 'major'
				},
				{
					label: '注册成功日期',
					prop: 'regDate'
				}
			]
		},
		{ label: '承诺书扫描件', type: 'group' },
		{ label: '注册补贴证书扫描件', prop: 'memo', type: 'upload' },
		{ label: '上传承诺书扫描件', prop: 'attach', type: 'upload' },
		{
			label: '结果反馈',
			prop: 'resultJson',
			type: 'table',
			columns: [
				{
					label: '注册等级',
					prop: 'level'
				},
				{
					label: '注册类别',
					prop: 'type'
				},
				{
					label: '注册专业',
					prop: 'major'
				},
				{
					label: '补贴标准',
					prop: 'standard'
				},
				{
					label: '系数',
					prop: 'rate'
				},
				{
					label: '补贴金额',
					prop: 'amount'
				},
				{
					label: '费用类型',
					prop: 'feeType'
				},
				{
					label: '费用归属部门',
					prop: 'belongType'
				},
				{
					label: '是否通过审核',
					prop: 'isPass'
				},
				{
					label: '备注',
					prop: 'memo'
				}
			]
		},
		{ label: '归属集团金额合计', prop: 'jtTotal' },
		{ label: '归属部门金额合计', prop: 'deptTotal' },
		{ label: '小计', prop: 'sumTotal' }
	]
}

export const indexReception = {
	bigTitle: '接待申请',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '申请人', prop: 'applicant' },
		{ label: '来访单位', prop: 'visitUnit' },
		{ label: '接待事由', prop: 'reasons' },
		{ label: '来访日期', prop: 'visitDate' },
		{ label: '交通需求', prop: 'trafficDemand' },
		{ label: '来访人员停车需求', prop: 'parkDemand' },
		{ label: '用餐需求', prop: 'dinersDemand' },
		{ label: '用餐人数', prop: 'dinersNums' },
		{ label: '住宿需求', prop: 'stayDemand' },
		{ label: '入住时间', prop: 'stayTimes' },
		{ label: '欢迎图文字', prop: 'welcomeText' },
		{ label: '拍照需求', prop: 'isPhoto' },
		{ label: '是否需要上公众号宣传', prop: 'isAccounts' },
		{ label: '会议室使用需求', prop: 'isMeeting' },
		{ label: '会议室可选资源', prop: 'meetResource' },
		{ label: '接待安排', prop: 'arrangement' },
		{ label: '宣传环节', prop: 'publicity' },
		{ label: '宣传环节附件', prop: 'publicityAttach', type: 'upload' },
		{ label: '技术支持环节', prop: 'support' },
		{
			label: '来访人员信息',
			prop: 'visitList',
			type: 'table',
			columns: [
				{
					label: '姓名',
					prop: 'userName'
				},
				{
					label: '职务',
					prop: 'dept'
				},
				{
					label: '联系方式',
					prop: 'phone'
				}
			]
		},
		{
			label: '我司参会人员',
			prop: 'ourUserList',
			type: 'table',
			columns: [
				{
					label: '姓名',
					prop: 'userName'
				},
				{
					label: '职务',
					prop: 'dept'
				}
			]
		},
		{ label: '议程安排', type: 'group' },
		{ label: '会议日期', prop: 'meetDate' },
		{ label: '会议时间', prop: 'meetTime' },
		{ label: '会议地点', prop: 'meetPlace' },
		{ label: '会议主持', prop: 'meetDirect' },
		{ label: '会议流程', prop: 'meetFlow' },
		{
			label: '行政部配合人员安排',
			prop: 'divisionList',
			type: 'table',
			columns: [
				{
					label: '岗位',
					prop: 'post'
				},
				{
					label: '姓名',
					prop: 'name'
				},
				{
					label: '配合事项',
					prop: 'affair'
				},
				{
					label: '时间',
					prop: 'time'
				},
				{
					label: '加班时长',
					prop: 'duration'
				}
			]
		}
	]
}

export const indexGoodsApplay = {
	bigTitle: '物资领用申请',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '领用部门', prop: 'deptName' },
		{ label: '领用人', prop: 'optName' },
		{
			label: '物资清单',
			prop: 'goodsApplyList',
			type: 'table',
			columns: [
				{
					label: '物资名称',
					prop: 'goodName'
				},
				{
					label: '数量',
					prop: 'goodNum'
				},
				{
					label: '单价（元）',
					prop: 'goodPrice'
				},
				{
					label: '总价（元）',
					prop: 'goodTotal'
				},
				{
					label: '备注',
					prop: 'goodMemo'
				}
			]
		}
	]
}
