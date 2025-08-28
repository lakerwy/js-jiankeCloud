import request from '@/utils/requestWebapp'
import { method } from 'lodash'
import qs from 'qs'

class cadHttp {
	static getProjectPage(data) {
		return request({
			url:
				'/api/net/api/AutocadService/project/for-back-stage/' +
				`?MaxResultCount=${data.size}&SkipCount=${Number((data.current - 1) * data.size)}&ProjectName=${
					data.ProjectName
				}&Enum=${data.enum}`,
			method: 'get'
		})
	}
	static getProjectDetail(id) {
		return request({
			url: '/api/net/api/AutocadService/project/project-for-back-stage/' + id,
			method: 'get'
		})
	}
	static addProject(data) {
		return request({
			url: '/api/net/api/AutocadService/project/project-for-back-stage/',
			method: 'post',
			data
		})
	}
	static editProject(data) {
		return request({
			url: '/api/net/api/AutocadService/project/project-for-back-stage/' + data.id,
			method: 'put',
			data
		})
	}
	static deleteProject(id) {
		return request({
			url: '/api/net/api/AutocadService/project/project-for-back-stage/' + id,
			method: 'delete'
		})
	}
	static getStages(data) {
		return request({
			url: `/api/net/api/AutocadService/project-stage/project-detailes-for-rooting-for-back-stage/${data.projectId}`,
			method: 'get'
		})
	}
	static addProjectSubitem(data) {
		return request({
			url: `/api/net/api/AutocadService/project-stage/sub-item-for-back-stage/${data.projectStageId}`,
			method: 'post',
			data
		})
	}

	static addProjectStage(data) {
		return request({
			url: `/api/net/api/AutocadService/project-stage/project-stage-for-back-stage`,
			method: 'post',
			data
		})
	}
	static getUser() {
		return request({
			url: `/api/net/api/AutocadService/user/for-back-stage`,
			method: 'get'
		})
	}
	static deleteSubitem(data) {
		return request({
			url: `/api/net/api/AutocadService/project-stage/sub-item-for-back-stage/?projectStageId=${data.parentId}&subitemId=${data.id}`,
			method: 'delete'
		})
	}
	static deleteStage(id) {
		return request({
			url: `/api/net/api/AutocadService/project-stage/project-stage-for-back-stage/${id}`,
			method: 'delete'
		})
	}
	static deleteProfession(id) {
		return request({
			url: `/api/net/api/AutocadService/profession/profession-for-back-stage/${id}`,
			method: 'delete'
		})
	}
	static addProfession(data) {
		return request({
			url: `/api/net/api/AutocadService/profession/profession-for-back-stage`,
			method: 'post',
			data
		})
	}
	static getUsers(data) {
		return request({
			url: `/api/net/api/AutocadService/project-stage/project-stage-and-user-info-by-project-stage-id-for-back-stage/?projectStageId=${data.projectStageId}&subItemId=${data.subItemId}&professionId=${data.professionId}`,
			method: 'get'
		})
	}
	static addusers(data, professionId) {
		return request({
			url: `/api/net/api/AutocadService/user/users-for-back-stage/${professionId}`,
			method: 'post',
			data
		})
	}
	static deleteUser(userId, professionId) {
		return request({
			url: `/api/net/api/AutocadService/user/user-from-proession-for-back-stage?userId=${userId}&professionId=${professionId}`,
			method: 'delete'
		})
	}

	static editProjectManager(projectId, managerId) {
		return request({
			url: `/api/net/api/AutocadService/project/project-manager-for-back-stage?managerId=${managerId}&projectId=${projectId}`,
			method: 'put'
		})
	}
	static editProfessionManager(professionId, managerId) {
		return request({
			url: `/api/net/api/AutocadService/profession/profession-manager-for-back-stage?professionId=${professionId}&professionManagerId=${managerId}`,
			method: 'put'
		})
	}
	static editManager(data, userId) {
		return request({
			url: `/api/net/api/AutocadService/user/user-roles-for-back-stage/${userId}`,
			method: 'put',
			data
		})
	}
}
export { cadHttp }
