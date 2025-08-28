/**
 * 账户管理
 */
export const accountDict = {
	accounting: [
		{ label: '可经办业务模式', funcode: 'DCLISMOD', body: { buscod: 'N02030' } },
		{
			label: '可经办账户列表',
			funcode: 'DCLISACC',
			body: {
				buscod: 'N02030',
				busmod: 'S2019'
			}
		},
		{
			label: '账户详细信息',
			funcode: 'NTQACINF',
			body: {
				ntqacinfx: [
					{
						bbknbr: '75',
						accnbr: '6214837811201866',
						ccynbr: '10'
					}
				]
			}
		},
		{
			label: '账户历史余额',
			funcode: 'NTQABINF',
			body: {
				ntqabinfy: [
					{
						bbknbr: '75',
						accnbr: '128964302810014',
						bgndat: '20170101',
						enddat: '20170111',
						ccynbr: '10'
					}
				]
			}
		},
		{
			label: '分行号信息',
			funcode: 'NTACCBBK',
			body: {
				fctval: ''
			}
		},
		{
			label: '批量查询余额',
			funcode: 'NTQADINF',
			body: {
				ntqadinfx: [
					{
						bbknbr: '75',
						accnbr: '128964302810014',
						ccynbr: '',
						rsv30z: ''
					}
				]
			}
		},
		{
			label: '账户交易信息查询',
			funcode: 'trsQryByBreakPoint',
			body: {
				TRANSQUERYBYBREAKPOINT_X1: [
					{
						cardNbr: '755947919810515',
						beginDate: '20230401',
						endDate: '20230502',
						transactionSequence: '1',
						currencyCode: '',
						queryAcctNbr: '',
						reserve: '',
						loanCode: ''
					}
				],
				TRANSQUERYBYBREAKPOINT_Y1: [
					{
						acctNbr: '755947919880003',
						transDate: '20230401',
						expectNextSequence: '1'
					}
				]
			}
		},

		{
			label: 'PDF文件对账单获取',
			funcode: 'DCTRSPDF',
			body: {
				sdktsinfx: [
					{
						accnbr: '755930515910501',
						amtcdr: '',
						bbknbr: '75',
						bgndat: '20220602',
						enddat: '20220630',
						hghamt: '',
						lowamt: ''
					}
				]
			}
		},
		{
			label: 'OFD文件对账单获取',
			funcode: 'issueBillOfd',
			body: {
				CprDirectIssueBillOfdX1: [
					{
						accnbr: '755996273210000',
						ccynbr: '10',
						billYear: '2023',
						billMonth: '05'
					}
				]
			}
		},
		{
			label: 'OFD文件对账单获取结果查询',
			funcode: 'queryBillOfd',
			body: {
				CprDirectQueryBillOfdX1: [
					{
						issueKey: '0220230626104800Hf1d00xl20230531755996273280001'
					}
				]
			}
		},
		{
			label: '单笔回单查询',
			funcode: 'DCSIGREC',
			body: { eacnbr: '769900135910504', quedat: '2018-01-02', trsseq: 'K2965450000385C' }
		},
		{
			label: '电子回单异步查询',
			funcode: 'ASYCALHD',
			body: {
				eacnbr: '755916095410104',
				begdat: '2021-06-01',
				enddat: '2021-06-15',
				rrcflg: '1',
				begamt: '',
				endamt: '',
				rrccod: '',
				primod: 'PDF'
			}
		},
		{
			label: '异步打印结果查询',
			funcode: 'DCTASKID',
			body: { taskid: 'kDzs243en+Z8wW9NBp+d8OvycRoCsY2CM02bjm0WxaY=' }
		},
		{
			label: '非结算账户查询',
			funcode: 'QryNonSettleAccounts',
			body: {}
		}
	],
	reconciliation: [
		{
			label: '待经办数据',

			funcode: 'NTNSTQRY1',
			body: {
				ntnstqryx: [
					{
						yermth: '202001',
						endmth: '202001'
					}
				]
			}
		},
		{
			label: '网银电子对账经办',
			funcode: 'NTNSTOPR',
			body: {
				ntnstoprx: [
					{
						sqrnbr: '1',
						bchnbr: '0001930',
						barcod: '00019300000082',
						barseq: '05',
						eacnbr: '75591816978005604',
						actseq: '60565',
						accnbr: '755918169710701',
						yermth: '202001',
						balflg: 'Y',
						yurref: '20201223104227045',
						adjcas: '00000',
						logtxt: '',
						telnbr: ''
					}
				],
				ntoprmodx: [
					{
						busmod: '00001'
					}
				]
			}
		},
		{
			label: '网银电子对帐业务查询',
			funcode: 'NTNSTLST',
			body: {
				ntnstwacy: [
					{
						bgndat: '20200326',
						enddat: '20200326'
					}
				]
			}
		},
		{
			label: '网银对账明细数据查询',
			funcode: 'NTNSTQRY2',
			body: {
				ntnstqryx: [
					{
						reqnbr: '0041353827',
						eacnbr: '75591816978001317',
						yermth: '202001',
						endmth: '202001'
					}
				]
			}
		}
	],
	third: [
		{
			label: '第三方账户余额查询',
			funcode: 'thirdAccBalanceQry',
			body: {
				ThirdAccountBalanceQueryDirectReq: [
					{
						channelCode: 'ZFB',
						accountID: '2021004143672815'
					}
				]
			}
		},
		{
			label: '微信资金账单查询',
			funcode: 'wechatFoundBillQry',
			body: {
				ThirdPartBillListQueryDirectReq: [
					{
						beginDate: '20240607',
						endDate: '20240712',
						accountID: '1677430235'
					}
				]
			}
		},
		{
			label: '微信交易账单查询',
			funcode: 'wechatTradeBillQry',
			body: {
				ThirdPartBillListQueryDirectReq: [
					{
						beginDate: '20240607',
						endDate: '20240712',
						accountID: '1677430235'
					}
				]
			}
		},
		{
			label: '支付宝账单查询',

			funcode: 'alipayTradeBillQry',
			body: {
				ThirdPartBillListQueryDirectReq: [
					{
						beginDate: '20240907',
						endDate: '20241101',
						accountID: '2021004143672815'
					}
				]
			}
		}
	]
}

/**
 * 支付结算
 */
export const settlementDict = {
	transfer: [
		{
			label: '企银支付单笔经办',
			funcode: 'BB1PAYOP',
			body: {
				bb1paybmx1: [
					{
						busCod: 'N02030',
						busMod: '00034'
					}
				],
				bb1payopx1: [
					{
						ccyNbr: '10',
						crtAcc: '755903332110404',
						crtNam: '欧弟专属测试户05',
						dbtAcc: '769900135910504',
						nusAge: '用途',
						bnkFlg: 'Y',
						trsAmt: '1.05',
						yurRef: '202008260078000033'
					}
				]
			}
		},
		{
			label: '企银支付业务查询',
			funcode: 'BB1PAYQR',
			body: {
				bb1payqrx1: [
					{
						busCod: 'N02030',
						yurRef: '20200826007800003'
					}
				]
			}
		},
		{
			label: '企银支付批量经办',
			funcode: 'BB1PAYBH',
			body: {
				bb1bmdbhx1: [
					{
						busCod: 'N02030',
						busMod: '00002',
						bthNbr: 'N00001',
						dtlNbr: '2',
						ctnFlg: 'N'
					}
				],
				bb1paybhx1: [
					{
						ccyNbr: '10',
						crtAcc: '755936043510703',
						crtNam: '银企直连专用测试企业251',
						dbtAcc: '755936048510901',
						nusAge: '批量支付经办测试1',
						bnkFlg: 'Y',
						trsAmt: '3.00',
						yurRef: '202203311036000037'
					},
					{
						ccyNbr: '10',
						crtAcc: '755936043510703',
						crtNam: '银企直连专用测试企业251',
						dbtAcc: '755936048510901',
						nusAge: '批量支付经办测试2',
						bnkFlg: 'Y',
						trsAmt: '5.00',
						yurRef: '202203311036000038'
					}
				]
			}
		},
		{
			label: '企银批量支付批次查询',
			funcode: 'BB1QRYBT',
			body: {
				bb1qrybtx1: [
					{
						begDat: '20210123',
						endDat: '20210623'
					}
				]
			}
		},
		{
			label: '企银批量支付明细查询',
			funcode: 'BB1QRYBD',
			body: {
				bb1qrybdy1: [
					{
						bthNbr: '1'
					}
				]
			}
		},
		{
			label: '支付退票明细查询',
			funcode: 'BB1PAYQB',
			body: {
				bb1payqby1: [
					{
						bbkNbr: '',
						accNbr: '769900038110701',
						bgnDat: '20210202',
						endDat: '20210421',
						reqNbr: '',
						ctnKey: '',
						rsv50z: ''
					}
				]
			}
		},
		{
			label: '根据退票日期查询退票记录',
			funcode: 'BB1QRYOB',
			body: {
				BB1QRYOBY1: [
					{
						startDate: '20231112',
						endDate: '20231115',
						continueKey: ''
					}
				]
			}
		},
		{
			label: '收方白名单管理-经办',
			funcode: 'BAKOPRRVL',
			body: {
				BAKOPRRVLX1: [
					{
						crtSqn: '',
						crtAcc: '755936495310050',
						crtNam: '测试公司',
						crtBnk: '中国工商银行',
						crtPvc: '广东省',
						crtCty: '深圳市',
						ntfCh1: '77441100@163.com',
						ntfCh2: '18777441100',
						oprTyp: 'A',
						rsv30z: ''
					}
				]
			}
		},
		{
			label: '查询已生效的收方列表',
			funcode: 'BAKQRYRVL',
			body: {
				BAKQRYRVLY: [{}],
				BAKRVLIN2Y: [
					{
						yCrtAcc: '11223344                          ',
						yCrtBbk: ' ',
						yCrtBnk: '中国工商银行',
						yCrtCty: '北京市',
						yCrtNam: 'sasa',
						yCrtPvc: '北京市',
						yCrtSqn: 'CMB000002222',
						yNtfCh1: ' ',
						yNtfCh2: ' '
					},
					{
						yCrtAcc: 'TT2024120301                      ',
						yCrtBbk: '11',
						yCrtBnk: '测试银行',
						yCrtCty: '克孜勒苏柯族自治州',
						yCrtNam: '小明',
						yCrtPvc: '新疆维吾尔自治区',
						yCrtSqn: 'DRT10000CS',
						yNtfCh1: '77441100@163.com',
						yNtfCh2: '18777441100'
					}
				]
			}
		}
	],
	payroll: [
		{
			label: '卡BIN匹配识别标准银联卡',
			funcode: 'CdcMatchCardBin',
			body: {
				CdcMatchCardBinX1: [
					{
						accNbr: '6212263301024118747'
					},
					{
						accNbr: 'ab95598123456789'
					},
					{
						accNbr: '95598123456789'
					}
				]
			}
		},
		{
			label: '代发经办',
			funcode: 'BB6BTHHL',
			body: {
				bb6cdcdlx1: [
					{
						trxseq: '00000001',
						accnbr: '6226095510042141',
						accnam: '苏嘉莉',
						trsamt: '2',
						eacbnk: '755',
						eaccty: 'CHN'
					}
				],
				bb6cdcbhx1: [
					{
						begtag: 'Y',
						endtag: 'Y',
						accnam: '苏嘉莉',
						accnbr: '755916369410302',
						ttlamt: '2',
						ttlcnt: '1',
						ttlnum: '1',
						curamt: '2',
						curcnt: '1',
						ccynbr: '10',
						ntfinf: 'SMS test',
						trstyp: 'BYSA',
						nusage: '新云直联',
						eptdat: '20210831',
						epttim: '120001',
						yurref: '20210831000001',
						chlflg: 'Y'
					}
				],
				bb6busmod: [
					{
						buscod: 'N03010',
						busmod: '00001'
					}
				]
			}
		},
		{
			label: '批次与明细查询',
			funcode: 'BB6BPDQY',
			body: {
				bb6bpdqyy1: [
					{
						buscod: 'N03010',
						yurref: '20211116193606'
					}
				]
			}
		},
		{
			label: '代发代扣综合查询',
			funcode: 'BB6INTQY',
			body: {
				bb6intqyy1: [
					{
						bgndat: '20210801',
						oprlgn: '',
						dattyp: 'A',
						enddat: '20210831',
						buscod: '******'
					}
				]
			}
		},
		{
			label: '代发批次查询',
			funcode: 'BB6BTHQY',
			body: {
				bb6bthqyy1: [
					{
						buscod: 'N03010',
						bgndat: '20210801',
						enddat: '20210831'
					}
				]
			}
		},
		{
			label: '代发明细查询',
			funcode: 'BB6DTLQY',
			body: {
				bb6dtlqyy1: [
					{
						bthnbr: 'L000047719',
						reqnbr: '4800000920',
						trxseq: '00001001'
					}
				],
				bb6dtlqyz1: [
					{
						accnam: '苏嘉莉',
						accnbr: '6226095510042141',
						bthnbr: 'L000047719',
						stscod: 'A',
						trsamt: '1.00',
						trsdat: '00000000',
						trsdsp: ' 网上代发代扣',
						trxseq: '00000001'
					},
					{
						accnam: '苏嘉莉',
						accnbr: '6226095510042141',
						bthnbr: 'L000047719',
						stscod: 'A',
						trsamt: '1.00',
						trsdat: '00000000',
						trsdsp: ' 网上代发代扣',
						trxseq: '00000218'
					},
					{
						accnam: '苏嘉莉',
						accnbr: '6226095510042141',
						bthnbr: 'L000047719',
						stscod: 'A',
						trsamt: '1.00',
						trsdat: '00000000',
						trsdsp: ' 网上代发代扣',
						trxseq: '00001000'
					}
				]
			}
		},
		{
			label: '代发退票查询',
			funcode: 'BB6RFDQY',
			body: {
				bb6rfdqyy1: [
					{
						accnbr: '755916369410302',
						trstyp: 'BYSA',
						bgndat: '20200801',
						enddat: '20200901',
						reqnbr: '4580000013'
					}
				]
			}
		},
		{
			label: '代发类型查询',
			funcode: 'BB6AGTQY',
			body: {
				bb6typqyx1: [
					{
						buscod: 'N03010',
						accnbr: '755916369410302',
						ccynbr: '10',
						stscod: 'A'
					}
				]
			}
		},
		{
			label: '代扣经办',
			funcode: 'BB6ACLAK',
			body: {
				bb6aclaky1: [
					{
						trxseq: '00000001',
						accnbr: '6226095510042141',
						accnam: '苏嘉莉',
						trsamt: '0.10',
						trsdsp: '新云直联代扣测试',
						bnkflg: 'Y'
					}
				],
				bb6aclakx1: [
					{
						begtag: 'Y',
						endtag: 'Y',
						ttlamt: '0.10',
						ttlcnt: '1',
						ttlnum: '1',
						curamt: '0.10',
						curcnt: '1',
						ccynbr: '10',
						accnbr: '755916369410822',
						trstyp: 'AYFS',
						nusage: '新云直联代扣测试',
						yurref: '2021082516029991',
						eptdat: '20210925',
						epttim: '080000'
					}
				],
				bb6busmod: [
					{
						buscod: 'N03030',
						busmod: '00001'
					}
				]
			}
		},
		{
			label: '代扣批次查询',
			funcode: 'BB6CDCQY',
			body: {
				bb6cdcqyx1: [
					{
						yurref: '',
						buscod: 'N03030',
						bgndat: '20210830',
						enddat: '20210902'
					}
				]
			}
		},
		{
			label: '代扣明细查询',
			funcode: 'BB6ACLIF',
			body: {
				bb6aclify1: [
					{
						reqnbr: '4925000001'
					}
				]
			}
		},
		{
			label: '代扣类型查询',
			funcode: 'BB6TRSQY',
			body: {
				bb6trsqyx1: [
					{
						buscod: 'N03030',
						accnbr: '755916369410515',
						ccynbr: '',
						stscod: 'A'
					}
				]
			}
		},
		{
			label: '代发明细对账单查询请求',
			funcode: 'DCAGPPDF',
			body: {
				payeac: '571905425810601',
				begdat: '2018-01-01',
				enddat: '2018-12-01',
				buscod: ' N03020',
				busmod: '00001',
				prtmod: 'M',
				eacnam: '张三',
				begidx: '0'
			}
		},
		{
			label: '代发明细对账单处理结果查询请求',

			funcode: 'DCTASKID ',
			body: { taskid: 'kDzs243en+Z8wW9NBp+d8OvycRoCsY2CM02bjm0WxaY=' }
		}
	]
}

/**
 * 现金管理
 */
export const cashDict = {
	transaction: [
		{
			label: '新增记账子单元',

			funcode: 'NTDMAADD',
			body: {
				ntbusmody: [
					{
						busmod: 'S4005'
					}
				],
				ntdmaaddx: [
					{
						accnbr: '755945410210028',
						dmanbr: '',
						dmanam: '测试嘿嘿',
						yurref: '20201108cdasd1cvds4530049',
						BALLMT: '5345',
						LMTFLG: 'Y'
					}
				]
			}
		},
		{
			label: '关闭记账子单元',
			funcode: 'NTDMADLT',
			body: {
				ntbusmody: [
					{
						busmod: 'S4005'
					}
				],
				ntdmadltx1: [
					{
						accnbr: '755945410210028',
						yurref: '20201108cdasd1cvd530050'
					}
				],
				ntdmadltx2: [
					{
						dmanbr: '00029'
					}
				]
			}
		},
		{
			label: '修改记账子单元',
			funcode: 'NTDMAMNT',
			body: {
				ntbusmody: [
					{
						busmod: 'S4005'
					}
				],
				ntdmamntx1: [
					{
						bbknbr: '75',
						accnbr: '755945410210128',
						dmanbr: '0000000001',
						dmanam: '云直连修改',
						ovrctl: 'N',
						clstyp: 'N',
						yurref: '20201108cdasd1cvds4530321',
						BALLMT: '43224',
						LMTFLG: 'Y'
					}
				]
			}
		},
		{
			label: '查询记账子单元信息',
			funcode: 'NTDMALST',
			body: {
				ntdmalstx: [
					{
						accnbr: '755945410210128',
						dmanbr: '0000000001'
					}
				]
			}
		},
		{
			label: '记账子单元原路退回',
			funcode: 'NTOPRDMR',
			body: {
				ntbusmody: [
					{
						busmod: '00001'
					}
				],
				ntoprdmrx1: [
					{
						setnbr: 'G41034S102AAAEJ',
						trxnbr: 'G4103400000009C',
						trsamt: '18',
						accnbr: '769900019310307',
						dumnbr: '00000',
						eptdat: '20201104',
						rpyacc: '769900002110408',
						rpynam: 'CC',
						intflg: 'N',
						intamt: '0',
						yurref: '1021000999960612143711187334',
						apdflg: 'N'
					}
				],
				ntoprdmrx2: [
					{
						rpyadr: '招商银行东莞分行'
					}
				]
			}
		},
		{
			label: '记账子单元内部调配',
			funcode: 'NTDMATRX',
			body: {
				ntbusmody: [
					{
						buscod: 'N36090',
						busmod: 'S2009'
					}
				],
				ntdmatrxx1: [
					{
						accnbr: '755944357110041',
						dmadbt: '00000',
						dmacrt: '00001',
						trxamt: '1.30',
						trxtxt: '',
						apvflg: 'N',
						yurref: '20240515163401'
					}
				]
			}
		},
		{
			label: '手工记账',
			funcode: 'NTHKPACT',
			body: {
				ntbusmody: [
					{
						busmod: 'S2010'
					}
				],
				nthkpactx1: [
					{
						accnbr: '755939790510431',
						dmanbr: '00004',
						yurref: 'dpp202302090000'
					}
				],
				nthkpactx2: [
					{
						trxdat: '20220326',
						trxnbr: 'C01469K00016NIZ'
					}
				]
			}
		},
		{
			label: '记账子单元冲账',
			funcode: 'NTHCLACT',
			body: {
				ntbusmody: [
					{
						busmod: 'S4005'
					}
				],
				nthclactx1: [
					{
						accnbr: '755945410210000',
						yurref: 'dpp202302fsd090000'
					}
				],
				nthclactx2: [
					{
						dmanbr: '001',
						trxdat: '20220308',
						trxnbr: 'C0146J70007JAMZ'
					}
				]
			}
		},
		{
			label: '查询记账子单元当天交易',
			funcode: 'NTDMTLST',
			body: {
				ntdmtlsty: [
					{
						accnbr: '769900002110411',
						dmanbr: ''
					}
				]
			}
		},
		{
			label: '查询记账子单元历史交易',
			funcode: 'NTDMTHLS',
			body: {
				ntdmthlsy: [
					{
						accnbr: '769900002110411',
						dmanbr: '456123',
						begdat: '20180101',
						enddat: '20180101'
					}
				]
			}
		},
		{
			label: '记账子单元交易明细对账单获取',
			funcode: 'NTDMTQRYPDF',
			body: {
				ntdmtqryy1: [
					{
						bbknbr: '75',
						begamt: '0.00',
						begdat: '20211101',
						endamt: '0.00',
						enddat: '20211107',
						inbacc: '755937311810916'
					}
				]
			}
		},
		{
			label: '记账子单元交易明细对账单处理结果查询请求',
			funcode: 'DCTASKID ',
			body: { taskid: 'kDzs243en+Z8wW9NBp+d8OvycRoCsY2CM02bjm0WxaY=' }
		},
		{
			label: '退票交易查询',
			funcode: 'BHHDZDBQ',
			body: {
				BHHDZDBQX1: [
					{
						xEacNbr: '755944357110041',
						xDumNbr: '',
						xRtnBeg: '20220929',
						xRtnEnd: '20220930',
						xYurRef: '',
						xOprBeg: '',
						xOprEnd: ''
					}
				]
			}
		},
		{
			label: '查询记账子单元余额',
			funcode: 'NTDMABAL',
			body: {
				ntdmabalx: [
					{
						accnbr: '769900093710201',
						dmanbr: '000000001'
					}
				]
			}
		},
		{
			label: '查询所有记账子单元的某日余额',
			funcode: 'NTDMAHBD',
			body: {
				ntdmahbdx1: [
					{
						bbknbr: '69',
						accnbr: '769900093710201',
						qrydat: '20191201'
					}
				]
			}
		},
		{
			label: '查询单个记账子单元的历史余额',
			funcode: 'NTDMAHAD',
			body: {
				ntdmahadx1: [
					{
						bbknbr: '69',
						accnbr: '769900093710201',
						dmanbr: '000000006',
						begdat: '20191201',
						enddat: '20191201'
					}
				]
			}
		},
		{
			label: '查询记账子单元历史月积数',
			funcode: 'NTMTHAUB',
			body: {
				ntmthaubx: [
					{
						accnbr: '127900008510104',
						dmanbr: '00000008',
						begmth: '201910',
						endmth: '201912'
					}
				]
			}
		},
		{
			label: '按业务参考号查询结果',
			funcode: 'NTDUMRED',
			body: {
				ntdumredx1: [
					{
						yurref: '2020110814530046',
						bgndat: '20201102',
						enddat: '20201108'
					}
				]
			}
		},
		{
			label: '详情查询',
			funcode: 'NTDUMINF',
			body: {
				ntduminfx1: [
					{
						reqnbr: '0003088431'
					}
				]
			}
		},
		{
			label: '设置付方白名单',
			funcode: 'NTDMAWLS',
			body: {
				ntdmawlsx1: [
					{
						accnbr: '755950430310000',
						bbknbr: '75',
						dmanbr: '00001',
						RCVTYP: 'N',
						CHKTYP: '1',
						sndacc: '12345678912345678912345678912345678',
						sndnam: ''
					}
				]
			}
		},
		{
			label: '删除付方白名单',
			funcode: 'NTDMAWLD',
			body: {
				ntdmawldx1: [
					{
						accnbr: '755950430310000',
						bbknbr: '75',
						dmanbr: '00001',
						CHKTYP: '2',
						sndacc: ''
					}
				],
				ntdmawldx2: [
					{
						sndnam:
							'一二三四五六七八九十一二三四五六七八九十一二三四五六七八九十一二三四五六七八九十一二三四五六七八九十一二三四五六七八九十一二三四五12547'
					}
				]
			}
		},
		{
			label: '查询付方白名单',
			funcode: 'BHHDZWQC',
			body: {
				BHHDNWQCY1: [
					{
						yAccNbr: '755935943210070',
						yBbkNbr: '75',
						yDmaNbr: '00004',
						yCtnKey: '',
						yRSV50Z: ''
					}
				]
			}
		},
		{
			label: '修改非付方白名单入账方式',

			funcode: 'BHHZWMNT',
			body: {
				BHDUCMODY1: [
					{
						yBusMod: '00001'
					}
				],
				BHHDWMNTX1: [
					{
						xEacNbr: '755950541210585',
						xRcvTyp: 'R',
						xYurRef: '202304191314001'
					}
				]
			}
		},
		{
			label: '设置记账子单元关联付款方信息',
			funcode: 'NTDMARLT',
			body: {
				ntbusmody: [
					{
						busmod: 'S4005'
					}
				],
				ntdmarltx1: [
					{
						bbknbr: '75',
						accnbr: '755945410210205',
						dmanbr: '00056',
						tlyopr: 'N',
						dbtacc: '769900019310554',
						yurref: '20201108cdasdvd530050'
					}
				]
			}
		},
		{
			label: '删除记账子单元关联付款方信息',
			funcode: 'NTDMARLD',
			body: {
				ntbusmody: [
					{
						busmod: 'S4005'
					}
				],
				ntdmarldx1: [
					{
						bbknbr: '75',
						accnbr: '755945410210205',
						dmanbr: '00055',
						dbtacc: '445.55',
						yurref: '20201108cdvd530050'
					}
				]
			}
		},
		{
			label: '查询记账子单元关联付款方信息',
			funcode: 'NTDMARLQ',
			body: {
				ntdmarlqy1: [
					{
						bbknbr: '75',
						accnbr: '755945410210205',
						dmanbr: '00055'
					}
				]
			}
		},
		{
			label: '修改记账子单元非关联付款方入账方式',
			funcode: 'NTDMATMN',
			body: {
				ntbusmody: [
					{
						busmod: 'S4005'
					}
				],
				ntdmatmnx1: [
					{
						bbknbr: '75',
						accnbr: '755945410210205',
						dmanbr: '00056',
						tlyopr: 'R',
						yurref: '20201108cdadvd530050'
					}
				]
			}
		},
		{
			label: '新增账户关联付方信息',
			funcode: 'BHHDNDSA',
			body: {
				BHDUCMODY1: [
					{
						yBusMod: 'S4001'
					}
				],
				BHHDNDSAX1: [
					{
						xAccNbr: '755938031010057',
						xChkTyp: '2',
						xRltInf: '新直连冒烟',
						xYurRef: '2020110814530047'
					}
				]
			}
		},
		{
			label: '删除账户关联付方信息',
			funcode: 'BHHDNDSD',
			body: {
				BHDUCMODY1: [
					{
						yBusMod: 'S4001'
					}
				],
				BHHDNDSDX1: [
					{
						xAccNbr: '755938031010057',
						xRltInf: '66626611333333',
						xYurRef: '2020110814530050'
					}
				]
			}
		},
		{
			label: '查询账户关联付方信息',
			funcode: 'BHHDNDSQ',
			body: {
				BHHDNDSQY1: [
					{
						yAccNbr: '755938031010057',
						yChkTyp: '2'
					}
				]
			}
		},
		{
			label: '设置记账子单元关联公司卡',
			funcode: 'NTDCDADD',
			body: {
				ntbusmody: [
					{
						busmod: 'S4005'
					}
				],
				ntdcdaddx1: [
					{
						accnbr: '755939790510010',
						dmanbr: '00005',
						yurref: '20211228sdfsdf000001'
					}
				],
				ntdcdaddx2: [
					{
						cdsnbr: '6232621151805777'
					}
				]
			}
		},
		{
			label: '记账子单元解除公司卡关联',
			funcode: 'NTDCDDLT',
			body: {
				ntbusmody: [
					{
						busmod: 'S2010'
					}
				],
				ntdcddltx1: [
					{
						accnbr: '755939790510010',
						dmanbr: '000006',
						yurref: '20211228000001'
					}
				],
				ntdcddltx2: [
					{
						cdsnbr: '6232621151933561'
					}
				]
			}
		},
		{
			label: '查询记账子单元关联公司卡列表',
			funcode: 'NTDCDRLT',
			body: {
				ntdcdrltx1: [
					{
						accnbr: '755903332110404',
						dmanbr: ''
					}
				]
			}
		},
		{
			label: '设置记账子单元入账控制',
			funcode: 'NTDUMCTL',
			body: {
				ntbusmody: [
					{
						busmod: '00001'
					}
				],
				ntdumctlx1: [
					{
						bbknbr: '69',
						accnbr: '769900000210442',
						dumnbr: '000015',
						yurref: '2020110916321235'
					}
				]
			}
		},
		{
			label: '解除记账子单元入账控制',
			funcode: 'NTDUMCLE',
			body: {
				ntbusmody: [
					{
						busmod: '00001'
					}
				],
				ntdumclex1: [
					{
						bbknbr: '69',
						accnbr: '769900000210442',
						dumnbr: '000015',
						yurref: '2020110916321236'
					}
				]
			}
		},
		{
			label: '单笔设置子单元利率',
			funcode: 'BHHJINAS',
			body: {
				BHDUCMODY1: [
					{
						yBusCod: 'N36090',
						yBusMod: 'S4001'
					}
				],
				BHHDINASX1: [
					{
						xBbkNbr: '75',
						xAccNbr: '755950548810041',
						xDmaNbr: '00547',
						xIntCyc: 'S',
						xSetTyp: 'SLF',
						xIntVal: '0.11',
						xYurRef: '20231016095801'
					}
				]
			}
		},
		{
			label: '单笔删除子单元利率',
			funcode: 'BHHJINCS ',
			body: {
				BHDUCMODY1: [
					{
						yBusCod: 'N36090',
						yBusMod: 'S4001'
					}
				],
				BHHDINCSX1: [
					{
						xBbkNbr: '75',
						xAccNbr: '755903332110404',
						xDmaNbr: '10001000',
						xYurRef: '20231016095801'
					}
				]
			}
		},
		{
			label: '查询子单元利率',
			funcode: 'BHHJINQD',
			body: {
				BHHDINQDX1: [
					{
						xBbkNbr: '75',
						xAccNbr: '755944357110044',
						xDmaNbr: '0000000999'
					}
				]
			}
		},
		{
			label: '子单元单笔提前结息',
			funcode: 'BHHDINRP',
			body: {
				BHDUCMODY1: [
					{
						yBusCod: 'N36090',
						yBusMod: 'S4001'
					}
				],
				BHHDINRPX1: [
					{
						xEacNbr: '755903332110404',
						xDumNbr: '10001000',
						xEndDat: '20221005',
						xYurRef: '20231016095801'
					}
				]
			}
		},
		{
			label: '子单元单笔手工结息',
			funcode: 'BHHJINRS ',
			body: {
				BHDUCMODY1: [
					{
						yBusCod: 'N36090',
						yBusMod: 'S4001'
					}
				],
				BHHDINRSX1: [
					{
						xBbkNbr: '75',
						xAccNbr: '755903332110404',
						xDmaNbr: '10001000',
						xSeqNbr: '20221005',
						xTrsAmt: '20221005',
						xYurRef: '20231016095801'
					}
				]
			}
		},
		{
			label: '查询子单元结息结果',
			funcode: 'BHHJINSD',
			body: {
				BHDUCMODY1: [
					{
						yBusCod: 'N36090',
						yBusMod: '00001'
					}
				],
				BHHDINSDX1: [
					{
						xBbkNbr: '75',
						xAccNbr: '755903332110404',
						xPrdYer: '2022',
						xDmaNbr: '10001000',
						xSeqNbr: '',
						xSubSeq: ''
					}
				]
			}
		},
		{
			label: '合并结息明细查询',
			funcode: 'BHHDINDT',
			body: {
				BHDUCMODY1: [
					{
						yBusCod: 'N36090',
						yBusMod: 'S4001'
					}
				],
				BHHDINDTX1: [
					{
						xEacNbr: '755944357110044',
						xDumNbr: '0000001000',
						xIntDat: '20220923'
					}
				]
			}
		},
		{
			label: '记账子单元利息试算',
			funcode: 'NTDMAINT',
			body: {
				ntdmaintx1: [
					{
						bbknbr: '69',
						accnbr: '755903332110404',
						dmanbr: '10001000',
						prdtyp: 'M',
						prdyer: '2020',
						prdnbr: '05',
						intrat: '7.0'
					}
				]
			}
		},
		{
			label: '记账子单元交易利息试算',
			funcode: 'NTDMIQRY',
			body: {
				ntdmiqryx1: [
					{
						bbknbr: '69',
						inbacc: '769900019310307',
						dyanbr: '00004',
						inttyp: 'FIX',
						intval: '',
						enddat: '20180930',
						orgtrx: 'G5235100000108C',
						orgset: 'G52351S102AAC5J'
					}
				]
			}
		},
		{
			label: '单笔新增支付限额',
			funcode: 'BHHDLMAD',
			body: {}
		},
		{
			label: '单笔修改支付限额',
			funcode: 'BHHDLMMD',
			body: {}
		},
		{
			label: '单笔关闭支付限额',
			funcode: 'BHHDLMCD',
			body: {}
		},
		{
			label: '单笔设置临时限额',

			funcode: 'BHHDLMTP',
			body: {
				BHDUCMODY1: [
					{
						yBusCod: 'N36090',
						yBusMod: '00001'
					}
				],
				BHHDLMTPX1: [
					{
						xAccNbr: '755944357110235',
						xDumNbr: '00507',
						tmpSetFlag: 'Y',
						tmpSetAmt: '20000.00',
						tmpEftDate: '',
						tmpExpDate: '',
						xYurRef: 'YUR20240513113601',
						xRsv50z: ''
					}
				]
			}
		},
		{
			label: '查询支付限额',
			funcode: 'BHHDLMQY',
			body: {
				BHHDLMQYY1: [
					{
						xAccNbr: '755944357110235',
						xDumNbr: '',
						xCtnKey: '00601'
					}
				]
			}
		},
		{
			label: '开启多层级架构',

			funcode: 'BHHDGPON',
			body: {
				BHHDGPONX1: [
					{
						xAccNbr: '755950548810043',
						xYurRef: 'YUR20240801143101'
					}
				],
				BHDUCMODY1: [
					{
						yBusMod: 'S4001'
					}
				]
			}
		},
		{
			label: '新增普通分组',
			funcode: 'BHHDGPAD',
			body: {
				BHHDGPADX1: [
					{
						xAccNbr: '755950548810043',
						xGrpAut: '1',
						xGrpNbr: 'GRPNBR00002X005',
						xGrpNam: '普通分组GRPNBR00002X005',
						xAutLev: '*AL',
						xYurRef: 'YUR20240801151305'
					}
				],
				BHDUCMODY1: [
					{
						yBusMod: 'S4001'
					}
				]
			}
		},
		{
			label: '修改普通分组',
			funcode: 'BHHDGPMN',
			body: {
				BHHDGPMNX1: [
					{
						xAccNbr: '755944357110208',
						xGrpNbr: 'GRPNBR00004',
						xGrpNam: '普通分组GRPNBR00004修改',
						xYurRef: 'YUR20240801103401'
					}
				],
				BHDUCMODY1: [
					{
						yBusMod: '00001'
					}
				]
			}
		},
		{
			label: '关闭普通分组',
			funcode: 'BHHDGPSC',
			body: {
				BHHDGPSCX1: [
					{
						xAccNbr: '755939790510020',
						xGrpNbr: '00014',
						xYurRef: '545652342342342343243'
					}
				],
				BHDUCMODY1: [
					{
						yBusMod: 'S2010'
					}
				]
			}
		},
		{
			label: '分组余额查询',
			funcode: 'BHHDGPBL',
			body: {
				BHHDGPBLX1: [
					{
						xAccNbr: '755950548810043',
						xGrpNbr: 'GRPNBR00002'
					}
				]
			}
		},
		{
			label: '分组交易查询',
			funcode: 'BHHDZCTG',
			body: {
				BHHDZCTGX1: [
					{
						xEacNbr: '755939790510020',
						xBegDat: '20240105',
						xEndDat: '20240105',
						xCtnDum: '00001',
						xCtnDat: '20240105',
						xCtnSeq: '2000',
						xGrpOut: '*DFT'
					}
				]
			}
		},
		{
			label: '分组下新增下级子单元',
			funcode: 'BHHDGNAD',
			body: {
				BHDUCMODY1: [
					{
						yBusMod: 'S1003'
					}
				],
				BHHDGNADX1: [
					{
						xEacNbr: '755944256710002',
						xGrpNbr: '000004',
						xDumNbr: '0000000025',
						xYurRef: 'PSBTEST-20240712161801'
					}
				]
			}
		},
		{
			label: '分组下删除下级子单元',
			funcode: 'BHHDGNCD',
			body: {
				BHDUCMODY1: [
					{
						yBusMod: 'S1003'
					}
				],
				BHHDGNCDX1: [
					{
						xEacNbr: '755944256710002',
						xGrpNbr: '000004',
						xDumNbr: '0000000025',
						xYurRef: 'PSBTEST-20240712162401'
					}
				]
			}
		},
		{
			label: '分组下新增下级分组',
			funcode: 'BHHDGNAG',
			body: {
				BHDUCMODY1: [
					{
						yBusMod: 'S1003'
					}
				],
				BHHDGNAGX1: [
					{
						xEacNbr: '755944256710002',
						xTopGrp: '000004',
						xSubGrp: '0000000025',
						xYurRef: 'PSBTEST-20240712162501'
					}
				]
			}
		},
		{
			label: '分组下删除下级分组',
			funcode: 'BHHDGNCG',
			body: {
				BHDUCMODY1: [
					{
						yBusMod: 'S1003'
					}
				],
				BHHDGNCGX1: [
					{
						xEacNbr: '755944256710002',
						xTopGrp: '000004',
						xSubGrp: '0000000025',
						xYurRef: 'PSBTEST-20240712162601'
					}
				]
			}
		},
		{
			label: '查询下级节点信息',
			funcode: 'BHHDGNGS',
			body: {
				BHHDGNGSX1: [
					{
						xEacNbr: '755944256710002',
						xTopTyp: '000004',
						xTopNbr: '0000000025',
						xQryCnt: 100
					}
				]
			}
		},
		{
			label: '查询上级节点信息',
			funcode: 'BHHDGNGT',
			body: {
				BHHDGNGTX1: [
					{
						xEacNbr: '755944256710002',
						xSubTyp: '004',
						xSubNbr: '0000000025'
					}
				]
			}
		}
	]
}

// 业务模式
export const modArray = [
	{
		busmod: 'S2019',
		modals: '无审批'
	},
	{
		busmod: 'S2018',
		modals: '有审批'
	},
	{
		busmod: 'S200B',
		modals: '支付自动标准模式'
	},
	{
		busmod: 'S201D',
		modals: '支付业务模式测试'
	},
	{
		busmod: 'B0003',
		modals: '双管理员互审（预设）'
	}
]
