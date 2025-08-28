import { baseRequest } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/car/vehicle/${url}`, ...arg)
const requestOilCards = (url, ...arg) => baseRequest(`/api/bizapp/biz/car/oilCards/${url}`, ...arg)
export default {
	page(data) {
		return request('getVehicleInformationPageList', data, 'get')
	},
	allList(data) {
		return request('getVehicleInformationList', data, 'get')
	},
	OilCardsList(data) {
		return requestOilCards('getOilCardsList', data, 'get')
	},
	add(data) {
		return request('addVehicleInformation', data, 'post')
	},
	edit(data) {
		return request('updateVehicleInformation', data, 'post')
	},
	delete(data) {
		return request('deleteVehicleInformation', data)
	}
}
