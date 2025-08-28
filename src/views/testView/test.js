export default {
	id: 'xne749af-5ff0-42d3-95f3-776f12e927a9',
	type: 'process',
	title: '信息报备',
	childNode: {
		id: 'xn0b7a3a-6e4d-423a-b739-ffbbe5df5bfb',
		type: 'startEvent',
		title: '开始',
		childNode: {
			id: 'xncfe8bf-d1d0-457f-845c-2c6ac84c01bf',
			type: 'startTask',
			title: '请假填写',
			childNode: {
				id: 'xn8b68c6-6eef-4940-921c-38b28467b0ca',
				title: '主管审批',
				type: 'userTask',
				dataLegal: true,
				properties: {
					configInfo: {},
					conditionInfo: [],
					participateInfo: [
						{
							key: 'CUSTOM',
							label: '发起人自选',
							value: '发起人自选:${CUSTOM}',
							extJson: {
								selectMode: 'single',
								selectType: 'user'
							}
						}
					],

					fieldInfo: [],
					commentList: [],
					formInfo: [
						{
							key: 'FORM_URL',
							label: 'PC端表单组件',
							value: 'infoReporting/info-create'
						},
						{
							key: 'MOBILE_FORM_URL',
							label: '移动端表单组件',
							value: 'infoReporting/info-create'
						}
					],
					executionListenerInfo: [],
					taskListenerInfo: []
				},
				childNode: {
					id: 'xn26f39f-69b8-45c9-b714-b009be8af248',
					title: '条件路由',
					type: 'exclusiveGateway',
					dataLegal: true,
					properties: {
						configInfo: {},
						conditionInfo: [],
						participateInfo: [],
						buttonInfo: [],
						fieldInfo: [],
						commentList: [],
						formInfo: [],
						executionListenerInfo: [],
						taskListenerInfo: []
					},
					childNode: {
						id: 'xn0f0ec1-0b52-4936-b992-8076eab2d89a',
						title: '并行路由',
						type: 'parallelGateway',
						dataLegal: true,
						properties: {
							configInfo: {},
							conditionInfo: [],
							participateInfo: [],
							buttonInfo: [],
							fieldInfo: [],
							commentList: [],
							formInfo: [],
							executionListenerInfo: [],
							taskListenerInfo: []
						},
						childNode: {
							id: 'xnd74714-5c71-43e6-9acf-978a86e7ea5b',
							title: '抄送人',
							type: 'serviceTask',
							dataLegal: true,
							properties: {
								configInfo: {},
								conditionInfo: [],
								participateInfo: [
									{
										key: 'USER',
										label: '卢开明',
										value: '1666651366106902530',
										extJson: ''
									}
								],
								buttonInfo: [],
								fieldInfo: [],
								commentList: [],
								formInfo: [],
								executionListenerInfo: [],
								taskListenerInfo: []
							},
							childNode: {},
							conditionNodeList: []
						},
						conditionNodeList: [
							{
								id: 'xn01e71a-b322-4fdd-b73e-35c13e1596bb',
								title: '审批人1',
								type: 'userTask',
								dataLegal: true,
								properties: {
									configInfo: {
										userTaskType: 'ARTIFICIAL',
										userTaskRejectType: 'TO_START',
										userTaskMulApproveType: 'SEQUENTIAL',
										userTaskEmptyApproveType: 'AUTO_COMPLETE',
										userTaskEmptyApproveUser: '',
										userTaskEmptyApproveUserArray: [],
										userTaskTwiceNode: '',
										userTaskAssignedNode: ''
									},
									conditionInfo: [],
									participateInfo: [
										{
											key: 'CUSTOM',
											label: '发起人自选',
											value: '发起人自选:${CUSTOM}',
											extJson: {
												selectMode: 'single',
												selectType: 'user'
											}
										}
									],

									fieldInfo: [],
									commentList: [],
									formInfo: [
										{
											key: 'FORM_URL',
											label: 'PC端表单组件',
											value: 'infoReporting/info-create'
										},
										{
											key: 'MOBILE_FORM_URL',
											label: '移动端表单组件',
											value: 'infoReporting/info-create'
										}
									],
									executionListenerInfo: [],
									taskListenerInfo: []
								},
								childNode: {},
								conditionNodeList: []
							},
							{
								id: 'xnf52258-0af9-4370-bc41-5b8896002732',
								title: '审批人2',
								type: 'userTask',
								dataLegal: true,
								properties: {
									configInfo: {
										userTaskType: 'ARTIFICIAL',
										userTaskRejectType: 'TO_START',
										userTaskMulApproveType: 'SEQUENTIAL',
										userTaskEmptyApproveType: 'AUTO_COMPLETE',
										userTaskEmptyApproveUser: '',
										userTaskEmptyApproveUserArray: [],
										userTaskTwiceNode: '',
										userTaskAssignedNode: ''
									},
									conditionInfo: [],
									participateInfo: [
										{
											key: 'CUSTOM',
											label: '发起人自选',
											value: '发起人自选:${CUSTOM}',
											extJson: {
												selectMode: 'single',
												selectType: 'user'
											}
										}
									],

									fieldInfo: [],
									commentList: [],
									formInfo: [
										{
											key: 'FORM_URL',
											label: 'PC端表单组件',
											value: 'infoReporting/info-create'
										},
										{
											key: 'MOBILE_FORM_URL',
											label: '移动端表单组件',
											value: 'infoReporting/info-create'
										}
									],
									executionListenerInfo: [],
									taskListenerInfo: []
								},
								childNode: {},
								conditionNodeList: []
							}
						]
					},
					conditionNodeList: [
						{
							id: 'xn254156-a3a1-444d-8f19-2ff053caec9a',
							title: '条件1',
							type: 'sequenceFlow',
							dataLegal: true,
							properties: {
								configInfo: {
									priorityLevel: 1
								},
								conditionInfo: [
									[
										{
											label: '客户名称',
											key: '',
											operator: '==',
											value: '1',
											field: 'customerName'
										}
									]
								],
								participateInfo: [],
								buttonInfo: [],
								fieldInfo: [],
								commentList: [],
								formInfo: [],
								executionListenerInfo: [],
								taskListenerInfo: []
							},
							childNode: {
								id: 'xnabfd0a-9b40-4b4d-80fb-887d859be7ac',
								title: '条件1-审核人',
								type: 'userTask',
								dataLegal: true,
								properties: {
									configInfo: {
										userTaskType: 'ARTIFICIAL',
										userTaskRejectType: 'TO_START',
										userTaskMulApproveType: 'SEQUENTIAL',
										userTaskEmptyApproveType: 'AUTO_COMPLETE',
										userTaskEmptyApproveUser: '',
										userTaskEmptyApproveUserArray: [],
										userTaskTwiceNode: '',
										userTaskAssignedNode: ''
									},
									conditionInfo: [],
									participateInfo: [
										{
											key: 'CUSTOM',
											label: '发起人自选',
											value: '发起人自选:${CUSTOM}',
											extJson: {
												selectMode: 'multiple'
											}
										}
									],
									buttonInfo: [],
									fieldInfo: [],
									commentList: [],
									formInfo: [],
									executionListenerInfo: [],
									taskListenerInfo: []
								},
								childNode: {
									id: 'xn8d7fde-b511-44e2-bf5b-62d6d6d1ceda',
									title: '审核人',
									type: 'userTask',
									dataLegal: true,
									properties: {
										configInfo: {},
										conditionInfo: [],
										participateInfo: [
											{
												key: 'USER',
												label: '皮春蕾',
												value: '1693811278963863553',
												extJson: ''
											}
										],
										buttonInfo: [],
										fieldInfo: [],
										commentList: [],
										formInfo: [],
										executionListenerInfo: [],
										taskListenerInfo: []
									},
									childNode: {},
									conditionNodeList: []
								},
								conditionNodeList: []
							},
							conditionNodeList: []
						},
						{
							id: 'xn4ee30e-243e-4564-a718-12e8c810cf53',
							title: '条件2',
							type: 'sequenceFlow',
							dataLegal: true,
							properties: {
								configInfo: {
									priorityLevel: 2
								}
							},
							childNode: {
								id: 'xnee7e90-b91f-49b5-9ebc-f5d116c0b3f2',
								title: '条件2-审核人',
								type: 'userTask',
								dataLegal: true,
								properties: {
									configInfo: {
										userTaskType: 'ARTIFICIAL',
										userTaskRejectType: 'TO_START',
										userTaskMulApproveType: 'SEQUENTIAL',
										userTaskEmptyApproveType: 'AUTO_COMPLETE',
										userTaskEmptyApproveUser: '',
										userTaskEmptyApproveUserArray: [],
										userTaskTwiceNode: '',
										userTaskAssignedNode: ''
									},
									conditionInfo: [],
									participateInfo: [
										{
											key: 'CUSTOM',
											label: '发起人自选',
											value: '发起人自选:${CUSTOM}',
											extJson: {
												selectMode: 'single',
												selectType: 'user'
											}
										}
									],
									buttonInfo: [],
									fieldInfo: [],
									commentList: [],
									formInfo: [],
									executionListenerInfo: [],
									taskListenerInfo: []
								},
								childNode: {},
								conditionNodeList: []
							},
							conditionNodeList: []
						}
					]
				},
				conditionNodeList: []
			},
			conditionNodeList: [],
			properties: {
				configInfo: {},
				conditionInfo: [],
				participateInfo: [],
				buttonInfo: [],
				fieldInfo: [],
				commentList: [],
				formInfo: [],
				executionListenerInfo: [],
				taskListenerInfo: []
			},
			dataLegal: true
		},
		conditionNodeList: [],
		properties: {
			configInfo: {},
			conditionInfo: [],
			participateInfo: [],
			buttonInfo: [],
			fieldInfo: [],
			commentList: [],
			formInfo: [],
			executionListenerInfo: [],
			taskListenerInfo: []
		},
		dataLegal: true
	},
	conditionNodeList: [],

	dataLegal: true,
	boxRef: {}
}
