export const prjSubjectOptions = ['总部', '分公司', '零星', '其他']
export const prjContentOption = ['勘察', '设计', '施工', '造价咨询', '监理', '质量检测']
export const biddTypeOption = ['公开招标', '邀请招标', '磋商议价', '直接委托', '其他']
export const prjManageTypeOption = [
	'勘察承包',
	'勘察设计承包',
	'工程总承包(EPC)+联合体形式',
	'工程总承包(EPC)+非联合体形式',
	'施工总承包(PC)',
	'工程总承包(EPC+F)+投资+联合体形式',
	'工程总承包(EPC+F)+投资+非联合体形式',
	'其他:请说明'
]
export const lonelyObjOption = [
	{
		label: '项目承包方（联合体）',
		value: 0
	},
	{
		label: '内部牵头生产部门',
		value: 1
	},
	{
		label: '内部协同生产部门',
		value: 2
	},
	{
		label: '合作单位',
		value: 3
	}
]
export const rules = [
	{
		prop: 'prjName',
		label: '项目名称'
	},
	{
		prop: 'auditor',
		label: '项目对接人'
	},
	{
		prop: 'expenseHandler',
		label: '经营费经手人'
	},
	{
		prop: 'prjManageType',
		label: '项目管理模式'
	},
	{
		prop: 'isSpecial',
		label: '战略类型'
	},
	{
		prop: 'contractIncome',
		label: '合同收入'
	},
	{
		prop: 'totalIncome',
		label: '总成本'
	},
	{
		prop: 'totalBenefits',
		label: '总效益'
	},
	{
		prop: 'selfIncome',
		label: '自营收入'
	},
	{
		prop: 'selfCost',
		label: '自营成本'
	},
	{
		prop: 'selfBenefits',
		label: '自营效益'
	},
	{
		prop: 'responsibilityRatio',
		label: '责任上缴比例'
	},
	{
		prop: 'responsibilityAmount',
		label: '责任上缴金额'
	},
	{
		prop: 'costAttach',
		label: '附件'
	},
	{
		prop: 'planTime',
		label: '工期'
	},
	{
		prop: 'planLeader',
		label: '项目经理'
	},
	{
		prop: 'planAttach',
		label: '计划附件'
	},
	{
		prop: 'cashAnalysis',
		label: '收款条件分析'
	},
	{
		prop: 'cashRisk',
		label: '收款风险'
	},
	{
		prop: 'cashStartTime',
		label: '预计首次回款时间'
	},
	{
		prop: 'cashNeed',
		label: '垫资需求'
	},
	{
		prop: 'cashEndTime',
		label: '预计末次回款时间'
	},
	{
		prop: 'cashHighTime',
		label: '垫资金额最高峰时间'
	},
	{
		prop: 'totalCashNeed',
		label: '累计需要垫资金额'
	},
	{
		prop: 'cashAttach',
		label: '现金流量附件'
	},
	{
		prop: 'cashTerm',
		label: '项目合同收款条款'
	}
]
export const indexProjectApplication = {
	bigTitle: '立项申请表',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '关联信息', prop: 'chance' },
		{ label: '所属单位', prop: 'unit' },
		{ label: '立项主体', prop: 'isHead' },
		{ label: '项目来源', prop: 'head' },
		{ label: '项目名称', prop: 'name' },
		{ label: '行业分类', prop: 'industryClassification' },
		{ label: '是否EPC', prop: 'isEpcText' },
		{ label: '是否牵头', prop: 'isLeadText' },
		{ label: '是否EPC+F', prop: 'isEpcfText' },
		{ label: '项目类型', prop: 'type' },
		{ label: '招标网址', prop: 'scale' },
		{ label: '投资额', prop: 'investment' },
		{ label: '是否联合体', prop: 'isConsortiumText' },
		{ label: '是否协同', prop: 'isCooperateText' },
		{ label: '是否为重大项目', prop: 'isVital' },
		{ label: '项目技术负责人', prop: 'projectTechHeader' },
		{ label: '协同部门', prop: 'cooperateDept' },
		{ label: '建设地点', prop: 'location' },
		{ label: '项目地址', prop: 'projectAddress' },
		{ label: '项目属性', prop: 'source' },
		{ label: '所属大区', prop: 'region' },
		{ label: '所在地区域经理', prop: 'regionalManager' },
		{ label: '项目介绍', prop: 'introduce' },
		{ label: '招标文件立项申请表联合体协议中标通知书', prop: 'attachment', type: 'upload' },
		{ label: '投标信息', type: 'group' },
		{ label: '开标日期', prop: 'startDate' },
		{ label: '项目负责人', prop: 'projectHeader' },
		{ label: '合作方责任人', prop: 'leader' },
		{ label: '责任部门', prop: 'dept' },
		{ label: '项目开拓部门', prop: 'manageDept' },
		{ label: '我方负责人', prop: 'areaLeader' },
		{ label: '是否主投', prop: 'isMainText' },
		{ label: '投标保证金', prop: 'bond' },
		{ label: '投标限价', prop: 'priceLimit' },
		{ label: '投标专员', prop: 'bidManger' },
		{ label: '招标代理机构', prop: 'biddingAgenct' },
		{ label: '联系人', prop: 'biddingHeader' },
		{ label: '联系电话', prop: 'biddingPhone' },
		{ label: '建设单位', prop: 'project' },
		{ label: '联系人', prop: 'projectContacts' },
		{ label: '联系电话', prop: 'projectPhone' },
		{ label: '设计单位', prop: 'designUnit' },
		{ label: '监理单位', prop: 'controlUnit' },
		{
			label: '项目开拓部门',
			prop: 'devDept',
			type: 'table',
			columns: [
				{
					label: '项目开拓部门',
					prop: 'name'
				},
				{
					label: '部门负责人',
					prop: 'directorName'
				},
				{
					label: '占比(%)',
					prop: 'ratio'
				}
			]
		}
	]
}
export const ownerNatureOptions = [
	{
		value: '国营企业'
	},
	{
		value: '民营企业'
	},
	{
		value: '国营股份企业'
	},
	{
		value: '民营股份企业'
	},
	{
		value: '联营企业'
	},
	{
		value: '外商投资企业'
	},
	{
		value: '事业单位'
	},
	{
		value: '行政单位'
	}
]

export const ownerCheckOptions = [
	{
		label: '申请人单位',
		prop: 'applyUnit'
	},
	{
		label: '业主单位名称',
		prop: 'ownerName'
	},
	{
		label: '业主方性质',
		prop: 'ownerNature'
	},
	{
		label: '成立时间',
		prop: 'startDate'
	},
	{
		label: '注册资本（万元）',
		prop: 'capital'
	},
	{
		label: '法定代表人',
		prop: 'legalRepresentative'
	},
	{
		label: '实缴资本（万元）',
		prop: 'paidCapital'
	},
	{
		label: '统一社会信用代码',
		prop: 'creditCode'
	},
	{
		label: '经营范围',
		prop: 'businessScope'
	},
	{
		label: '经营资质',
		prop: 'businessCertificate'
	},
	{
		label: '身份证扫描件',
		prop: 'legalIdScan'
	},
	{
		label: '近三年股东变更情况',
		prop: 'changeInfo'
	},
	{
		label: '自评意见',
		prop: 'selfOpinion'
	},
	{
		label: '股东信息',
		prop: 'shareholderList'
	},
	{
		label: '高管信息',
		prop: 'executiveList'
	},
	{
		label: '业主方入库资信综合评价',
		prop: 'evaluateList'
	},
	{
		label: '风险提示',
		prop: 'riskList'
	}
]

export const ownerChenckShareholderList = [
	{
		label: '股东名称',
		prop: 'name'
	},
	{
		label: '股东性质',
		prop: 'ownerNature'
	},
	{ label: '持股比例', prop: 'ratio' },
	{ label: '经营范围', prop: 'range' },
	{ label: '法定代表人', prop: 'person' },
	{ label: '是否被列入失信被执行人名单', prop: 'isExecuted' },
	{ label: '股东是否被列为重大税收违法失信主体', prop: 'isTax' },
	{ label: '股东是否存在司法清算', prop: 'isClear' }
]
export const ownerChenckExecutiveList = [
	{
		label: '职位',
		prop: 'designation'
	},
	{
		label: '姓名',
		prop: 'name'
	},
	{ label: '电话/邮箱', prop: 'email' },

	{ label: '持股比例情况', prop: 'ratio' },
	{ label: '是否被列入失信被执行人名单', prop: 'isTax' }
]
export const ownerChenckEvaluateList = [
	{
		label: '结论',
		prop: 'result'
	}
]
export const ownerChenckRiskList = [
	{
		label: '审批人',
		prop: 'approver'
	},
	{
		label: '风险提示',
		prop: 'risk'
	},
	{
		label: '建议',
		prop: 'suggestion'
	},
	{
		label: '审批意见',
		prop: 'opinion'
	},
	{
		label: '是否允许备案',
		prop: 'isRecord'
	}
]

export const indexPrjMou = {
	bigTitle: '项目承接备忘录',
	formJson: [
		{ label: '项目信息', type: 'group' },
		{ label: '项目名称', prop: 'prjName' },
		{ label: '申请时间', prop: 'applyDate' },
		{ label: '项目概要', prop: 'prjMemo' },
		{ label: '项目类型', prop: 'prjType' },
		{ label: '建设单位', prop: 'devUnit' },
		{ label: '分公司/合作单位', prop: 'partnerType' },
		{ label: '分公司/合作单位名称', prop: 'partnerUnit' },
		{ label: '分公司/合作单位联系人', prop: 'partnerContact' },
		{ label: '分公司/合作单位联系方式', prop: 'partnerTel' },
		{ label: '备案摘要', prop: 'registMemo' },
		{ label: '预估签约合同额(万元)', prop: 'htAmount' },
		{ label: '预估投标时间', prop: 'bidDate' },
		{ label: '预估合同签订时间', prop: 'signDate' },
		{ label: '经办部门', prop: 'deptName' },
		{
			label: '项目生产内部分工',
			prop: 'itemList',
			type: 'table',
			columns: [
				{
					label: '部门名称',
					prop: 'deptName'
				},
				{
					label: '部门负责人',
					prop: 'deptAuditorName'
				},
				{
					label: '承包类型',
					prop: 'mouType'
				},
				{
					label: '工作内容',
					prop: 'content'
				},
				{
					label: '备注',
					prop: 'memo'
				}
			]
		},
		{ label: '项目承接备忘录-详细说明', type: 'group' },
		{ label: '备忘录详细说明', prop: 'prjDesc' },
		{ label: '分公司/合作人', prop: 'prjPartner' },
		{ label: '附件', prop: 'prjAttach', type: 'upload' }
	]
}
