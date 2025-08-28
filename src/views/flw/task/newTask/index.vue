<template>
	<a-card :bordered="false" :loading="cardLoading">
		<div>
			<a-collapse v-model:activeKey="activeKey" ghost expandIconPosition="right" :bordered="true">
				<a-collapse-panel
					style="margin-top: -15px"
					v-for="item in modelCategory"
					:key="item.dictValue"
					v-show="myModelList.filter((m) => m.category === item.dictValue).length > 0"
				>
					<template #header>
						<span style="font-weight: 700">{{ item.name }}</span>
						<span style="color: #71797d; margin-left: 5px">
							（{{ myModelList.filter((m) => m.category === item.dictValue).length }}）
						</span>
					</template>
					<a-row :gutter="10">
						<a-col :span="4" v-for="model in myModelList.filter((m) => m.category === item.dictValue)">
							<process-card
								style="margin-top: -10px; margin-bottom: 10px"
								:color="model.color"
								:label="model.name"
								:icon="model.icon"
								@click="startProcessRef.onOpen(model, 'NEW')"
							/>
						</a-col>
					</a-row>
				</a-collapse-panel>
			</a-collapse>
			<div v-if="activeKey.length === 0">
				<a-empty :image="Empty.PRESENTED_IMAGE_SIMPLE" />
			</div>
		</div>
	</a-card>
	<startProcess ref="startProcessRef" @successful="table.refresh(true)" />
</template>

<script setup name="flwNewTask">
	import zichanApi from '@/api/xingz/zichanApi'
	import processMyApi from '@/api/flw/processMyApi'
	import ProcessCard from '../../process/processCard.vue'
	import StartProcess from './startProcess.vue'
	import { Empty } from 'ant-design-vue'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import _ from 'lodash'
	const cardLoading = ref(true)
	const cardActiveKey = ref('newProcessTask')
	// 默认展开的
	const activeKey = ref([])
	// 我的流程列表
	const myModelList = ref([])
	const startProcessRef = ref()
	const table = ref()

	// 流程分类的字典
	const modelCategory = tool.dictTypeList('MODEL_CATEGORY')
	processMyApi.processMyModelList({ modelShowStatus: 'ENABLE' }).then((data) => {
		cardLoading.value = false
		myModelList.value = data

		// ![
		// 	'1680830209430962177',
		// 	'1680830209430962178',
		// 	'1674588959370481665', // 旧的校审
		// 	'1735501283990704129', // 新的校审，分公司审核
		// 	'1674592452277293057',
		// 	'1687345840037376001',
		// 	'1696403659076218881',
		// 	'1703610689997307905', // 员工绩效目标填写
		// 	'1703612253067608065', // 员工绩效目标评分
		// 	'1808795593437949953', // 员工绩效目标评分
		// 	'1720333168217747458', // 旧的 - 拨付款计划单
		// 	'1720334175714734082', // 旧的 - 拨付款结算单
		// 	'1720334763726794753' // 旧的 - 拨付款申请单
		// ].includes(v.id)

		// myModelList.value = data
		// 加入展开的
		if (data.length > 0) {
			data.forEach((item) => {
				activeKey.value.push(item.category)
			})
		}
	})

	// 获取资产列表
	const baseUrl = import.meta.env.VITE_API_BASEURL
	const zichanList = ref([])
	onBeforeMount(async () => {
		const ret = await zichanApi.pageAssetManage({})
		if (ret.code == 200) {
			zichanList.value = ret.data.records.map((item) => {
				let fileidsArray = item.assetFileIds ? item.assetFileIds.split(';') : []
				fileidsArray = _.compact(fileidsArray)

				item.urlArray = fileidsArray.map((ele) => {
					if (moment(item.createTime).format('YYYYMMDD') > 20240501) {
						return `${baseUrl}/api/webapp/pan/file/downloadFile?fileIds=${ele}`
					} else {
						return `${baseUrl}/api/webapp/dev/file/download?id=${ele}`
					}
				})

				item.url = item.urlArray[0]
				return item
			})

			tool.data.set('zichanList', zichanList.value)
		}
	})
</script>
<style scoped>
	.ant-col {
		min-width: 120px;
	}
</style>
