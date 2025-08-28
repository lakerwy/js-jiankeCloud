import request from '@/utils/requestWebapp'
import qs from 'qs'
// 新增合同
export function AddHetong(data) {
	return request({
		url: '/api/net/api/crm/contract/AddHetong',
		method: 'post',
		data
	})
}

// 获取合同列表
export function GetHetongPage(params) {
	return request({
		url: '/api/net/api/crm/contract/GetHetongPage',
		method: 'get',
		serialize: (params) => {
			return qs.stringify(params, { indices: false })
		},
		params
	})
}
export function GetHetongTableReport(params) {
	return request({
		url: '/api/net/api/crm/contract/GetHetongTableReport',
		method: 'get',
		serialize: (params) => {
			return qs.stringify(params, { indices: false })
		},
		params
	})
}
export function GetHetong(params) {
	return request({
		url: '/api/net/api/crm/contract/GetHetong',
		method: 'get',
		params
	})
}
export function GetHetongList(params) {
	return request({
		url: '/api/net/api/crm/contract/GetHetongList',
		method: 'get',
		params
	})
}
// 编辑合同
export function UpdateHetong(data) {
	return request({
		url: '/api/net/api/crm/contract/UpdateHetong',
		method: 'put',
		data
	})
}

// 删除合同
export function DeleteHetong(data) {
	return request({
		url: '/api/net/api/crm/contract/DeleteHetong',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}

// 伙伴管理
// 新增伙伴
export function AddPartner(data) {
	return request({
		url: '/api/net/api/crm/partner/AddPartner',
		method: 'post',
		data
	})
}

// 获取伙伴列表
export function GetPartnerPage(params) {
	return request({
		url: '/api/net/api/crm/partner/GetPartnerPage',
		method: 'get',
		serialize: (params) => {
			return qs.stringify(params, { indices: false })
		},
		params
	})
}
export function GetPartner(params) {
	return request({
		url: '/api/net/api/crm/partner/GetPartner',
		method: 'get',
		params
	})
}
export function GetPartnerList(params) {
	return request({
		url: '/api/net/api/crm/partner/GetPartnerList',
		method: 'get',
		params
	})
}
// 编辑伙伴
export function UpdatePartner(data) {
	return request({
		url: '/api/net/api/crm/partner/UpdatePartner',
		method: 'put',
		data
	})
}

// 删除伙伴
export function DeletePartner(data) {
	return request({
		url: '/api/net/api/crm/partner/DeletePartner',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}

//分包合同
export function AddSubContract(data) {
	return request({
		url: '/api/net/api/crm/contract/AddSubContract',
		method: 'post',
		data
	})
}

export function GetSubContractPage(params) {
	return request({
		url: '/api/net/api/crm/contract/GetSubContractPage',
		method: 'get',
		serialize: (params) => {
			return qs.stringify(params, { indices: false })
		},
		params
	})
}
export function GetSubContractById(params) {
	return request({
		url: '/api/net/api/crm/contract/GetSubContractById',
		method: 'get',
		params
	})
}

// 编辑合同
export function UpdateSubContract(data) {
	return request({
		url: '/api/net/api/crm/contract/UpdateSubContract',
		method: 'put',
		data
	})
}

// 删除合同
export function DeleteSubContract(data) {
	return request({
		url: '/api/net/api/crm/contract/DeleteSubContract',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}

//购销合同
export function AddPurSaleContract(data) {
	return request({
		url: '/api/net/api/crm/contract/AddPurSaleContract',
		method: 'post',
		data
	})
}

export function GetPurSaleContractPage(params) {
	return request({
		url: '/api/net/api/crm/contract/GetPurSaleContractPage',
		method: 'get',
		serialize: (params) => {
			return qs.stringify(params, { indices: false })
		},
		params
	})
}
export function GetPurSaleContractById(params) {
	return request({
		url: '/api/net/api/crm/contract/GetPurSaleContractById',
		method: 'get',
		params
	})
}

// 编辑合同
export function UpdatePurSaleContract(data) {
	return request({
		url: '/api/net/api/crm/contract/UpdatePurSaleContract',
		method: 'put',
		data
	})
}

// 删除合同
export function DeletePurSaleContract(data) {
	return request({
		url: '/api/net/api/crm/contract/DeletePurSaleContract',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}

// 合同参数
export function AddParameters(data) {
	return request({
		url: '/api/net/api/crm/contract/AddParameters',
		method: 'post',
		data
	})
}
export function GetParametersByHetongId(params) {
	return request({
		url: '/api/net/api/crm/contract/GetParametersByHetongId',
		method: 'get',
		params
	})
}
export function GetParametersById(params) {
	return request({
		url: '/api/net/api/crm/contract/GetParametersById',
		method: 'get',
		params
	})
}
export function GetParametersPage(params) {
	return request({
		url: '/api/net/api/crm/contract/GetParametersPage',
		method: 'get',
		params
	})
}
export function UpdateParameters(data) {
	return request({
		url: '/api/net/api/crm/contract/UpdateParameters',
		method: 'put',
		data
	})
}
export function DeleteParameters(data) {
	return request({
		url: '/api/net/api/crm/contract/DeleteParameters',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
// 合作协议
export function GetCooperationPage(params) {
	return request({
		url: '/api/net/api/crm/partner/GetCooperationPage',
		method: 'get',
		params
	})
}
export function GetCooperation(params) {
	return request({
		url: '/api/net/api/crm/partner/GetCooperation',
		method: 'get',
		params
	})
}
export function AddCooperation(data) {
	return request({
		url: '/api/net/api/crm/partner/AddCooperation',
		method: 'post',
		data
	})
}
export function UpdateCooperation(data) {
	return request({
		url: '/api/net/api/crm/partner/UpdateCooperation',
		method: 'put',
		data
	})
}
export function DeleteCooperation(data) {
	return request({
		url: '/api/net/api/crm/partner/DeleteCooperation',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}

// 人员信息
export function GetFPInformationsPage(params) {
	return request({
		url: '/api/net/api/crm/partner/GetFPInformationsPage',
		method: 'get',
		params
	})
}
export function GetRollInOutPage(params) {
	return request({
		url: '/api/net/api/crm/partner/GetRollInOutPage',
		method: 'get',
		params
	})
}
export function GetFPInformations(params) {
	return request({
		url: '/api/net/api/crm/partner/GetFPInformations',
		method: 'get',
		params
	})
}
export function GetRollInOutByFPId(params) {
	return request({
		url: '/api/net/api/crm/partner/GetRollInOutByFPId',
		method: 'get',
		params
	})
}
export function AddFPInformations(data) {
	return request({
		url: '/api/net/api/crm/partner/AddFPInformations',
		method: 'post',
		data
	})
}
export function AddRollInOut(data) {
	return request({
		url: '/api/net/api/crm/partner/AddRollInOut',
		method: 'post',
		data
	})
}
export function UpdateFPInformations(data) {
	return request({
		url: '/api/net/api/crm/partner/UpdateFPInformations',
		method: 'put',
		data
	})
}
export function UpdateRollInOut(data) {
	return request({
		url: '/api/net/api/crm/partner/UpdateRollInOut',
		method: 'put',
		data
	})
}
export function DeleteFPInformations(data) {
	return request({
		url: '/api/net/api/crm/partner/DeleteFPInformations',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
export function DeleteRollInOut(data) {
	return request({
		url: '/api/net/api/crm/partner/DeleteRollInOut',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}

// 图审专业
export function getMajorPage(params) {
	return request({
		url: '/api/net/api/crm/Draw/GetMajorPage',
		method: 'get',
		params
	})
}

export function getMajorDetail(params) {
	return request({
		url: '/api/net/api/crm/Draw/GetMajor',
		method: 'get',
		params
	})
}

export function addMajor(data) {
	return request({
		url: '/api/net/api/crm/Draw/AddMajor',
		method: 'post',
		data
	})
}

export function updateMajor(data) {
	return request({
		url: '/api/net/api/crm/Draw/UpdateMajor',
		method: 'put',
		data
	})
}

export function deleteMajor(data) {
	return request({
		url: '/api/net/api/crm/Draw/DeleteMajor',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
