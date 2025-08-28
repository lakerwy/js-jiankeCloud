import { ElMessageBox } from 'element-plus'
import tool from '@/utils/tool'

export const subsidiaryList = tool.dictList('CORP-CODE').map((item) => {
	return { label: item.label, value: item.label }
})

export const offsetDict = [
	{ label: '借支单', value: '借支单' },
	{ label: '投标费用', value: '投标费用' },
	{ label: '不使用单据冲账', value: '不使用单据冲账' }
]

const dictLabelVerify = {
	借支单: '核定冲借支金额',
	投标费用: '核定冲投标费用金额',
	不使用单据冲账: '核定冲账金额'
}

const dictLabelSn = {
	借支单: '核定借支单编码',
	投标费用: '核定投标费用编码',
	不使用单据冲账: '核定编码'
}

export function errorAlert(msg) {
	ElMessageBox.alert(`${msg}，<br />请确认后再提交`, '无法提交', {
		confirmButtonText: '确定',
		type: 'error',
		dangerouslyUseHTMLString: true,
		customStyle: {
			'--el-messagebox-width': '550px'
		}
	})
}

export const indexDebitOption = {
	bigTitle: '借支单',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '公司', prop: 'company' },
		{ label: '部门', prop: 'orgName' },
		{ label: '借支日期', prop: 'advanceDate' },
		{ label: '流水号', prop: 'sn' },
		{ label: '借支人', prop: 'advanceName' },
		{ label: '职务', prop: 'duty' },
		{ label: '借支类型', prop: 'type' },
		{ label: '归还时限', prop: 'backDateText' },
		{ label: '借支信息', type: 'group' },
		{ label: '借支金额（元）', prop: 'advanceAmount' },
		{ label: '借支事由', prop: 'advanceReason' },
		{ label: '累计未还金额', prop: 'ljWhAmount' },
		{ label: '收款信息', type: 'group' },
		{ label: '收款账户名', prop: 'bankUserName' },
		{ label: '开户行', prop: 'bankName' },
		{ label: '账户号', prop: 'bankNo' },
		{ label: '出纳支付金额', prop: 'cnPayAmount' },
		{ label: '付款方式', prop: 'payType' },
		{ label: '付款日期', prop: 'payDate' }
	]
}

// 报销
export const indexExpenseOption = {
	bigTitle: '费用报销单',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '公司', prop: 'company' },
		{ label: '部门', prop: 'orgName' },
		{ label: '日期', prop: 'expDate' },
		{ label: '流水号', prop: 'sn' },
		{ label: '报销人', prop: 'expName' },
		{ label: '冲账类型', prop: 'offsetType' },
		{ label: '借支单', prop: 'cashSn' },
		{ label: '借支余额', prop: 'cashBalance' },
		{ label: '本次冲借支', prop: 'offsetAmount' },
		{ label: '项目合同编号', prop: 'contractNo' },
		{ label: '研发编号', prop: 'devNo' },
		{
			label: '报销信息',
			prop: 'itemList',
			type: 'table',
			columns: [
				{ label: '费用报销科目', prop: 'expItemText' },
				{ label: '摘要', prop: 'descMemo' },
				{ label: '申请金额', prop: 'applyAmount' },
				{ label: '财务核定金额', prop: 'verifyAmount' },
				{ label: '附件', prop: 'attach', type: 'upload' }
			]
		},
		{ label: '申请金额合计', prop: 'applyAmountTotal' },
		{ label: '财务核定金额合计', prop: 'verifyAmountTotal' },
		{ label: '核定金额', type: 'group' },
		{ label: '核定冲账金额', prop: 'verifyOffsetAmount' },
		{ label: '核定编码', prop: 'verifyCashSn' },
		{ label: '核定付款金额', prop: 'verifyPayAmount' },
		{ label: '出纳支付金额', prop: 'cnPayAmount' },
		{
			label: '成本一览表',
			prop: 'costList',
			type: 'table',
			columns: [
				{ label: '合同名称', prop: 'htName' },
				{ label: '项目合同编号', prop: 'htSn' },
				{ label: '费用类型', prop: 'expItemText' },
				{ label: '摘要', prop: 'descMemo' },
				{ label: '申请金额', prop: 'applyAmount' },
				{ label: '财务核定金额', prop: 'verifyAmount' },
				{ label: '进项税', prop: 'taxAmount' },
				{ label: '费用承担部门', prop: 'deptName' }
			]
		},
		{ label: '附件', prop: 'attach', type: 'upload' },
		{ label: '申请金额合计', prop: 'costApplyAmountTotal' },
		{ label: '进项税合计', prop: 'costTaxAmountTotal' },
		{ label: '财务核定金额合计', prop: 'costVerifyAmountTotal' }
	]
}

// 报销 - 不要成本一览表
export const indexExpenseNewOption = {
	bigTitle: '费用报销单',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '公司', prop: 'company' },
		{ label: '部门', prop: 'orgName' },
		{ label: '日期', prop: 'expDate' },
		{ label: '流水号', prop: 'sn' },
		{ label: '报销人', prop: 'expName' },
		{ label: '冲账类型', prop: 'offsetType' },
		{ label: '借支单', prop: 'cashSn' },
		{ label: '借支余额', prop: 'cashBalance' },
		{ label: '本次冲借支', prop: 'offsetAmount' },
		{ label: '项目合同编号', prop: 'contractNo' },
		{ label: '研发编号', prop: 'devNo' },
		{
			label: '报销信息',
			prop: 'itemList',
			type: 'table',
			columns: [
				{ label: '合同名称', prop: 'htName' },
				{ label: '项目合同编号', prop: 'htSn' },
				{ label: '费用报销科目', prop: 'expItemText' },
				{ label: '摘要', prop: 'descMemo' },
				{ label: '申请金额', prop: 'applyAmount' },
				{ label: '财务核定金额', prop: 'verifyAmount' },
				{ label: '进项税', prop: 'taxAmount' },
				{ label: '费用承担部门', prop: 'deptName' },
				{ label: '附件', prop: 'attach', type: 'upload' }
			]
		},
		{ label: '申请金额合计', prop: 'applyAmountTotal' },
		{ label: '财务核定金额合计', prop: 'verifyAmountTotal' },
		{ label: '进项税合计', prop: 'costTaxAmountTotal' },
		{ label: '核定金额', type: 'group' },
		{ label: '核定冲账金额', prop: 'verifyOffsetAmount' },
		{ label: '核定编码', prop: 'verifyCashSn' },
		{ label: '核定付款金额', prop: 'verifyPayAmount' },
		{ label: '出纳支付金额', prop: 'cnPayAmount' }
	]
}
// 差旅
export const indexTravelOption = {
	bigTitle: '差旅费用报销单',
	formJson: [
		{ label: '基本信息', type: 'group' },
		{ label: '公司', prop: 'company' },
		{ label: '部门', prop: 'orgName' },
		{ label: '日期', prop: 'expDate' },
		{ label: '流水号', prop: 'sn' },
		{ label: '报销人', prop: 'expName' },
		{ label: '冲账类型', prop: 'offsetType' },
		{ label: '借支单', prop: 'cashSn' },
		{ label: '借支余额', prop: 'cashBalance' },
		{ label: '本次冲借支', prop: 'offsetAmount' },
		{ label: '项目合同编号', prop: 'contractNo' },
		{ label: '研发编号', prop: 'devNo' },
		{
			label: '差旅报销信息',
			prop: 'itemList',
			type: 'table',
			columns: [
				{ label: '日期', prop: 'optDate' },
				{ label: '起点', prop: 'pointFrom' },
				{ label: '终点', prop: 'pointTo' },
				{ label: '交通工具', prop: 'goType' },
				{ label: '交通费', prop: 'jtAmount' },
				{ label: '住宿费', prop: 'zsAmount' },
				{ label: '差旅补贴', prop: 'clbtAmount' },
				{ label: '其他', prop: 'otherAmount' },
				{ label: '附件', prop: 'attach', type: 'upload' }
			]
		},
		{ label: '交通费合计', prop: 'jtAmountTotal' },
		{ label: '住宿费合计', prop: 'zsAmountTotal' },
		{ label: '差旅补贴合计', prop: 'clbtAmountTotal' },
		{ label: '其他合计', prop: 'otherAmountTotal' },
		{ label: '申请报销金额合计', prop: 'applyAmountTotal' },
		{ label: '核定金额', type: 'group' },
		{ label: '核定总额', prop: 'verifyAmountTotal' },
		{ label: '核定冲账金额', prop: 'verifyOffsetAmount' },
		{ label: '核定编码', prop: 'verifyCashSn' },
		{ label: '核定拨付金额', prop: 'verifyPayAmount' },
		{ label: '出纳支付金额', prop: 'cnPayAmount' },
		{
			label: '成本一览表',
			prop: 'costList',
			type: 'table',
			columns: [
				{ label: '合同名称', prop: 'htName' },
				{ label: '项目合同编号', prop: 'htSn' },
				{ label: '费用类型', prop: 'expItemText' },
				{ label: '摘要', prop: 'descMemo' },
				{ label: '申请金额', prop: 'applyAmount' },
				{ label: '财务核定金额', prop: 'verifyAmount' },
				{ label: '进项税', prop: 'taxAmount' },
				{ label: '费用承担部门', prop: 'deptName' }
			]
		},
		{ label: '附件', prop: 'attach', type: 'upload' },
		{ label: '申请金额合计', prop: 'costApplyAmountTotal' },
		{ label: '进项税合计', prop: 'costTaxAmountTotal' },
		{ label: '财务核定金额合计', prop: 'costVerifyAmountTotal' }
	]
}
