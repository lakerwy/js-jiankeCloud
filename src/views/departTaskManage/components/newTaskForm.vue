<template>
	<div>
		<div flex="main:justify" v-if="!$attrs.disabled">
			<a-button :disabled="$attrs.disabled" type="primary" style="margin-bottom: 10px" @click="addItem(index)"
				>添加</a-button
			>
			<div flex="">
				<a-button type="primary" style="margin-bottom: 10px" @click="templateDownload">模板下载</a-button>
				<upload-excel :on-success="handleSuccess" />
			</div>
		</div>
		<a-table
			:getPopupContainer="(triggerNode) => triggerNode.parentNode"
			:columns="columns"
			:data-source="taskList"
			bordered
			size="small"
			:pagination="false"
		>
			<template #bodyCell="{ column, record, index }">
				<template v-if="column.dataIndex === 'key'">
					{{ index + 1 }}
				</template>

				<template v-if="column.dataIndex === 'taskName'">
					<a-textarea
						:disabled="$attrs.disabled"
						:auto-size="{ minRows: 2, maxRows: 3 }"
						:bordered="false"
						v-model:value="record.taskName"
					/>
				</template>
				<template v-if="column.dataIndex === 'startDate'">
					<a-date-picker
						:getPopupContainer="(triggerNode) => triggerNode.parentNode"
						:disabled="$attrs.disabled"
						v-model:value="record.startDate"
						value-format="YYYY-MM-DD"
						:bordered="false"
						size="small"
					/>
				</template>
				<template v-if="column.dataIndex === 'endDate'">
					<a-date-picker
						:getPopupContainer="(triggerNode) => triggerNode.parentNode"
						:disabled="$attrs.disabled"
						v-model:value="record.endDate"
						value-format="YYYY-MM-DD"
						:bordered="false"
						size="small"
					/>
				</template>
				<template v-if="column.dataIndex === 'node'">
					<a-textarea
						:disabled="$attrs.disabled"
						:auto-size="{ minRows: 2, maxRows: 5 }"
						:bordered="false"
						v-model:value="record.node"
					/>
				</template>
				<template v-if="column.dataIndex === 'markResult'">
					<a-textarea
						:disabled="$attrs.disabled"
						:auto-size="{ minRows: 2, maxRows: 3 }"
						:bordered="false"
						v-model:value="record.markResult"
					/>
				</template>
				<template v-if="column.dataIndex === 'rate'">
					<a-input-number
						:controls="false"
						id="inputNumber"
						:disabled="$attrs.disabled"
						v-model:value="record.rate"
						:formatter="(value) => `${calcFn.mul(Number(value), 100)}`"
						:parser="(value) => `${calcFn.divide(Number(value), 100)}`"
					/>
				</template>

				<template v-if="column.dataIndex === 'operation' && !$attrs.disabled">
					<span>
						<minus-square-outlined style="cursor: pointer" @click="deleteItem(index)" />
					</span>
				</template>
			</template>
		</a-table>
	</div>
</template>

<script setup>
	import SnowflakeId from 'snowflake-id'
	import { calcFn } from '@/utils/math.js'
	import UploadExcel from '@/components/UploadExcel/index.vue'
	import tool from '@/utils/tool'
	import moment from 'moment'
	import { export_json_to_excel } from '@/utils/export2Excel'
	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})
	const columns = [
		{ title: '序号', dataIndex: 'key', width: '50px', align: 'center', ellipsis: true },
		{ title: '任务标题', dataIndex: 'taskName', width: '120px', ellipsis: true },
		{ title: '开始时间', dataIndex: 'startDate', width: '110px' },
		{ title: '结束时间', dataIndex: 'endDate', width: '110px' },
		{ title: '过程节点', dataIndex: 'node', width: '180px', ellipsis: true },
		{ title: '标志性成果', dataIndex: 'markResult', width: '180px', ellipsis: true },
		{ title: '权重比(%)', dataIndex: 'rate', width: '98px', ellipsis: true, align: 'center' },
		{ title: '操作', dataIndex: 'operation', width: '50px', ellipsis: true }
	]

	const taskList = ref([])
	const addItem = (index) => {
		nextTick(() => {
			taskList.value.push({
				id: snowflake.generate(),
				taskName: '',
				startDate: '',
				endDate: '',
				node: '',
				markResult: '',
				status: '1',
				rate: ''
			})
		})
	}

	const deleteItem = (index) => {
		if (taskList.value.length === 1) {
			return
		}
		nextTick(() => {
			taskList.value.splice(index, 1)
		})
	}
	function idFmt(record) {
		return record.length
	}
	const props = defineProps({
		flwParamList: {
			type: Array,
			default: []
		}
	})
	let firstWatchFlag = ref(true)
	watch(
		() => [...props.flwParamList],
		(newVal, oldVal) => {
			if (newVal && firstWatchFlag.value) {
				nextTick(() => {
					firstWatchFlag.value = false
					taskList.value = newVal
				})
			}
		},
		{ deep: true, immediate: true }
	)
	function handleSuccess({ header, results }) {
		nextTick(() => {
			taskList.value = []
			const mapInfo = {
				任务标题: 'taskName',
				开始时间: 'startDate',
				结束时间: 'endDate',
				过程节点: 'node',
				标志性成果: 'markResult',
				权重比: 'rate'
			}
			const res = results.map((obj) => {
				// obj属性名是中文
				// 1. 取出所有的属性名 ---> 数组
				// 2  循环这个数组
				//    向newObj中补充键值对
				//             键：从中文->英文
				//             值: obj中的值
				const newObj = {}
				// 存储对象每个键为一个数组
				const zhKeys = Object.keys(obj)

				zhKeys.forEach((zhkey) => {
					const enKey = mapInfo[zhkey]
					// if(当前的key是日期相关的，要额外处理)
					newObj[enKey] = obj[zhkey]
					newObj['id'] = snowflake.generate()

					if (enKey === 'rate') {
						newObj[enKey] = newObj[enKey] / 100
					} else {
						newObj[enKey] = obj[zhkey]
					}
				})
				return newObj
			})
			taskList.value = [...res].map((v) => {
				Object.keys(v).forEach((k) => {
					if (k == 'undefined') {
						delete v[k]
					}
				})
				return v
			})
		})
	}
	function templateDownload() {
		const tHeader = ['任务标题', '开始时间', '结束时间', '过程节点', '标志性成果', '权重比']
		export_json_to_excel({
			header: tHeader,
			data: [],
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	onBeforeUnmount(() => {
		nextTick(() => {})
	})
	defineExpose({
		taskList
	})
</script>

<style scoped>
	.editable-row-operations a {
		margin-right: 8px;
	}
</style>
