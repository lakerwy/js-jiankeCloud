import request from '@/utils/requestWebapp'
import qs from 'qs'

// 文章管理分页
export function getCmsArticlePage(params) {
	return request({
		url: '/api/bizapp/biz/cms/article/page',
		method: 'get',
		params
	})
}

export function getCmsArticleListpage(params) {
	return request({
		url: '/api/bizapp/biz/cms/article/listPage',
		method: 'get',
		paramsSerializer: {
			serialize: function (params) {
				return qs.stringify(params, { arrayFormat: 'repeat' })
			}
		},
		params
	})
}

export function getCmsArticleDetail(params) {
	return request({
		url: '/api/bizapp/biz/cms/article/detail',
		method: 'get',
		params
	})
}

export function addCmsArticle(data) {
	return request({
		url: '/api/bizapp/biz/cms/article/add',
		method: 'post',
		data
	})
}

export function editCmsArticle(data) {
	return request({
		url: '/api/bizapp/biz/cms/article/edit',
		method: 'post',
		data
	})
}

export function deleteCmsArticle(data) {
	return request({
		url: '/api/bizapp/biz/cms/article/delete',
		method: 'post',
		data
	})
}

// 置顶
export function articleTop(data) {
	return request({
		url: '/api/bizapp/biz/cms/article/top',
		method: 'post',
		data
	})
}

// 上架|下架
export function articleShelf(data) {
	return request({
		url: '/api/bizapp/biz/cms/article/shelf',
		method: 'post',
		data
	})
}

export function articleClick(data) {
	return request({
		url: '/api/bizapp/biz/cms/article/click',
		method: 'post',
		data
	})
}
