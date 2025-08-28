import request from '@/utils/requestWebapp'
import qs from 'qs'
// 车辆
export function AddVehicleInformation(data) {
	return request({
		url: '/api/bizapp/biz/car/vehicle/addVehicleInformation',
		method: 'post',
		data
	})
}
export function GetVehicleInformationList(params) {
	return request({
		url: '/api/bizapp/biz/car/vehicle/getVehicleInformationList',
		method: 'get',
		params
	})
}
export function GetVehicleInformationPageList(params) {
	return request({
		url: '/api/bizapp/biz/car/vehicle/getVehicleInformationPageList',
		method: 'get',
		params
	})
}
export function DeleteVehicleInformation(data) {
	return request({
		url: '/api/bizapp/biz/car/vehicle/deleteVehicleInformation',
		method: 'post',
		data
	})
}
export function UpdateVehicleInformation(data) {
	return request({
		url: '/api/bizapp/biz/car/vehicle/updateVehicleInformation',
		method: 'post',
		data
	})
}
// 费用
export function AddVehicleFees(data) {
	return request({
		url: '/api/bizapp/biz/car/vehicleFees/addVehicleFees',
		method: 'post',
		data
	})
}
export function GetVehicleFeesDetail(params) {
	return request({
		url: '/api/bizapp/biz/car/vehicleFees/getVehicleFeesDetail',
		method: 'get',
		params
	})
}
export function GetVehicleFeesPageList(params) {
	return request({
		url: '/api/bizapp/biz/car/vehicleFees/getVehicleFeesPageList',
		method: 'get',
		params
	})
}
export function DeleteVehicleFees(data) {
	return request({
		url: '/api/bizapp/biz/car/vehicleFees/deleteVehicleFees',
		method: 'post',
		data
	})
}
export function UpdateVehicleFees(data) {
	return request({
		url: '/api/bizapp/biz/car/vehicleFees/updateVehicleFees',
		method: 'post',
		data
	})
}
// 驾驶员

export function GetDriversPageList(params) {
	return request({
		url: '/api/bizapp/biz/car/drivers/getDriversPageList',
		method: 'get',
		params
	})
}
export function GetDriversList(params) {
	return request({
		url: '/api/bizapp/biz/car/drivers/getDriversList',
		method: 'get',
		params
	})
}

export function AddDrivers(data) {
	return request({
		url: '/api/bizapp/biz/car/drivers/addDrivers',
		method: 'post',
		data
	})
}
export function UpdateDrivers(data) {
	return request({
		url: '/api/bizapp/biz/car/drivers/updateDrivers',
		method: 'post',
		data
	})
}

export function DeleteDrivers(data) {
	return request({
		url: '/api/bizapp/biz/car/drivers/deleteDrivers',
		method: 'post',
		data
	})
}

// 违章记录
export function GetDriverBreaksPageList(params) {
	return request({
		url: '/api/bizapp/biz/car/driverBreaks/getDriverBreaksPageList',
		method: 'get',
		params
	})
}

export function AddDriverBreaks(data) {
	return request({
		url: '/api/bizapp/biz/car/driverBreaks/addDriverBreaks',
		method: 'post',
		data
	})
}
export function UpdateDriverBreaks(data) {
	return request({
		url: '/api/bizapp/biz/car/driverBreaks/updateDriverBreaks',
		method: 'post',
		data
	})
}

export function DeleteDriverBreaks(data) {
	return request({
		url: '/api/bizapp/biz/car/driverBreaks/deleteDriverBreaks',
		method: 'post',
		data
	})
}
// 油卡信息
export function GetOilCardsPageList(params) {
	return request({
		url: '/api/bizapp/biz/car/oilCards/getOilCardsPageList',
		method: 'get',
		params
	})
}

export function AddOilCards(data) {
	return request({
		url: '/api/bizapp/biz/car/oilCards/addOilCards',
		method: 'post',
		data
	})
}
export function UpdateOilCards(data) {
	return request({
		url: '/api/bizapp/biz/car/oilCards/updateOilCards',
		method: 'post',
		data
	})
}

export function DeleteOilCards(data) {
	return request({
		url: '/api/bizapp/biz/car/oilCards/deleteOilCards',
		method: 'post',
		data
	})
}
// 油卡充值

export function GetOilTopUpPageList(params) {
	return request({
		url: '/api/bizapp/biz/car/oilTopUp/getOilTopUpPageList',
		method: 'get',
		params
	})
}

export function AddOilTopUp(data) {
	return request({
		url: '/api/bizapp/biz/car/oilTopUp/addOilTopUp',
		method: 'post',
		data
	})
}
export function UpdateOilTopUp(data) {
	return request({
		url: '/api/bizapp/biz/car/oilTopUp/updateOilTopUp',
		method: 'post',
		data
	})
}

export function DeleteOilTopUp(data) {
	return request({
		url: '/api/bizapp/biz/car/oilTopUp/deleteOilTopUp',
		method: 'post',
		data
	})
}
// 车辆加油

export function GetFuelRegisterPageList(params) {
	return request({
		url: '/api/bizapp/biz/car/fuelRegister/getFuelRegisterPageList',
		method: 'get',
		params
	})
}

export function AddFuelRegister(data) {
	return request({
		url: '/api/bizapp/biz/car/fuelRegister/addFuelRegister',
		method: 'post',
		data
	})
}

export function DeleteFuelRegister(data) {
	return request({
		url: '/api/bizapp/biz/car/fuelRegister/deleteFuelRegister',
		method: 'post',
		data
	})
}

// 用车申请

export function GetVehicleApplyPageList(params) {
	return request({
		url: '/api/bizapp/biz/car/vehicleApply/getVehicleApplyPageList',
		method: 'get',
		params
	})
}
export function GetVehicleApplyDetail(params) {
	return request({
		url: '/api/bizapp/biz/car/vehicleApply/getVehicleApplyDetail',
		method: 'get',
		params
	})
}
export function GetAvgOilChart(params) {
	return request({
		url: '/api/bizapp/biz/car/vehicleApply/getAvgOilChart',
		method: 'get',
		params
	})
}

export function AddVehicleApply(data) {
	return request({
		url: '/api/bizapp/biz/car/vehicleApply/addVehicleApply',
		method: 'post',
		data
	})
}

// 1023 新增 /biz/car/vehicleApply/add
export function AddApply(data) {
	return request({
		url: '/api/bizapp/biz/car/vehicleApply/add',
		method: 'post',
		data
	})
}
export function UpdateVehicleApply(data) {
	return request({
		url: '/api/bizapp/biz/car/vehicleApply/updateVehicleApply',
		method: 'post',
		data
	})
}

export function DeleteVehicleApply(data) {
	return request({
		url: '/api/bizapp/biz/car/vehicleApply/deleteVehicleApply',
		method: 'post',
		data
	})
}
//补登管理
export function GetEnterMileagePageList(params) {
	return request({
		url: '/api/bizapp/biz/car/enterMileage/getEnterMileagePageList',
		method: 'get',
		params
	})
}
export function GetEnterFeesPageList(params) {
	return request({
		url: '/api/bizapp/biz/car/enterFees/getEnterFeesPageList',
		method: 'get',
		params
	})
}

export function DeleteEnterMileage(data) {
	return request({
		url: '/api/bizapp/biz/car/enterMileage/deleteEnterMileage',
		method: 'post',
		data
	})
}
export function DeleteEnterFees(data) {
	return request({
		url: '/api/bizapp/biz/car/enterFees/deleteEnterFees',
		method: 'post',
		data
	})
}

//评价

export function GetServiceRatingsPageList(params) {
	return request({
		url: '/api/bizapp/biz/car/serviceRatings/getServiceRatingsPageList',
		method: 'get',
		params
	})
}
export function GetCarRatingByVehicleApplyId(params) {
	return request({
		url: '/api/bizapp/biz/car/serviceRatings/getCarRatingByVehicleApplyId',
		method: 'get',
		params
	})
}
// 获取全部油卡列表
export function GetOilCardsList(params) {
	return request({
		url: '/api/bizapp/biz/car/oilCards/getOilCardsList',
		method: 'get',
		params
	})
}
// 用车统计
export function GetVehicleChart(params) {
	return request({
		url: '/api/bizapp/biz/car/vehicleApply/getVehicleChart',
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
		url: '/api/bizapp/biz/car/vehicleFees/getFeeChart',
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
		url: '/api/bizapp/biz/car/vehicleApply/updateVehicleApplyStatus',
		method: 'post',
		data: data
	})
}

// 可用车辆
export function getAvailableInfo(params) {
	return request({
		url: '/api/bizapp/biz/car/vehicleApply/getAvailableInfo',
		method: 'get',
		params
	})
}

//车辆预定
export function GetCarPrePageList(params) {
	return request({
		url: '/api/bizapp/biz/car/vehicleApply/getCarPrePageList',
		method: 'get',
		serialize: (params) => {
			return qs.stringify(params, { indices: false })
		},
		params
	})
}
