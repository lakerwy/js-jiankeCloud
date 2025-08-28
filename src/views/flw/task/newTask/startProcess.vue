<template>
	<!-- :maskClosable="userInfo.maskClosable" -->
	<xn-form-container
		title="发起流程"
		:width="drawerWidth"
		:visible="visible"
		:maskClosable="isLoding ? !isLoding : userInfo.maskClosable"
		:destroy-on-close="true"
		:bodyStyle="{ 'padding-top': '0px' }"
		@close="onClose"
	>
		<el-button
			style="position: absolute; top: 15px; right: 46px"
			id="btn-print"
			type="primary"
			class="el-icon-printer btn-print"
			v-print="'#printArea'"
		>
			打印
		</el-button>
		<a-tabs v-model:activeKey="activeKey">
			<a-tab-pane key="flowForm" tab="表单">
				<div>
					<snowy-form-build
						v-if="recordData.formType === 'DESIGN'"
						ref="formBuildRef"
						:value="jsonData"
						:config="formConfig"
					/>
					<component
						v-else-if="recordData.formType === 'DEFINE'"
						ref="customFormRef"
						:is="customFormsLayouts"
						:value="initiatorDataJson"
						:buttonInfo="buttonInfo"
						:rowData="rowData"
						v-bind="$attrs"
					/>

					<div v-else>
						<a-empty :image="Empty.PRESENTED_IMAGE_SIMPLE" description="流程表单类型不正确，请联系管理员重置流程。" />
					</div>
				</div>
				<div>
					<Initiator v-if="recordData.formType == 'DEFINE'" ref="initiatorRef" :propsData="nodeData"></Initiator>
				</div>
			</a-tab-pane>
			<a-tab-pane key="flowChart" tab="流程图">
				<flowChart v-model="modelDesignData" />
			</a-tab-pane>
		</a-tabs>
		<template #footer v-if="activeKey === 'flowForm'">
			<a-spin :spinning="buttonSpinning">
				<!-- <a-button style="margin-left: 8px" @click="toInfo()"> 查看数据 </a-button> -->
				<span v-for="button in buttonInfo" :key="button.key">
					<a-button
						style="margin-left: 8px"
						:type="button.type"
						:danger="button.type === 'danger'"
						@click="buttonClick(button.key)"
						v-if="button.value === 'SHOW'"
					>
						<template #icon>
							<component :is="button.icon" />
						</template>
						{{ button.label }}
					</a-button>
				</span>
			</a-spin>
		</template>
		<userPosSelector ref="userPosSelectorRef" @ok="userPosChange" />
	</xn-form-container>
</template>

<script setup name="newProcess">
	import { message, Empty } from 'ant-design-vue'
	import { nextTick } from 'vue'
	import tool from '@/utils/tool'
	import processMyApi from '@/api/flw/processMyApi'
	import taskApi from '@/api/flw/taskApi'
	import userCenterApi from '@/api/sys/userCenterApi'
	import FlowChart from '@/components/XnWorkflow/chart/index.vue'
	import UserPosSelector from './userPosSelector.vue'
	import workFlowUtils from '@/components/XnWorkflow/nodes/utils/index'
	import { loadComponent } from '@/components/XnWorkflow/customForm'
	import Initiator from './initiatorSelect.vue'
	import { isEmpty } from 'lodash-es'
	const customFormRef = ref()
	const isLoding = ref(null)
	const initiatorRef = ref()
	const customFormsLayouts = ref()
	const userInfo = ref(tool.data.get('USER_INFO'))
	const apiUrl = tool.data.get('SNOWY_SYS_BASE_CONFIG').SNOWY_SYS_API_URL + '/dev/file/uploadDynamicReturnUrl'
	const token = tool.data.get('TOKEN')
	const formConfig = ref({
		uploadFile: apiUrl, // 上传文件地址
		uploadImage: apiUrl, // 上传图片地址
		uploadFileName: '', // 上传文件name
		uploadImageName: '', // 上传图片name
		uploadFileData: { data: 223 }, // 上传文件额外参数
		uploadImageData: { data: 223 }, // 上传图片额外参数
		uploadFileHeaders: { token: token }, // 上传文件请求头部
		uploadImageHeaders: { token: token }, // 上传图片请求头部
		getOrgTree: (param) => {
			return taskApi.taskOrgTreeSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		},
		getUserPage: (param) => {
			return taskApi.taskUserSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		}
	})
	// 选中的tab
	const activeKey = ref('flowForm')
	const nodeData = ref()
	// 模型设计器的值
	const modelDesignData = ref({})
	const jsonData = ref([])
	const formBuildRef = ref()
	// 默认是关闭状态
	const visible = ref(false)
	const emit = defineEmits({ successful: null, startSuccess: null })

	// 职位选择ref定义
	const userPosSelectorRef = ref()
	const formData = ref({})
	const buttonInfo = ref()
	const buttonSpinning = ref(false)
	const recordData = ref()
	const buttonType = ref()
	const openType = ref()
	// json数据
	const initiatorDataJson = ref()
	// 自动获取宽度，默认获取浏览器的宽度的90%
	let drawerWidth = '1100'

	// 打开抽屉
	const rowData = ref()
	const onOpen = async (value, type, row, data) => {
		openType.value = type
		let record = { ...value }
		if (!record.processJson) {
			const ret = await processMyApi.processMyModelDetail({ id: record.id })
			record = { ...value, ...ret }
		}
		rowData.value = row
		recordData.value = record
		console.log('onOpen', recordData.value)
		modelDesignData.value = JSON.parse(record.processJson)
		const thisNode = JSON.parse(record.processJson).childNode.childNode
		nodeData.value = thisNode
		buttonInfo.value = thisNode.properties.buttonInfo
		if (record.formType === 'DESIGN') {
			if (thisNode.properties.fieldInfo.length === 0 || thisNode.properties.buttonInfo.length === 0) {
				message.warning('该节点按钮与字段配置不正确，请联系管理员')
				return
			}
			// 转换数据
			jsonData.value = workFlowUtils.convSettingsField(JSON.parse(record.formJson), thisNode.properties.fieldInfo)
			if (record.dataJson) {
				const formData = Object.values(JSON.parse(record.dataJson))[0]
				nextTick(() => {
					setTimeout(() => {
						// 设置表单参数
						formBuildRef.value.setData(formData)
					}, 200)
				})
			}
		} else if (record.formType === 'DEFINE') {
			if (thisNode.properties.buttonInfo.length === 0) {
				message.warning('该节点按钮配置不正确，请联系管理员')
				return
			}
			if (!thisNode.properties.formInfo) {
				message.warning('该节点未配置表单，请联系管理员')
				return
			}
			const startTaskForm = thisNode.properties.formInfo.find((f) => f.key === 'FORM_URL').value

			customFormsLayouts.value = loadComponent(startTaskForm)
			let tempValue = {}
			if (record.dataJson) {
				tempValue = JSON.parse(record.dataJson)
			}
			if (data) {
				tempValue = data
			}
			initiatorDataJson.value = tool.serializeOrDeserialize({ ...tempValue }, false)
		}
		visible.value = true
	}

	// 关闭抽屉
	const onClose = () => {
		initiatorDataJson.value = {}
		recordData.value = {}
		visible.value = false
		isLoding.value = null
		// 财务报销不显示打印按钮
		document.querySelector('#btn-print').style.display = 'block'
	}
	// 点击按钮
	const buttonClick = (key) => {
		buttonType.value = key
		tool.data.set('flowButtonType', key)
		getFormDataAndSubmit()
	}

	// 验证并提交数据
	const hasSubmited = ref(false)
	const getFormDataAndSubmit = () => {
		console.log('getFormDataAndSubmit', recordData.value)
		if (recordData.value.formType === 'DESIGN') {
			formBuildRef.value.getData().then((values) => {
				formData.value = tool.serializeOrDeserialize({ ...values })
				if (buttonType.value === 'SUBMIT') {
					loadPos()
				} else {
					saveDraft()
				}
			})
		} else {
			// 有些复杂流程需要异步验证，期间可以重复点击，手动禁用按钮

			buttonSpinning.value = true
			setTimeout(() => {
				if (!hasSubmited.value) {
					buttonSpinning.value = false
				}
			}, 2000)

			customFormRef.value.getData(buttonType.value === 'SAVE').then((values) => {
				buttonSpinning.value = false
				formData.value = tool.serializeOrDeserialize({ ...values })
				if (buttonType.value === 'SUBMIT') {
					loadPos()
				} else {
					saveDraft()
					tool.data.set('flowButtonType', '')
				}
			})
		}
	}
	// 加载职位信息，如果只有一个职位，那么我们不让弹窗直接选中
	const loadPos = () => {
		buttonSpinning.value = true
		userCenterApi
			.userLoginPositionInfo()
			.then((data) => {
				if (isEmpty(data)) {
					message.warning('发起失败：未获得职位信息！')
					return
				}
				if (data.length === 1) {
					// 拿到主职位信息，直接发起
					startProcess(data[0])
				} else {
					// 打开职位选择，让其选择以哪个职位发起
					userPosSelectorRef.value.onOpen(data)
				}
			})
			.finally(() => {})
	}
	// 保存草稿
	const saveDraft = () => {
		// 拼接JSON
		const param = {
			title: recordData.value.name,
			dataJson: JSON.stringify(formData.value)
		}
		if (openType.value === 'NEW') {
			param.modelId = recordData.value.id
		}
		// 草稿再保存
		if (openType.value === 'DRAFT') {
			param.modelId = recordData.value.modelId
			param.id = recordData.value.id
		}
		buttonSpinning.value = true
		processMyApi
			.processSaveDraft(param)
			.then(() => {
				if (openType.value === 'DRAFT') {
					// 如果是草稿打开的，我们给其一个回调让刷新去
					emit('successful')
				}
				onClose()
			})
			.finally(() => {
				buttonSpinning.value = false
			})
	}
	// 直接发起
	const startProcess = async (record) => {
		try {
			hasSubmited.value = true
			buttonSpinning.value = true
			isLoding.value = true
			// 这里开始就打loading，以免看着点下去没反应
			const userInfo = tool.data.get('USER_INFO')
			await initiatorRef.value.checkInitiatorSelectData()

			// 拼接JSON
			const param = {
				modelId: recordData.value.id,
				dataJson: JSON.stringify(formData.value),
				initiator: userInfo.id,
				initiatorName: userInfo.name,
				initiatorOrgId: record.orgId,
				initiatorOrgName: record.orgName,
				initiatorPositionId: record.positionId,
				initiatorPositionName: record.positionName,
				initiatorSelectData: JSON.stringify(initiatorRef.value.initiatorSelectData)
			}
			// 这里直接换成草稿中的模型id就行
			if (openType.value === 'DRAFT') {
				param.modelId = recordData.value.modelId
			}
			// 调用接口发起流程
			processMyApi
				.processStart(param)
				.then(async (value) => {
					if (customFormRef.value.hasOwnProperty('handelBusiness')) {
						// value 是发起历程后的回调值是流程id号
						await customFormRef.value.handelBusiness(value)
					}
					// 判断如果是草稿打开后发起，那么咱们给个请求删了这个草稿
					if (openType.value === 'DRAFT') {
						const deleteParam = [
							{
								id: recordData.value.id
							}
						]
						processMyApi.processDeleteDraft(deleteParam).then(() => {
							onClose()
							emit('successful')
						})
					} else {
						onClose()
					}
				})
				.finally(() => {
					buttonSpinning.value = false
					isLoding.value = null
					emit('startSuccess')
				})
		} catch (e) {
			buttonSpinning.value = false
		}
	}
	// 职位选择回调，这里回调后发起流程
	const userPosChange = (record) => {
		// 选好之后，他肯定只能选择一个职位，此时我们直接将其发起
		startProcess(record)
	}
	// 调用这个函数将子组件的一些数据和方法暴露出去
	defineExpose({
		onOpen
	})
</script>
