export const dictionaryTypeEnum = {
	1: '初筛不通过',
	2: '面试不通过',
	3: 'Offer 不通过',
	4: '战略合作资源库细分行业',
	5: '固定资产'
}

export const dictionaryType = {
	HRREFUSE1: '1',
	HRREFUSE2: '2',
	HRREFUSE3: '3',
	ZHANLUE: '4',
	ASSETS: '5'
}
export const projectType = {
	MAIN: '1',
	SUB: '2'
}

export const yesnoEnum = [
	{ name: '', label: '是', value: 1 },
	{ name: '', label: '否', value: 2 }
]

export const moveType = {
	ZHUANZHENG: '0',
	DIAOGANG: '1',
	LIZHI: '2'
}
// 立项主体：1-总部，2-分公司
export const isHeadType = {
	MAIN: '1',
	UNMAIN: '2',
	OTHER: '3'
}
// 是否EPC:1-是，2-否
export const isEpcType = {
	YES: '1',
	NO: '2'
}

export const processStatus = {
	COMPLETED: '1',
	ACTIVE: '0',
	REVOKE: '2',
	REJECT: '3',
	END: '4',
	Scored: '100'
}
export const processStatusFmt = {
	0: '审核中',
	1: '已办结',
	2: '已撤回',
	3: '已拒绝',
	4: '已撤回',
	5: '已终止'
}
export const processStatusColor = {
	0: 'warning',
	1: 'success',
	2: 'info',
	3: 'danger'
}
// 社招状态字典
export const resumeStatusFmt = {
	1: '待推送',
	2: '淘汰',
	3: '待面试',
	4: '初试通过',
	5: '复试通过',
	6: '待录取',
	7: '已接受OFFER',
	8: '已拒绝OFFER'
}

export const statusOptions = {
	0: {
		label: '审核中',
		type: 'warning'
	},
	1: {
		label: '已办结',
		type: 'success'
	},
	2: {
		label: '已撤回',
		type: 'info'
	},
	3: {
		label: '已拒绝',
		type: 'error'
	},

	4: {
		label: '已终止',
		type: 'error'
	}
}

export const seasonFmt = ref({
	1: '第一季度',
	2: '第二季度',
	3: '第三季度',
	4: '第四季度'
})
export const seasonOptions = [
	{
		label: '第一季度',
		value: 1
	},
	{
		label: '第二季度',
		value: 2
	},
	{
		label: '第三季度',
		value: 3
	},
	{
		label: '第四季度',
		value: 4
	}
]

export const monthEnum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

export const provinceEnum = [
	'北京市',
	'天津市',
	'河北',
	'山西',
	'内蒙古',
	'辽宁',
	'吉林',
	'黑龙江',
	'上海市',
	'江苏',
	'浙江',
	'安徽',
	'福建',
	'江西',
	'山东',
	'河南',
	'湖北',
	'湖南',
	'广东',
	'广西',
	'海南',
	'重庆市',
	'四川',
	'贵州',
	'云南',
	'西藏',
	'陕西',
	'甘肃',
	'青海',
	'宁夏',
	'新疆'
]

// 生产院设计师 - 校审
export const designerDict = {
	新能源工程设计研究院: '1686988022011723777',
	水利水电规划设计研究院: '1681208308852166658',
	物流与工业工程规划设计院: '1737282104663785474',
	国土空间规划设计研究院: '1666651351099682817',
	市政设计一院: '1666651351900794881',
	建筑设计研究院: '1666651348427911169',
	环境资源设计院: '1666651344925667329',
	能源动力设计院: '1666651345072467970',
	交通规划设计院: '1666651368086614018',
	景观规划院: '1666651347249311745',
	勘察设计院: '1666651357542133761',
	测绘地理信息院: '1689806213641469953',
	湖北建科工程技术有限公司: '1666651348885090306',
	工程咨询与造价事业部: '1704293265101090818'
}

// 任务管理状态
// 任务状态 - 0 未确认，1 已确认，2 已取消，3 进行中，4 已完成
// 1 激活 2 已确认 3 已完成 4 暂停中 5 已取消
export const taskStatusOptions = [
	{
		label: '激活',
		value: '1'
	},
	{
		label: '已确认',
		value: '2'
	},
	{
		label: '已完成',
		value: '3'
	},
	{
		label: '暂停中',
		value: '4'
	},
	{
		label: '已取消',
		value: '5'
	}
]

// epc 服务器配置
export const epcServer = {
	username: 'root',
	password: '123456',
	dbIp: '10.0.33.81',
	port: '3307'
}

//配置开票单位
export const selectBillUnit = [
	{
		value: '建科国际'
	},
	{
		value: '工程技术'
	},
	{
		value: '黄陂分公司'
	},
	{
		value: '蔡甸分公司'
	},
	{
		value: '连州分公司'
	},
	{
		value: '数字信息技术'
	},
	{
		value: '长江新区分公司'
	}
]
// 分公司日常费用拨付 款项性质option
export const clauseOption = [
	{
		label: '转给总公司',
		data: [
			{ label: '保证金' },
			{ label: '保函、代理费等' },
			{ label: '管理费' },
			{ label: '签字费' },
			{ label: '税差' },
			{ label: '分公司收款' },
			{ label: '其他' }
		]
	},
	{
		label: '费用报销',
		data: [{ label: '差旅费' }, { label: '办公费' }, { label: '招待费' }, { label: '福利费' }, { label: '其他' }]
	},
	{
		label: '工资社保等',
		data: [{ label: '工资' }, { label: '公积金' }, { label: '社保' }]
	},
	{
		label: '还借款',
		data: [{ label: '个人' }, { label: '单位' }]
	},
	{
		label: '其他',
		data: [{ label: '其他' }]
	}
]

// 分公司全部区域
export const subAreaList = [
	{
		label: '华中区域',
		value: '华中区域'
	},
	{
		label: '西南区域',
		value: '西南区域'
	},
	{
		label: '华东区域',
		value: '华东区域'
	},
	{
		label: '华南区域',
		value: '华南区域'
	},
	{
		label: '西北区域',
		value: '西北区域'
	},
	{
		label: '华北区域',
		value: '华北区域'
	}
]
export const subAreaList2 = [
	{
		label: '中部',
		value: '中部'
	},
	{
		label: '西南',
		value: '西南'
	},
	{
		label: '华东',
		value: '华东'
	},
	{
		label: '华南',
		value: '华南'
	},
	{
		label: '西北',
		value: '西北'
	},
	{
		label: '华北',
		value: '华北'
	}
]
export const subRankList = [
	{ label: 'A', value: 'A' },
	{ label: 'B', value: 'B' },
	{ label: 'C', value: 'C' },
	{ label: 'D', value: 'D' },
	{ label: '-', value: '-' }
]
export const subBranchObj = {
	区域: 'area',
	'分公司名称/经营范围': 'name',
	区域经理: 'areaManager',
	总分: 'totalScore',
	级别: 'level'
}
// 名片印制所属公司
export const cardOptions = [
	{
		value: '湖北建科国际工程有限公司'
	},
	{
		value: '湖北建科数字信息技术有限公司'
	},
	{
		value: '湖北建科工程技术有限公司'
	},
	{
		value: '宜昌建科工程有限公司'
	},
	{
		value: '湖北建科智慧能源科技有限公司'
	},
	{
		value: '湖北建科国际工程有限公司'
	},
	{
		value: '湖北数建工程有限公司'
	}
]

//项目状态
export const projectStatus = [
	{ label: '未开工', value: '未开工' },
	{ label: '进行中', value: '进行中' },
	{ label: '已完工', value: '已完工' },
	{ label: '已结项', value: '已结项' },
	{ label: '已作废', value: '已作废' },
	{ label: '已停工', value: '已停工' }
]
//项目类型
export const myProjectType = [
	{ label: '设计', value: '设计' },
	{ label: '勘察', value: '勘察' },
	{ label: '施工', value: '施工' },
	{ label: '规划', value: '规划' },
	{ label: '咨询', value: '咨询' },
	{ label: '监理', value: '监理' },
	{ label: '全过程咨询', value: '全过程咨询' },
	{ label: 'EPC', value: 'EPC' }
]
export const settlementType = [
	{ label: '预付款结算', value: '预付款结算' },
	{ label: '进度款结算', value: '进度款结算' },
	{ label: '里程碑结算', value: '里程碑结算' },
	{ label: '竣工结算', value: '竣工结算' },
	{ label: '质保金结算', value: '质保金结算' }
]
export const settleStatusType = [
	{ label: '草稿', value: '草稿' },
	{ label: '业主审核中', value: '业主审核中' },
	{ label: '财务复核', value: '财务复核' },
	{ label: '已付款', value: '已付款' }
]
export const subSettleType = [
	{ label: '分包商提交', value: '分包商提交' },
	{ label: '总包审核', value: '总包审核' },
	{ label: '财务支付', value: '财务支付' },
	{ label: '付款完成', value: '付款完成' }
]
export const costType = [
	{ label: '管理人员工资', value: '管理人员工资' },
	{ label: '社保公积金', value: '社保公积金' },
	{ label: '奖金/补贴', value: '奖金/补贴' },
	{ label: '办公用品采购', value: '办公用品采购' },
	{ label: '软件订阅费', value: '软件订阅费' },
	{ label: '通讯费', value: '通讯费' },
	{ label: '租房/场地费', value: '租房/场地费' },
	{ label: '水电物业费', value: '水电物业费' },
	{ label: '差旅报销', value: '差旅报销' },
	{ label: '培训费', value: '培训费' },
	{ label: '招待费', value: '招待费' },
	{ label: '其他杂项', value: '其他杂项' }
]
export const roleNameType = [
	{ label: '项目负责人', value: '项目负责人' },
	{ label: '专业负责人', value: '专业负责人' },
	{ label: '总监', value: '总监' },
	{ label: '专监', value: '专监' },
	{ label: '项目经理', value: '项目经理' },
	{ label: '生产经理', value: '生产经理' },
	{ label: '技术负责人', value: '技术负责人' },
	{ label: '安全经理', value: '安全经理' },
	{ label: '造价经理', value: '造价经理' }
]
export const expenseNatureObj = {
	1: '经营费',
	2: '分包费',
	3: '居间费',
	4: '其他'
}
//项目状态
export const taskStatusType = [
	{ label: '未开始', value: '未开始' },
	{ label: '进行中', value: '进行中' },
	{ label: '已完成', value: '已完成' },
	{ label: '已超时', value: '已超时' }
]
export const projectTypeOption = [
	{ label: '设计', value: '设计' },
	{ label: '勘察', value: '勘察' },
	{ label: '施工', value: '施工' },
	{ label: '规划', value: '规划' },
	{ label: '咨询', value: '咨询' },
	{ label: '监理', value: '监理' },
	{ label: '全过程咨询', value: '全过程咨询' },
	{ label: 'EPC', value: 'EPC' },
	{ label: 'PPP', value: 'PPP' },
	{ label: 'EPC+F', value: 'EPC+F' },
	{ label: '鉴定', value: '鉴定' }
]
export const superviseStatus = [
	{ label: '进行中', value: '进行中' },
	{ label: '待汇报', value: '待汇报' },
	{ label: '已完成', value: '已完成' },
	{ label: '待修改', value: '待修改' },
	{ label: '已超时', value: '已超时' }
]
export const superviseStatusObj = {
	进行中: 'info',
	待汇报: 'waring',
	已完成: 'success',
	待修改: 'primary',
	已超时: 'danger'
}
export const indicatorOption = [
	{ label: '新签合同总额', value: '新签合同总额' },
	{ label: '收入总额', value: '收入总额' },
	{ label: '产值', value: '产值' },
	{ label: '利润总额', value: '利润总额' },
]
export const assTypeOption = [
	{ label: '季度考核', value: '季度考核' },
	{ label: '年度考核', value: '年度考核' },
]
