// 财务管理
import request from '@/utils/requestWebapp'
import qs from 'qs'
// 合同收款
export function GetContractRRPage(params) {
	return request({
		url: '/api/net/api/crm/Finance/GetContractRRPage',
		method: 'get',
		serialize: (params) => {
			return qs.stringify(params, { indices: false })
		},
		params
	})
}
export function GetContractRR(params) {
	return request({
		url: '/api/net/api/crm/Finance/GetContractRR',
		method: 'get',
		params
	})
}
export function AddContractRR(data) {
	return request({
		url: '/api/net/api/crm/Finance/AddContractRR',
		method: 'post',
		data
	})
}
export function UpdateContractRR(data) {
	return request({
		url: '/api/net/api/crm/Finance/UpdateContractRR',
		method: 'put',
		data
	})
}

export function DeleteContractRR(data) {
	return request({
		url: '/api/net/api/crm/Finance/DeleteContractRR',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
// 开票登记
export function GetInvoiceRegisterPage(params) {
	return request({
		url: '/api/net/api/crm/Finance/GetInvoiceRegisterPage',
		method: 'get',
		serialize: (params) => {
			return qs.stringify(params, { indices: false })
		},
		params
	})
}
export function GetInvoiceRegister(params) {
	return request({
		url: '/api/net/api/crm/Finance/GetInvoiceRegister',
		method: 'get',
		params
	})
}
export function AddInvoiceRegister(data) {
	return request({
		url: '/api/net/api/crm/Finance/AddInvoiceRegister',
		method: 'post',
		data
	})
}
export function UpdateInvoiceRegister(data) {
	return request({
		url: '/api/net/api/crm/Finance/UpdateInvoiceRegister',
		method: 'put',
		data
	})
}

export function DeleteInvoiceRegister(data) {
	return request({
		url: '/api/net/api/crm/Finance/DeleteInvoiceRegister',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
// 备忘录登记
export function GetNotesPage(params) {
	return request({
		url: '/api/net/api/crm/Finance/GetNotesPage',
		method: 'get',
		serialize: (params) => {
			return qs.stringify(params, { indices: false })
		},
		params
	})
}
export function GetNotes(params) {
	return request({
		url: '/api/net/api/crm/Finance/GetNotes',
		method: 'get',
		params
	})
}
export function AddNotes(data) {
	return request({
		url: '/api/net/api/crm/Finance/AddNotes',
		method: 'post',
		data
	})
}
export function UpdateNotes(data) {
	return request({
		url: '/api/net/api/crm/Finance/UpdateNotes',
		method: 'put',
		data
	})
}

export function DeleteNotes(data) {
	return request({
		url: '/api/net/api/crm/Finance/DeleteNotes',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
