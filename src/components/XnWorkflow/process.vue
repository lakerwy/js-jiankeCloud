<template>
	<xn-form-container
		v-model:visible="drawer"
		:destroy-on-close="true"
		:title="modelTitle"
		:width="700"
		:bodyStyle="{ 'padding-top': '0px' }"
	>
		<a-form ref="noticeFormRef" :model="formData" layout="vertical">
			<a-tabs v-model:activeKey="activeKey">
				<a-tab-pane key="1" tab="人员配置" force-render>
					<Personnel v-model="form" :formVerify="formVerify" :alertShow="alertShow" />
				</a-tab-pane>
				<a-tab-pane key="2" tab="基础配置" force-render>
					<BasicConfig ref="basicConfigRef" v-model="form" :fieldInfoLis="fieldInfoLis" />
				</a-tab-pane>
				<a-tab-pane key="3" tab="通知配置" force-render>
					<InformConfig v-model="form" v-model:modelFormValue="formData" :fieldInfoLis="fieldInfoLis" />
				</a-tab-pane>
				<a-tab-pane key="4" tab="表单预设" force-render v-if="recordData.formType !== 'DESIGN'">
					<FormPresets ref="presetsRef" v-model="form" />
				</a-tab-pane>
				<a-tab-pane key="5" tab="执行监听" force-render>
					<prop-listener-info
						ref="propListenerInfoRef"
						:listenerValue="form.properties.executionListenerInfo"
						:defaultListenerList="executionListenerInfo"
						:listener-value-array="executionListenerArray"
						listener-type="global"
						:execution-listener-selector-for-custom-event-array="executionListenerSelectorForCustomEventArray"
					/>
				</a-tab-pane>
			</a-tabs>
		</a-form>

		<template #footer>
			<a-button type="primary" style="margin-right: 8px" @click="onFinish">保存</a-button>
			<a-button @click="drawer = false">取消</a-button>
		</template>
	</xn-form-container>
</template>

<script setup>
	import Personnel from './processCom/personnel.vue'
	import BasicConfig from './processCom/basicConfig.vue'
	import InformConfig from './processCom/informConfig.vue'
	import FormPresets from './processCom/formPresets.vue'
	import { cloneDeep, isEmpty } from 'lodash-es'
	import config from '@/components/XnWorkflow/nodes/config/config'
	import PropListenerInfo from '@/components/XnWorkflow/nodes/prop/propListenerInfo.vue'

	const props = defineProps({
		modelValue: { type: Object, default: () => {} }
	})
	const recordData = inject('recordData')
	const executionListenerArray = inject('executionListenerArray')
	const executionListenerSelectorForCustomEventArray = inject('executionListenerSelectorForCustomEventArray')
	const emit = defineEmits(['update:modelValue'])
	const executionListenerInfo = ref(cloneDeep(config.listener.processExecutionListenerInfo))
	const drawer = ref(false)
	const noticeFormRef = ref()
	const modelTitle = ref('全局属性')
	const activeKey = ref('1')
	const form = ref({})
	const formData = ref({})
	const fieldInfoLis = ref([])
	const formVerify = ref(false)
	const propListenerInfoRef = ref()

	const alertShow = computed(() => {
		return form.value.properties.participateInfo.length <= 0
	})
	watch(props, (newValue) => {
		if (newValue.modelValue) {
			emit('update:modelValue', newValue.modelValue)
		}
		if (!isEmpty(newValue.formFieldListValue)) {
			// 获取主表名称
			const parentTableName = JSON.parse(recordData.value.tableJson).filter((item) => item.tableType === 'parent')[0]
				.tableName
			// 监听到字段列表后，将其转至定义的变量中
			fieldInfoLis.value = []
			// 不仅表单中有字段，而且还要必须选择了主表
			if (newValue.formFieldListValue.length > 0) {
				const fieldLists = getListField(newValue.formFieldListValue)
				fieldLists.forEach((item) => {
					const obj = {}
					// 判断是否是选择了表，并且选择了字段
					if (item.selectTable && item.selectColumn) {
						// 判断是否是主表的字段，并且是必填项
						const requireds = item.rules[0].required
						if ((item.selectTable === parentTableName) & requireds) {
							obj.label = item.label
							obj.value = item.model
							fieldInfoLis.value.push(obj)
						}
					}
				})
			}
		}
	})
	const showDrawer = () => {
		form.value = {}
		form.value = cloneDeep(props.modelValue)
		formData.value = form.value.properties.configInfo
		drawer.value = true
		// 制作默认的摘要字段
		makeAbstractTemp()
	}
	// 制作默认显示的摘要信息
	const makeAbstractTemp = () => {
		let temp = form.value.properties.configInfo.processAbstractTemplate
		if (temp === '') {
			if (fieldInfoLis.value.length > 0) {
				let fieldInfoTemp = ''
				for (let a = 0; a < fieldInfoLis.value.length; a++) {
					// 最多3个摘要，按顺序而来
					if (a < 3) {
						const str = fieldInfoLis.value[a].label + ':' + fieldInfoLis.value[a].value
						if (a === 3 - 1 || a === fieldInfoLis.value.length - 1) {
							fieldInfoTemp = fieldInfoTemp + str
						} else {
							fieldInfoTemp = fieldInfoTemp + str + ','
						}
					}
				}
				temp = fieldInfoTemp
			}
		}
	}
	const basicConfigRef = ref(null)
	const presetsRef = ref(null)
	const onFinish = () => {
		basicConfigRef.value.formValidate()
		if (recordData.value.formType !== 'DESIGN') {
			presetsRef.value.formValidate()
		}
		// 校验表单的正确性
		noticeFormRef.value
			.validate()
			.then((values) => {
				if (form.value.id === '') {
					form.value.id = tool.snowyUuid()
				}
				// 获取输入的监听
				form.value.properties.executionListenerInfo = propListenerInfoRef.value.selectedListenerList()
				form.value.dataLegal = true
				form.value.properties.configInfo = values
				emit('update:modelValue', form.value)
				drawer.value = false
			})
			.catch((info) => {
				formVerify.value = true
				setTimeout((e) => {
					formVerify.value = false
				}, 2000)
			})
	}
	const getListField = (data) => {
		let result = []
		// 递归遍历控件树
		const traverse = (array) => {
			array.forEach((element) => {
				if (element.type === 'grid' || element.type === 'tabs') {
					// 栅格布局 and 标签页
					element.columns.forEach((item) => {
						traverse(item.list)
					})
				} else if (element.type === 'card') {
					// 卡片布局 and  动态表格
					traverse(element.list)
				} else if (element.type === 'table') {
					// 表格布局
					element.trs.forEach((item) => {
						item.tds.forEach((val) => {
							traverse(val.list)
						})
					})
				} else {
					const type = element.type
					// 排除一些
					if ((type !== 'alert') & (type !== 'text') & (type !== 'divider') & (type !== 'batch') & (type !== 'html')) {
						result.push(element)
					}
				}
			})
		}
		traverse(data)
		return result
	}
	// 抛出钩子
	defineExpose({
		showDrawer
	})
</script>
<style lang="scss" scoped>
	:deep() .ant-input-number-input {
		text-align: center;
	}
</style>
