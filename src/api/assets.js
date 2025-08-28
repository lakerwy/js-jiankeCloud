import request from '@/utils/requestWebapp'
import qs from 'qs'
// 固定资产

export function GetEquipmentsPage(params) {
	return request({
		url: '/api/net/api/crm/Equipments/GetEquipmentsPage',
		method: 'get',
		serialize: (params) => {
			return qs.stringify(params, { indices: false })
		},
		params
	})
}
export function GetEquipmentTransPage(params) {
	return request({
		url: '/api/net/api/crm/Equipments/GetEquipmentTransPage',
		method: 'get',
		params
	})
}
export function GetEquipments(params) {
	return request({
		url: '/api/net/api/crm/Equipments/GetEquipments',
		method: 'get',
		params
	})
}
export function AddEquipments(data) {
	return request({
		url: '/api/net/api/crm/Equipments/AddEquipments',
		method: 'post',
		data
	})
}
export function AddEquipmentTrans(data) {
	return request({
		url: '/api/net/api/crm/Equipments/AddEquipmentTrans',
		method: 'post',
		data
	})
}
export function UpdateEquipments(data) {
	return request({
		url: '/api/net/api/crm/Equipments/UpdateEquipments',
		method: 'put',
		data
	})
}
export function DeleteEquipments(data) {
	return request({
		url: '/api/net/api/crm/Equipments/DeleteEquipments',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
export function DeleteEquipmentTrans(data) {
	return request({
		url: '/api/net/api/crm/Equipments/DeleteEquipmentTrans',
		method: 'delete',
		headers: { 'content-type': 'application/json' },
		data
	})
}
