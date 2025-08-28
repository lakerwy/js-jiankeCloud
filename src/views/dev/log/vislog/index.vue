<template>
	<el-row :gutter="10" class="mb-2">
		<el-col :span="16">
			<el-card :bordered="false" title="周统计">
				<lineChart ref="lineChartRef" />
			</el-card>
		</el-col>
		<el-col :span="8">
			<el-card :bordered="false" title="总比例">
				<pieChart ref="pieChartRef" />
			</el-card>
		</el-col>
	</el-row>

	<s-table ref="table" :columns="columns" :data="loadData" bordered :row-key="(record) => record.id">
		<template #operator class="table-operator">
			<el-form ref="formRef" name="advanced_search" class="ant-advanced-search-form">
				<el-space>
					<el-radio-group v-model="visLogType" type="primary">
						<el-radio-button label="登录日志" value="LOGIN" @click="visLogTypeClock('LOGIN')" />
						<el-radio-button label="登出日志" value="LOGOUT" @click="visLogTypeClock('LOGOUT')" />
					</el-radio-group>
					<el-input
						v-model="searchFormState.searchKey"
						placeholder="请输入名称关键字"
						enter-button
						clearable
						@input="onSearch"
					/>

					<el-popconfirm title="确定清空登录登出日志吗？" @confirm="deleteBatchVisLog()">
						<template #reference><el-button type="danger"> 清空 </el-button></template>
					</el-popconfirm>
				</el-space>
			</el-form>
		</template>
		<template #bodyCell="{ column, record }">
			<template v-if="column.dataIndex === 'action'">
				<el-link :underline="false" type="primary" @click="detailRef.onOpen(record)">详情</el-link>
			</template>
		</template>
	</s-table>

	<detail ref="detailRef" />
</template>

<script setup name="devVislog">
	import logApi from '@/api/dev/logApi'
	import lineChart from './lineChart.vue'
	import pieChart from './pieChart.vue'
	import detail from './detail.vue'
	let searchFormState = reactive({})
	const formRef = ref()
	const table = ref()
	const detailRef = ref()
	const lineChartRef = ref()
	const pieChartRef = ref()

	const visLogType = ref('LOGIN')
	let visLogTypeList = ref([
		{
			label: '登录日志',
			value: 'LOGIN'
		},
		{
			label: '登出日志',
			value: 'LOGOUT'
		}
	])
	const columns = [
		{
			title: '名称',
			dataIndex: 'name'
		},
		{
			title: 'IP地址',
			dataIndex: 'opIp'
		},
		{
			title: '地址',
			dataIndex: 'opAddress'
		},
		{
			title: '浏览器',
			dataIndex: 'opBrowser'
		},
		{
			title: '设备',
			dataIndex: 'opOs'
		},
		{
			title: '时间',
			dataIndex: 'opTime',
			sorter: true
		},
		{
			title: '用户',
			dataIndex: 'opUser'
		},
		{
			title: '操作',
			dataIndex: 'action',
			align: 'center',
			width: '100px'
		}
	]
	// 切换应用标签查询
	const visLogTypeClock = (value) => {
		console.log('visLogTypeClock', value)
		searchFormState.category = value
		table.value.refresh(true)
	}
	// 查询
	const onSearch = () => {
		if (searchFormState.searchKey) {
			table.value.refresh(true)
		}
	}
	const loadData = (parameter) => {
		searchFormState.category = searchFormState.category ? searchFormState.category : visLogType.value
		return logApi.logPage(Object.assign(parameter, searchFormState)).then((data) => {
			return data
		})
	}
	// 清空
	const deleteBatchVisLog = () => {
		const param = {
			category: searchFormState.category ? searchFormState.category : visLogType.value
		}
		logApi.logDelete(param).then(() => {
			table.value.refresh(true)
		})
	}
</script>
