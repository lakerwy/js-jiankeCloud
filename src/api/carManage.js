import request from '@/utils/requestWebapp'
import qs from 'qs'
// 车辆
export function AddVehicleInformation(data) {
	return request({
		url: '/api/net/api/car/Vehicle/AddVehicleInformation',
		method: 'post',
		data
	})
}
export function GetVehicleInformationList(params) {
	return request({
		url: '/api/net/api/car/Vehicle/GetVehicleInformationList',
		method: 'get',
		params
	})
}
export function GetVehicleInformationPageList(params) {
	return request({
		url: '/api/net/api/car/Vehicle/GetVehicleInformationPageList',
		method: 'get',
		params
	})
}
export function DeleteVehicleInformation(data) {
	return request({
		url: '/api/net/api/car/Vehicle/DeleteVehicleInformation',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
export function UpdateVehicleInformation(data) {
	return request({
		url: '/api/net/api/car/Vehicle/UpdateVehicleInformation',
		method: 'put',
		data
	})
}
// 费用
export function AddVehicleFees(data) {
	return request({
		url: '/api/net/api/car/VehicleFees/AddVehicleFees',
		method: 'post',
		data
	})
}
export function GetVehicleFeesList(params) {
	return request({
		url: '/api/net/api/car/VehicleFees/GetVehicleFeesList',
		method: 'get',
		params
	})
}
export function GetVehicleFeesDetail(params) {
	return request({
		url: '/api/net/api/car/VehicleFees/GetVehicleFeesDetail',
		method: 'get',
		params
	})
}
export function GetVehicleFeesPageList(params) {
	return request({
		url: '/api/net/api/car/VehicleFees/GetVehicleFeesPageList',
		method: 'get',
		params
	})
}
export function DeleteVehicleFees(data) {
	return request({
		url: '/api/net/api/car/VehicleFees/DeleteVehicleFees',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
export function UpdateVehicleFees(data) {
	return request({
		url: '/api/net/api/car/VehicleFees/UpdateVehicleFees',
		method: 'put',
		data
	})
}
// 驾驶员

export function GetDriversPageList(params) {
	return request({
		url: '/api/net/api/car/Drivers/GetDriversPageList',
		method: 'get',
		params
	})
}
export function GetDriversList(params) {
	return request({
		url: '/api/net/api/car/Drivers/GetDriversList',
		method: 'get',
		params
	})
}

export function AddDrivers(data) {
	return request({
		url: '/api/net/api/car/Drivers/AddDrivers',
		method: 'post',
		data
	})
}
export function UpdateDrivers(data) {
	return request({
		url: '/api/net/api/car/Drivers/UpdateDrivers',
		method: 'put',
		data
	})
}

export function DeleteDrivers(data) {
	return request({
		url: '/api/net/api/car/Drivers/DeleteDrivers',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}

// 违章记录
export function GetDriverBreaksPageList(params) {
	return request({
		url: '/api/net/api/car/DriverBreaks/GetDriverBreaksPageList',
		method: 'get',
		params
	})
}

export function AddDriverBreaks(data) {
	return request({
		url: '/api/net/api/car/DriverBreaks/AddDriverBreaks',
		method: 'post',
		data
	})
}
export function UpdateDriverBreaks(data) {
	return request({
		url: '/api/net/api/car/DriverBreaks/UpdateDriverBreaks',
		method: 'put',
		data
	})
}

export function DeleteDriverBreaks(data) {
	return request({
		url: '/api/net/api/car/DriverBreaks/DeleteDriverBreaks',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
// 油卡信息
export function GetOilCardsPageList(params) {
	return request({
		url: '/api/net/api/car/OilCards/GetOilCardsPageList',
		method: 'get',
		params
	})
}

export function AddOilCards(data) {
	return request({
		url: '/api/net/api/car/OilCards/AddOilCards',
		method: 'post',
		data
	})
}
export function UpdateOilCards(data) {
	return request({
		url: '/api/net/api/car/OilCards/UpdateOilCards',
		method: 'put',
		data
	})
}

export function DeleteOilCards(data) {
	return request({
		url: '/api/net/api/car/OilCards/DeleteOilCards',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
// 油卡充值

export function GetOilTopUpPageList(params) {
	return request({
		url: '/api/net/api/car/OilTopUp/GetOilTopUpPageList',
		method: 'get',
		params
	})
}

export function AddOilTopUp(data) {
	return request({
		url: '/api/net/api/car/OilTopUp/AddOilTopUp',
		method: 'post',
		data
	})
}
export function UpdateOilTopUp(data) {
	return request({
		url: '/api/net/api/car/OilTopUp/UpdateOilTopUp',
		method: 'put',
		data
	})
}

export function DeleteOilTopUp(data) {
	return request({
		url: '/api/net/api/car/OilTopUp/DeleteOilTopUp',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
// 车辆加油

export function GetFuelRegisterPageList(params) {
	return request({
		url: '/api/net/api/car/FuelRegister/GetFuelRegisterPageList',
		method: 'get',
		params
	})
}

export function AddFuelRegister(data) {
	return request({
		url: '/api/net/api/car/FuelRegister/AddFuelRegister',
		method: 'post',
		data
	})
}

export function DeleteFuelRegister(data) {
	return request({
		url: '/api/net/api/car/FuelRegister/DeleteFuelRegister',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}

// 用车申请

export function GetVehicleApplyPageList(params) {
	return request({
		url: '/api/net/api/car/VehicleApply/GetVehicleApplyPageList',
		method: 'get',
		params
	})
}
export function GetVehicleApplyDetail(params) {
	return request({
		url: '/api/net/api/car/VehicleApply/GetVehicleApplyDetail',
		method: 'get',
		params
	})
}
export function GetAvgOilChart(params) {
	return request({
		url: '/api/net/api/car/VehicleApply/GetAvgOilChart',
		method: 'get',
		params
	})
}

export function AddVehicleApply(data) {
	return request({
		url: '/api/net/api/car/VehicleApply/AddVehicleApply',
		method: 'post',
		data
	})
}
export function UpdateVehicleApply(data) {
	return request({
		url: '/api/net/api/car/VehicleApply/UpdateVehicleApply',
		method: 'put',
		data
	})
}

export function DeleteVehicleApply(data) {
	return request({
		url: '/api/net/api/car/VehicleApply/DeleteVehicleApply',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
//补登管理
export function GetEnterMileagePageList(params) {
	return request({
		url: '/api/net/api/car/EnterMileage/GetEnterMileagePageList',
		method: 'get',
		params
	})
}
export function GetEnterFeesPageList(params) {
	return request({
		url: '/api/net/api/car/EnterFees/GetEnterFeesPageList',
		method: 'get',
		params
	})
}

export function DeleteEnterMileage(data) {
	return request({
		url: '/api/net/api/car/EnterMileage/DeleteEnterMileage',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
export function DeleteEnterFees(data) {
	return request({
		url: '/api/net/api/car/EnterFees/DeleteEnterFees',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}

//评价

export function GetServiceRatingsPageList(params) {
	return request({
		url: '/api/net/api/car/ServiceRatings/GetServiceRatingsPageList',
		method: 'get',
		params
	})
}
export function GetCarRatingByVehicleApplyId(params) {
	return request({
		url: '/api/net/api/car/ServiceRatings/GetCarRatingByVehicleApplyId',
		method: 'get',
		params
	})
}
// 获取全部油卡列表
export function GetOilCardsList(params) {
	return request({
		url: '/api/net/api/car/OilCards/GetOilCardsList',
		method: 'get',
		params
	})
}
// 用车统计
export function GetVehicleChart(params) {
	return request({
		url: '/api/net/api/car/VehicleApply/GetVehicleChart',
		method: 'get',
		paramsSerializer: {
			serialize: function (params) {
				return qs.stringify(params, { indices: false })
			}
		},
		params
	})
}
export function GetFeeChart(params) {
	return request({
		url: '/api/net/api/car/VehicleFees/GetFeeChart',
		method: 'get',
		serialize: (params) => {
			return qs.stringify(params, { indices: false })
		},
		params
	})
}

// 用车状态修改
export function updateApplyStatus(data) {
	return request({
		url: '/api/net/api/car/VehicleApply/UpdateVehicleApplyStatus',
		method: 'post',
		data: data
	})
}

//车辆预定
export function GetCarPrePageList(params) {
	return request({
		url: '/api/net/api/car/VehicleApply/GetCarPrePageList',
		method: 'get',
		serialize: (params) => {
			return qs.stringify(params, { indices: false })
		},
		params
	})
}
