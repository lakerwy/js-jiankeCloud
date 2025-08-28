import { baseRequest } from '@/utils/requestWebapp'
import { baseRequest as downRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/webapp/sys/assetManage/${url}`, ...arg)
const requestDownload = (url, ...arg) => downRequest(`/api/webapp/sys/assetManage/${url}`, ...arg)
const requestFlow = (url, ...arg) => baseRequest(`/api/webapp/sys/assetManageFlow/${url}`, ...arg)

// 会议预约
export default {
	// 资产表分页
	pageAssetManage(data) {
		return request('pageAssetManage', data, 'get')
	},
	addAssetManage(data) {
		return request('addAssetManage', data, 'post')
	},
	editAssetManage(data) {
		return request('editAssetManage', data, 'post')
	},
	deleteAssetManage(data) {
		return request('deleteAssetManage', data, 'post')
	},
	detailAssetManage(data) {
		return request('detailAssetManage', data, 'get')
	},
	downloadAsset(data) {
		return requestDownload('downloadAsset', data, 'get', {
			responseType: 'blob'
		})
	},

	// 申请表分页
	page(data) {
		return requestFlow('page', data, 'get')
	},
	add(data) {
		return requestFlow('add', data, 'post')
	},

	edit(data) {
		return requestFlow('edit', data, 'post')
	},
	delete(data) {
		return requestFlow('delete', data, 'post')
	},
	detail(data) {
		return requestFlow('detail', data, 'get')
	}
}
