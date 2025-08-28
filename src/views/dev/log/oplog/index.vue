<template>
	<el-row :gutter="10" class="mb-2">
		<el-col :span="16">
			<el-card :bordered="false" title="周统计">
				<columnChart />
			</el-card>
		</el-col>
		<el-col :span="8">
			<el-card :bordered="false" title="总比例">
				<pieChart />
			</el-card>
		</el-col>
	</el-row>

	<s-table ref="table" :columns="columns" :data="loadData" bordered :row-key="(record) => record.id">
		<template #operator class="table-operator">
			<el-form ref="formRef" name="advanced_search" :model="searchFormState" class="ant-advanced-search-form">
				<el-space>
					<el-radio-group v-model="opLogType" type="primary">
						<el-radio-button label="操作日志" value="OPERATE" @click="opLogTypeClock('OPERATE')" />
						<el-radio-button label="异常日志" value="EXCEPTION" @click="opLogTypeClock('EXCEPTION')" />
					</el-radio-group>
					<el-input
						v-model="searchFormState.searchKey"
						placeholder="请输入名称关键字"
						enter-button
						clearable
						@input="onSearch"
					/>
					<el-date-picker v-model="searchFormState.startTime" type="date" placeholder="开始日期" /> -
					<el-date-picker v-model="searchFormState.endTime" type="date" placeholder="结束日期" />
					<el-button type="primary" @click="onSearch">搜索</el-button>
					<!-- <el-popconfirm title="确定清空操作与异常日志吗？" @confirm="deleteBatchVisLog()">
						<template #reference><el-button type="danger"> 清空 </el-button></template>
					</el-popconfirm> -->
				</el-space>
			</el-form>
		</template>
		<template #bodyCell="{ column, record }">
			<template v-if="column.dataIndex === 'className'">
				<ellipsis :length="70" tooltip>
					{{ record.className }}
				</ellipsis>
			</template>
			<template v-if="column.dataIndex === 'methodName'">
				<ellipsis :length="20" tooltip>
					{{ record.methodName }}
				</ellipsis>
			</template>
			<template v-if="column.dataIndex === 'action'">
				<el-space>
					<a @click="detailRef.onOpen(record)">详情</a>
				</el-space>
			</template>
		</template>
	</s-table>

	<detail ref="detailRef" />
</template>

<script setup name="devOplog">
	import logApi from '@/api/dev/logApi'
	import columnChart from './columnChart.vue'
	import pieChart from './pieChart.vue'
	import detail from './detail.vue'
	import moment from 'moment'

	let searchFormState = reactive({})
	const formRef = ref()
	const table = ref()
	const detailRef = ref()
	const opLogType = ref('OPERATE')
	let opLogTypeList = ref([
		{
			label: '操作日志',
			value: 'OPERATE'
		},
		{
			label: '异常日志',
			value: 'EXCEPTION'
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
			title: '类名称',
			dataIndex: 'className'
		},
		{
			title: '方法名称',
			dataIndex: 'methodName'
		},
		{
			title: '操作时间',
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
	const opLogTypeClock = (value) => {
		searchFormState.category = value
		table.value.refresh(true)
	}
	// 查询
	const onSearch = () => {
		table.value.refresh(true)
	}
	const loadData = (parameter) => {
		searchFormState.category = searchFormState.category ? searchFormState.category : opLogType.value
		searchFormState.startTime = searchFormState.startTime
			? moment(searchFormState.startTime).format('YYYY-MM-DD')
			: undefined
		searchFormState.endTime = searchFormState.endTime
			? moment(searchFormState.endTime).endOf('day').format('YYYY-MM-DD HH:mm:ss')
			: undefined

		return logApi.logPage(Object.assign(parameter, searchFormState)).then((data) => {
			return data
		})
	}
	// 清空
	const deleteBatchOpLog = () => {
		const param = {
			category: searchFormState.category ? searchFormState.category : opLogType.value
		}
		logApi.logDelete(param).then(() => {
			table.value.refresh(true)
		})
	}
</script>
