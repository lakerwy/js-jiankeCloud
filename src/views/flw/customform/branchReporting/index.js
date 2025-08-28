export const indexPersonnelPrint = {
	bigTitle: '分公司人事用印',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '用印单位', prop: 'companyOrDepartment' },
		{ label: '用印事项', prop: 'reason' },
		{ label: '用印日期', prop: 'printDate' },
		{ label: '用印份数', prop: 'printNum' },
		{ label: '印章类别', prop: 'printType' },
		{ label: '印章主体', prop: 'printMain' },
		{ label: '用印要求', prop: 'printAsk' },
		{ label: '具体事项', prop: 'printMemo' },
		{ label: '附件', prop: 'attachments', type: 'upload' },
		{ label: '物流信息', type: 'group' },
		{ label: '代发快递', prop: 'logisticsType' },
		{ label: '收件人地址', prop: 'senderInfo' },
		{ label: '收件人信息', prop: 'recipientInfo' },
		{ label: '结果反馈', type: 'group' },
		{ label: '快递单号', prop: 'trackingNo' },
		{ label: '电子版文件', prop: 'onlineAttachments', type: 'upload' }
	]
}
export const indexPersonnelEntry = {
	bigTitle: '人员入职',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '部门', prop: 'dept' },
		{ label: '姓名', prop: 'name' },
		{ label: '联系电话', prop: 'phone' },
		{ label: '入职日期', prop: 'hireDate' },
		{ label: '职务', prop: 'duty' },
		{ label: '民族', prop: 'nation' },
		{ label: '政治面貌', prop: 'politicsStatus' },
		{ label: '籍贯', prop: 'origo' },
		{ label: '身份证有效期', prop: 'idInvalid' },
		{ label: '婚姻状况', prop: 'maritalStatus' },
		{ label: '生育情况', prop: 'fertilityStatus' },
		{ label: '紧急联系人', prop: 'emergency' },
		{ label: '联系电话', prop: 'contact' },
		{ label: '户籍所在地', prop: 'census' },
		{ label: 'E-Mail', prop: 'email' },
		{ label: '首次合同起止时间', prop: 'firstContractTime' },
		{ label: '性别', prop: 'sex' },
		{ label: '用工性质', prop: 'employNature' },
		{ label: '身份证号', prop: 'idNumber' },
		{ label: '最高学历', prop: 'highestEducation' },
		{ label: '毕业学校', prop: 'graduateSchool' },
		{ label: '专业', prop: 'major' },
		{ label: '社保缴纳时间', prop: 'securityTime' },
		{ label: '社保所在地', prop: 'insUnit' },
		{ label: '职称证书信息', type: 'group' },
		{ label: '职称级别', prop: 'highTitleLever' },
		{ label: '职称专业', prop: 'highTitleProfession' },
		{ label: '执业资格证/注册证', prop: 'highTitleNo' },
		{ label: '备注', prop: 'memo' },
		{ label: '薪酬信息', type: 'group' },
		{ label: '薪酬标准', prop: 'salaryStandards' },
		{ label: '工资发放时间', prop: 'paymentTime' },
		{ label: '工资发放单位', prop: 'paymentUnit' },
		{ label: '附件', prop: 'attachments', type: 'upload' }
	]
}
export const indexPersonnelDimission = {
	bigTitle: '人员离职',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '姓名', prop: 'name' },
		{ label: '部门', prop: 'dept' },
		{ label: '联系电话', prop: 'phone' },
		{ label: '入职日期', prop: 'hireDate' },
		{ label: '职务', prop: 'duty' },
		{ label: '身份证号', prop: 'idNumber' },
		{ label: '最高学历', prop: 'highestEducation' },
		{ label: '毕业学校', prop: 'graduateSchool' },
		{ label: '专业', prop: 'major' },
		{ label: '职称信息', type: 'group' },
		{ label: '职称级别', prop: 'highTitleLever' },
		{ label: '职称专业', prop: 'highTitleProfession' },
		{ label: '执业资格证/注册证', prop: 'highTitleNo' },
		{ label: '离职信息', type: 'group' },
		{ label: '离职时间', prop: 'resignationTime' },
		{ label: '离职原因', prop: 'resignationReason' },
		{ label: '社保停缴', prop: 'socialStopTime' },
		{ label: '公积金停缴', prop: 'fundStopTime' },
		{ label: '工资发放截止日期', prop: 'wagesStopTime' },
		{ label: '离职申请', prop: 'attachments', type: 'upload' }
	]
}
export const indexBonusPayment = {
	bigTitle: '奖金发放',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '部门', prop: 'orgName' },
		{ label: '所属年份', prop: 'yearMonth' },
		{ label: '奖金类型', prop: 'bonusType' },
		{ label: '奖金发放人数', prop: 'receivingNum' },
		{ label: '应发奖金总额', prop: 'payableTotalWages' },
		{ label: '个税总额', prop: 'totalTax' },
		{ label: '实发奖金总额', prop: 'paidTotalWages' },
		{ label: '备注', prop: 'memo' },
		{ label: '奖金明细', prop: 'socialAttachment', type: 'upload' }
	]
}
export const indexPayoffOption = {
	bigTitle: '工资发放',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '部门', prop: 'orgName' },
		{ label: '所属月份', prop: 'yearMonth' },
		{ label: '当月工资发放人数', prop: 'receivingNum' },
		{ label: '应发工资总额', prop: 'payableTotalWages' },
		{ label: '个税总额', prop: 'totalTax' },
		{ label: '实发工资总额', prop: 'paidTotalWages' },
		{ label: '备注', prop: 'memo' },
		{ label: '附件信息', type: 'group' },
		{ label: '当月社保缴费明细', prop: 'socialAttachment', type: 'upload' },
		{ label: '当月工资明细', prop: 'wagesAttachment', type: 'upload' }
	]
}
export const indexSocialOption = {
	bigTitle: '工资及社保流转',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '部门', prop: 'applyUnit' },
		{ label: '操作类型', prop: 'type' },
		{ label: '转入单位', prop: 'transferUnit' },
		{ label: '转入月份', prop: 'transferMonth' },
		{ label: '审批事项', prop: 'auditItems' },
		{ label: '停缴月份', prop: 'stopMonth' },
		{ label: '转出原因', prop: 'transferReason' },
		{ label: '人员基本信息', type: 'group' },
		{ label: '姓名', prop: 'name' },
		{ label: '联系电话', prop: 'phone' },
		{ label: '入职日期', prop: 'hireDate' },
		{ label: '职称专业', prop: 'highTitleProfession' },
		{ label: '身份证号', prop: 'idNumber' },
		{ label: '职位', prop: 'duty' },
		{ label: '职称等级', prop: 'highTitleLever' },
		{ label: '执业资格证', prop: 'highTitleNo' },
		{ label: '代缴明细', type: 'group' },
		{ label: '银行卡号', prop: 'bankNo' },
		{ label: '开户行名称', prop: 'bankName' },
		{ label: '代缴工资', prop: 'behalfPay' },
		{ label: '社保基数', prop: 'behalfInsBase' },
		{ label: '是否代缴公积金', prop: 'isBehalfGjjlue' },
		{ label: '公积金基数', prop: 'behalfGjjBase' },
		{ label: '起止时间', prop: 'behalfStartEnd' },
		{ label: '费用结算周期', prop: 'expenseCycle' },
		{ label: '付款方式', prop: 'payMethod' },
		{ label: '备注', prop: 'memo' },
		{ label: '相关证件', prop: 'attach', type: 'upload' },
		{ label: '承诺书', prop: 'promiseAttach', type: 'upload' },
		{ label: '结果反馈', type: 'group' },
		{ label: '费用所属期', prop: 'payTotal' },
		{ label: '代缴工资合计', prop: 'trackingNo' },
		{ label: '代缴社保公积金合计', prop: 'insGjjTotal' },
		{ label: '残保金合计', prop: 'insuTotal' },
		{ label: '总费用', prop: 'total' },
		{ label: '缴费凭证', prop: 'payAttach', type: 'upload' }
	]
}
export const indexContract = {
	bigTitle: '分公司承包合同用印',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '用印单位', prop: 'companyOrDepartment' },
		{ label: '用印人', prop: 'printPerson' },
		{ label: '用印日期', prop: 'printDate' },
		{ label: '用印份数', prop: 'printNum' },
		{ label: '印章类别', prop: 'printType' },
		{ label: '印章主体', prop: 'printMain' },
		{ label: '所属区域', prop: 'region' },
		{ label: '用印事项', prop: 'printMemo' },
		{ label: '内容摘要', prop: 'contentAbstract' },
		{ label: '用印要求', prop: 'printAsk' },
		{ label: '备注', prop: 'memo' },
		{ label: '附件', prop: 'attachments', type: 'upload' },
		{ label: '物流信息', type: 'group' },
		{ label: '代发快递', prop: 'logisticsType' },
		{ label: '收件人地址', prop: 'senderInfo' },
		{ label: '收件人信息', prop: 'recipientInfo' }
	]
}

export const indexContractcheck = [
	{
		label: '用印单位',
		prop: 'companyOrDepartment'
	},
	{
		label: '用印人',
		prop: 'printPerson'
	},
	{
		label: '用印日期',
		prop: 'printDate'
	},
	{
		label: '用印份数',
		prop: 'printNum'
	},
	{
		label: '印章类别',
		prop: 'printType'
	},
	{
		label: '所属区域',
		prop: 'region'
	},
	{
		label: '用印份数',
		prop: 'printNum'
	},
	{
		label: '用印事项',
		prop: 'printMemo'
	},
	{
		label: '内容摘要',
		prop: 'contentAbstract'
	},
	{
		label: '用印要求',
		prop: 'printAsk'
	}
]
