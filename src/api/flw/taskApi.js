import { baseRequest } from '@/utils/request'
import { baseRequest as requestWeb } from '@/utils/requestWebapp'

const request = (url, ...arg) => baseRequest(`/api/flwapp/flw/task/${url}`, ...arg)
const requestFlw = (url, ...arg) => requestWeb(`/api/flwapp/flw/task/${url}`, ...arg)
/**
 * 待办任务
 *
 * @author yubaoshan
 * @date 2022-09-22 22:33:20
 */
export default {
	// 获取待办任务分页
	taskTodoPage(data) {
		return request('todoPage', data, 'get')
	},
	// 获取已办任务分页
	taskDonePage(data) {
		return request('donePage', data, 'get')
	},
	// 调整申请
	taskAdjust(data) {
		return request('adjust', data)
	},
	// 审批保存
	taskSave(data) {
		return request('save', data)
	},
	// 审批同意
	taskPass(data) {
		return request('pass', data)
	},
	// 审批拒绝
	taskReject(data) {
		return request('reject', data)
	},
	// 审批退回
	taskBack(data) {
		return request('back', data)
	},
	// 任务转办
	taskTurn(data) {
		return request('turn', data)
	},
	// 审批跳转
	taskJump(data) {
		return request('jump', data)
	},
	// 任务加签
	taskAddSign(data) {
		return request('addSign', data)
	},
	// 任务详情
	taskDetail(data) {
		return request('detail', data, 'get')
	},
	// 获取可驳回节点列表
	taskGetCanBackNodeInfoList(data) {
		return request('getCanBackNodeInfoList', data, 'get')
	},
	// 获取可跳转节点列表
	taskGetCanJumpNodeInfoList(data) {
		return request('getCanJumpNodeInfoList', data, 'get')
	},
	// 获取组织树选择器
	taskOrgTreeSelector(data) {
		return request('orgTreeSelector', data, 'get')
	},
	// 获取用户选择器
	taskUserSelector(data) {
		return request('userSelector', data, 'get')
	},
	// 添加评论
	addComment(data) {
		return request('addComment', data, 'post')
	},
	//添加评论--通知指定人
	getTaskAuditors(data) {
		return request('getTaskAuditors', data, 'get')
	},
	// 删除评论
	deleteComment(data) {
		return requestFlw('deleteComment', data, 'post', {
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded'
			}
		})
	},
	// 获取被移交人所有涉及到的流程
	getTransferTasks(data) {
		return request('getTransferTasks', data, 'get')
	},
	// 移交任务
	transferTasks(data) {
		return request('transferTasks', data, 'post')
	},
	// 新增快捷评论输入
	addCommentInput(data) {
		return request('addCommentInput', data, 'post')
	},
	// 获取快捷评论输入列表
	getCommentInput(data) {
		return request('getCommentInput', data, 'get')
	},
	// 催办
	urge(data) {
		return requestFlw('urge', data, 'post')
	},
	// 获取后续节点信息
	getNextNodeInfo(data) {
		return request('getNextNodeInfo', data, 'post')
	}
}
