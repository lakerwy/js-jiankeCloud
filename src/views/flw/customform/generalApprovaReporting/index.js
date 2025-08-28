export const indexRequirementInitiation = {
	bigTitle: '建科云资源变更',
	formJson: [
		{ label: '申请人', prop: 'name' },
		{ label: '申请部门', prop: 'dept' },
		{
			label: '资源详情 Resource Details',
			prop: 'resourceList',
			type: 'table',
			columns: [
				{ label: '资源/流程名称', prop: 'name' },
				{ label: '变更说明', prop: 'usage' },
				{ label: '备注', prop: 'memo' }
			]
		}
	]
}

export const indexDetailOption = {
	bigTitle: '档案原件借阅',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '借用人', prop: 'borrower' },
		{ label: '借用部门', prop: 'dept' },
		{ label: '区域经理', prop: 'areaManager' },
		{ label: '借阅资料类型', prop: 'type' },
		{ label: '借阅形式', prop: 'shape' },
		{ label: '用途证明材料', prop: 'attach', type: 'upload' },
		{ label: '备注', prop: 'memo' },
		{
			label: '资料详情',
			prop: 'detail',
			type: 'table',
			columns: [
				{ label: '借阅资料名称', prop: 'name' },
				{ label: '借阅用途', prop: 'purpose' },
				{ label: '计划借阅时间', prop: 'planTime' },
				{ label: '预计归还时间', prop: 'predictTime' }
			]
		}
	]
}
export const indexDetailOption2 = {
	bigTitle: '档案原件借阅',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '借用人', prop: 'borrower' },
		{ label: '借用部门', prop: 'dept' },
		{ label: '区域经理', prop: 'areaManager' },
		{ label: '借阅资料类型', prop: 'type' },
		{ label: '借阅形式', prop: 'shape' },
		{ label: '用途证明材料', prop: 'attach', type: 'upload' },
		{ label: '备注', prop: 'memo' },
		{
			label: '资料详情',
			prop: 'detail',
			type: 'table',
			columns: [
				{ label: '印章类别', prop: 'name' },
				{ label: '印章主体', prop: 'subject' },
				{ label: '借阅用途', prop: 'purpose' },
				{ label: '计划借阅时间', prop: 'planTime' },
				{ label: '预计归还时间', prop: 'predictTime' }
			]
		}
	]
}

export const cardDetailOption = {
	bigTitle: '名片印制申请',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '申请人', prop: 'apply' },
		{ label: '名片类型', prop: 'cardType' },
		{ label: '所属公司', prop: 'company' },
		{ label: '所属院/部门', prop: 'dept' },
		{ label: '申请时间', prop: 'applayTime' },
		{ label: '入职时间', prop: 'entryDate' },
		{ label: '备注', prop: 'memo' },
		{ label: '名片申请信息', type: 'group' },
		{ label: '职位名称', prop: 'cateName' },
		{ label: '手机号码', prop: 'phone' },
		{ label: '电子邮箱', prop: 'email' },
		{ label: '荣誉职称', prop: 'honor' },
		{ label: '个人微信二维码', prop: 'qrCode', type: 'upload' },
		{ label: '公司地址', prop: 'address' },
		{ label: '申请理由', prop: 'reason' },
		{ label: '是否需要电子名片', prop: 'isNeedCard' },
		{ label: '结果反馈', type: 'group' },
		{ label: '名片附件', prop: 'attach', type: 'upload' }
	]
}
export const cardDetailOption2 = {
	bigTitle: '名片印制申请',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '申请人', prop: 'apply' },
		{ label: '名片类型', prop: 'cardType' },
		{ label: '所属公司', prop: 'company' },
		{ label: '备注', prop: 'memo' },
		{ label: '名片申请信息', type: 'group' },
		{ label: '职位名称', prop: 'cateName' },
		{ label: '手机号码', prop: 'phone' },
		{ label: '电子邮箱', prop: 'email' },
		{ label: '荣誉职称', prop: 'honor' },
		{ label: '个人微信二维码', prop: 'qrCode', type: 'upload' },
		{ label: '公司地址', prop: 'address' },
		{ label: '申请理由', prop: 'reason' },
		{ label: '是否需要电子名片', prop: 'isNeedCard' },
		{ label: '结果反馈', type: 'group' },
		{ label: '名片附件', prop: 'attach', type: 'upload' }
	]
}

// 印章外接申请
export const indexTakeaway = {
	bigTitle: '印章外借申请',
	formJson: [
		{ label: '本次申请类型', type: 'group' },
		{ label: '申请人单位', prop: 'applyUnit' },
		{ label: '申请人部门', prop: 'dept' },
		{ label: '申请人', prop: 'applyUser' },
		{ label: '印章名称', prop: 'sealName' },
		{ label: '基本信息', type: 'group' },
		{ label: '公司全称', prop: 'companyName' },
		{ label: '跟章人', prop: 'followerName' },
		{ label: '借用时间', prop: 'borrowTime' },
		{ label: '归还时间', prop: 'returnTime' },
		{ label: '申请事由', prop: 'reason' },
		{ label: '用印文件', prop: 'attach', type: 'upload' },
		{ label: '已盖章文件资料', prop: 'attachSealed', type: 'upload' }
	]
}

// 工商信息新增
export const indexCompanyChange = {
	bigTitle: '工商信息新增/变更/注销',
	formJson: [
		{ label: '本次申请类型', type: 'group' },
		{ label: '事项类别', prop: 'applyType' },
		{ label: '公司类别', prop: 'companyType' },
		{ label: '经办部门', prop: 'applyDeptName' },
		{ label: '经办人', prop: 'applyName' },
		{ label: '基本信息', type: 'group' },
		{ label: '公司名称', prop: 'companyName' },
		{ label: '统一社会信用代码', prop: 'corpCode' },
		{ label: '类别', prop: 'type' },
		{ label: '注册资本（万元）', prop: 'registeredCapital' },
		{ label: '实缴资本（万元）', prop: 'paidinCapital' },
		{ label: '法定代表人', prop: 'legalRepresentative' },
		{ label: '法人身份信息', prop: 'legalRepresentativeId' },
		{ label: '成立日期', prop: 'establishTime' },
		{ label: '经营期限类型', prop: 'businessTermType' },
		{ label: '经营期限开始日期', prop: 'businessTermStart' },
		{ label: '经营期限结束日期', prop: 'businessTermEnd' },
		{ label: '住所', prop: 'address' },
		{ label: '经营范围', prop: 'businessScope' },
		{ label: '备注', prop: 'memo' },
		{
			label: '股东信息',
			prop: 'shareholderInfoJson',
			type: 'table',
			columns: [
				{ label: '股东名称', prop: 'name' },
				{ label: '统一社会信用代码', prop: 'corpCode' },
				{ label: '持股比例(%)', prop: 'percent' },
				{ label: '认缴出资额(万元)', prop: 'subMoney' },
				{ label: '认缴出资日期', prop: 'subDate' },
				{ label: '实缴出资额(万元)', prop: 'paidMoney' },
				{ label: '实缴出资日期', prop: 'paidDate' }
			]
		},
		{
			label: '主要人员',
			prop: 'mainPersonnelJson',
			type: 'table',
			columns: [
				{ label: '姓名', prop: 'name' },
				{ label: '职务', prop: 'position' },
				{ label: '备注', prop: 'memo' }
			]
		}
	]
}
// 工商信息变更
export const indexCompanyChange2 = {
	bigTitle: '工商信息新增/变更/注销',
	formJson: [
		{ label: '本次申请类型', type: 'group' },
		{ label: '事项类别', prop: 'applyType' },
		{ label: '公司类别', prop: 'companyType' },
		{ label: '经办部门', prop: 'applyDeptName' },
		{ label: '经办人', prop: 'applyName' },
		{ label: '变更的公司', prop: 'icManageCompanyName' },
		{ label: '基本信息', type: 'group' },
		{ label: '公司名称', prop: 'companyName' },
		{ label: '统一社会信用代码', prop: 'corpCode' },
		{ label: '类别', prop: 'type' },
		{ label: '注册资本（万元）', prop: 'registeredCapital' },
		{ label: '实缴资本（万元）', prop: 'paidinCapital' },
		{ label: '法定代表人', prop: 'legalRepresentative' },
		{ label: '法人身份信息', prop: 'legalRepresentativeId' },
		{ label: '成立日期', prop: 'establishTime' },
		{ label: '经营期限类型', prop: 'businessTermType' },
		{ label: '经营期限开始日期', prop: 'businessTermStart' },
		{ label: '经营期限结束日期', prop: 'businessTermEnd' },
		{ label: '住所', prop: 'address' },
		{ label: '经营范围', prop: 'businessScope' },
		{ label: '备注', prop: 'memo' },
		{
			label: '股东信息',
			prop: 'shareholderInfoJson',
			type: 'table',
			columns: [
				{ label: '股东名称', prop: 'name' },
				{ label: '统一社会信用代码', prop: 'corpCode' },
				{ label: '持股比例(%)', prop: 'percent' },
				{ label: '认缴出资额(万元)', prop: 'subMoney' },
				{ label: '认缴出资日期', prop: 'subDate' },
				{ label: '实缴出资额(万元)', prop: 'paidMoney' },
				{ label: '实缴出资日期', prop: 'paidDate' }
			]
		},
		{
			label: '主要人员',
			prop: 'mainPersonnelJson',
			type: 'table',
			columns: [
				{ label: '姓名', prop: 'name' },
				{ label: '职务', prop: 'position' },
				{ label: '备注', prop: 'memo' }
			]
		},
		{ label: '附件与备注', type: 'group' },
		{ label: '附件上传', prop: 'applyAttach', type: 'upload' },
		{ label: '备注', prop: 'applyMemo' }
	]
}

// 工商信息注销
export const indexCompanyChange3 = {
	bigTitle: '工商信息新增/变更/注销',
	formJson: [
		{ label: '本次申请类型', type: 'group' },
		{ label: '事项类别', prop: 'applyType' },
		{ label: '公司类别', prop: 'companyType' },
		{ label: '经办部门', prop: 'applyDeptName' },
		{ label: '经办人', prop: 'applyName' },
		{ label: '注销的公司', prop: 'icManageCompanyName' },
		{ label: '注销说明', type: 'group' },
		{ label: '注销时间', prop: 'applyDate' },
		{ label: '注销说明', prop: 'applyMemo' },
		{ label: '附件上传', prop: 'applyAttach', type: 'upload' }
	]
}
