import request from '@/utils/requestWebapp'
import qs from 'qs'
// 电子名片
export function getCardByUserid(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/getEcardByUserId',
		method: 'get',
		params: data
	})
}

// 新增
export function addEcards(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/addEcards',
		method: 'post',
		data: data
	})
}

// 列表
export function getEcardsList(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/getEcardsPageList',
		method: 'get',
		paramsSerializer: {
			serialize: function (params) {
				return qs.stringify(params, { arrayFormat: 'repeat' })
			}
		},
		params: data
	})
}

// 详情 cardid
export function getEcardByCardid(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/getEcardByCardId',
		method: 'get',
		params: data
	})
}

// 更新
export function updateEcards(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/updateEcards',
		method: 'post',
		data: data
	})
}

// 删除电子名片
export function deleteEcards(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/deleteEcards',
		method: 'POST',
		data: data
	})
}

// 解绑电子名片
// export function unbindEcardOpenid(data) {
// 	return request({
// 		// url: '/api/net/api/sys/user/UnBindUserEcardOpenId',
// 		url: '/api/net/api/sys/user/UnBindUserEcardOpenId',
// 		method: 'put',
// 		params: data
// 	})
// }

export function unBindEcardX(data) {
	return request({
		url: '/api/webapp/sys/third/unBindECard',
		method: 'post',
		data: data
	})
}

// 资质图片修改
export function imagePage(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/image/page',
		method: 'get',
		params: data
	})
}

export function imageAdd(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/image/add',
		method: 'post',
		data: data
	})
}

export function imageEdit(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/image/edit',
		method: 'post',
		data: data
	})
}

export function imageDelete(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/image/delete',
		method: 'post',
		data: data
	})
}

// 电子名片二维码
export function createQRCode(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/createQRCode',
		method: 'post',
		data: data
	})
}

export function qrCodePage(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/qrCode/page',
		method: 'get',
		params: data
	})
}

export function qrCodeEdit(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/qrCode/edit',
		method: 'post',
		data: data
	})
}

export function qrCodeDetail(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/qrCode/detail',
		method: 'post',
		data: data
	})
}

export function qrCodeDelete(data) {
	return request({
		url: '/api/bizapp/biz/applet/eCard/qrCode/delete',
		method: 'post',
		data: data
	})
}
