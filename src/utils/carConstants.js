// 车辆管理
// 汽车类型：轿车-1,SUV-2,商务车-3,货车-4
export const carType = {
	SEDAN: 1,
	SUV: 2,
	MPV: 3,
	VAN: 4
}
export const carTypeFmts = {
	1: '轿车',
	2: 'SUV',
	3: '商务车',
	4: '货车'
}
// 汽油类型：92-1，95-2，98-3，0-4
export const oilType = {
	JIUER: 1,
	JIUWU: 2,
	JIUBA: 3,
	LING: 4
}
// 汽车状态：可用-1，出车-2，维保-3，其他-4
export const carStatus = {
	USABLE: 1,
	OUT: 2,
	REPAIR: 3,
	OTHER: 4
}
export const carStatusFmts = {
	1: '可用',
	2: '出车',
	3: '维保',
	4: '其他'
}
// 费用类型：维修-1，保养-2，保险-3，年审-4，其他-5
export const costType = {
	REPAIR: 1,
	MAINTANIN: 2,
	INSURANCE: 3,
	ANNUAL: 4,
	OTHER: 5
}

// 费用类别:维修-1，保养-2，保险-3，年审-4，停车费-5，ETC-6，其他-7
export const costItems = {
	WEIXIU: 1,
	BAOYANG: 2,
	BAOXIAN: 3,
	NIANSHEN: 4,
	PARK: 5,
	ETC: 6,
	OTHER: 7
}
export const costItemFmts = {
	1: '维修',
	2: '保养',
	3: '保险',
	4: '年审',
	5: '停车费',
	6: 'ETC',
	7: '其他'
}
// 过路费：现金-1，ETC-2，押金-3
export const roadType = {
	CASH: 1,
	AUTO: 2,
	DEPOSIT: 3
}

// 驾照类别
export const cardType = {
	A1: '1',
	A2: '2',
	A3: '3',
	B1: '4',
	B2: '5',
	C1: '6',
	C2: '7'
}

export const cardTypeFmts = {
	1: 'A1',
	2: 'A2',
	3: 'A3',
	4: 'B1',
	5: 'B2',
	6: 'C1',
	7: 'C2'
}

// 驾驶员状态:空闲-1，出车-2，请假-3，离职-4
export const driverStatus = {
	FREE: '1',
	OUT: '2',
	LEAVE: '3',
	QUIT: '4'
}

export const statusFmts = {
	1: '空闲',
	2: '出车',
	3: '请假',
	4: '离职'
}

export const channelFmts = {
	1: '中国石化'
}

export const fuelLableFmts = {
	1: '92#',
	2: '95#',
	3: '98#',
	4: '0#'
}
export const carOptions = [
	{
		label: '轿车',
		value: carType.SEDAN
	},
	{
		label: 'SUV',
		value: carType.SUV
	},
	{
		label: '商务车',
		value: carType.MPV
	},
	{
		label: '货车',
		value: carType.VAN
	}
]
export const oilOptions = [
	{
		label: '92#',
		value: oilType.JIUER
	},
	{
		label: '95#',
		value: oilType.JIUWU
	},
	{
		label: '98#',
		value: oilType.JIUBA
	},
	{
		label: '0#',
		value: oilType.LING
	}
]
export const statusOptions = [
	{
		label: '可用',
		value: carStatus.USABLE
	},
	{
		label: '出车',
		value: carStatus.OUT
	},
	{
		label: '维保',
		value: carStatus.REPAIR
	},
	{
		label: '其他',
		value: carStatus.OTHER
	}
]
