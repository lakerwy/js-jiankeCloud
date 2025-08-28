<template>
	<div>
		<!-- 目标 -->
		<div flex="main:justify" v-if="props.actionType == '目标'">
			<a-button :disabled="props.disabled" type="primary" style="margin-bottom: 10px" @click="addItem(index)"
				>添加</a-button
			>
			<div flex="" v-if="!props.disabled">
				<a-button type="primary" style="margin-bottom: 10px" @click="templateDownload">模板下载</a-button>
				<upload-excel :on-success="handleSuccess" />
			</div>
		</div>
		<!-- 目标 columns1 -->
		<!-- 评分 columns2 -->
		<a-table
			:getPopupContainer="(triggerNode) => triggerNode.parentNode"
			:columns="props.actionType == '目标' ? columns1 : columns2"
			:data-source="taskList"
			bordered
			size="small"
			:pagination="false"
		>
			<template #bodyCell="{ column, record, index }">
				<template v-if="column.dataIndex === 'key'">
					{{ index + 1 }}
				</template>

				<template v-if="column.dataIndex === 'title'">
					<el-input
						type="textarea"
						:autosize="{ minRows: 3 }"
						:disabled="props.disabled || props.actionType == '评分'"
						v-model="record.title"
					></el-input>
				</template>
				<template v-if="column.dataIndex === 'goal'">
					<el-input
						type="textarea"
						:autosize="{ minRows: 3 }"
						:disabled="props.disabled || props.actionType == '评分'"
						v-model="record.goal"
					></el-input>
				</template>
				<template v-if="column.dataIndex === 'rate'">
					<a-input-number
						:min="1"
						:max="100"
						:precision="1"
						:controls="false"
						id="inputNumber"
						:disabled="props.disabled || props.actionType == '评分'"
						v-model:value="record.rate"
					/>
				</template>

				<template v-if="column.dataIndex === 'complete'">
					<el-input
						type="textarea"
						:autosize="{ minRows: 3 }"
						:disabled="props.disabled"
						v-model="record.complete"
						minlength="5"
						style="width: 100%; height: 100%"
						placeholder="请填写不少于五个字"
					></el-input>
				</template>

				<template v-if="column.dataIndex === 'selfScore'">
					<a-input-number
						:max="10"
						:min="0"
						:controls="false"
						:precision="1"
						id="inputNumber"
						:disabled="props.disabled"
						v-model:value="record.selfScore"
						placeholder="请填写"
					/>
				</template>
				<template v-if="column.dataIndex === 'score'">
					<a-input-number
						:max="10"
						:min="0"
						:controls="false"
						:precision="1"
						id="inputNumber"
						:disabled="props.isApproval"
						v-model:value="record.score"
					/>
				</template>

				<template v-if="column.dataIndex === 'operation' && !props.disabled">
					<span>
						<minus-square-outlined style="cursor: pointer" @click="deleteItem(index)" />
					</span>
				</template>
			</template>

			<!-- 评分 -->
			<template #summary v-if="props.actionType == '评分'">
				<a-table-summary-row>
					<a-table-summary-cell :col-span="4" align="center">合计</a-table-summary-cell>
					<a-table-summary-cell>
						<a-typography-text>{{ totalRate }}</a-typography-text>
					</a-table-summary-cell>
					<a-table-summary-cell>
						<a-typography-text>{{ empTaskSelfScore }}</a-typography-text>
					</a-table-summary-cell>
					<a-table-summary-cell>
						<a-typography-text>{{ empTaskScore }}</a-typography-text>
					</a-table-summary-cell>
				</a-table-summary-row>
			</template>
		</a-table>
	</div>
</template>

<script setup>
	import SnowflakeId from 'snowflake-id'
	import { ElMessage } from 'element-plus'
	import { calcFn } from '@/utils/math.js'
	import moment from 'moment'
	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})
	const props = defineProps({
		modelValue: {
			type: Array,
			default: []
		},
		disabled: {
			type: Boolean,
			default: false
		},
		isApproval: {
			type: Boolean,
			default: false
		},
		actionType: {
			type: String,
			default: ''
		}
	})
	const emits = defineEmits(['update:modelValue'])
	const columns1 = [
		{ title: '序号', dataIndex: 'key', width: 25, align: 'center', ellipsis: true },
		{ title: '关键工作事项', dataIndex: 'title', width: 100, ellipsis: true },
		{ title: '目标', dataIndex: 'goal', width: 180, ellipsis: true },
		{ title: '权重(%)', dataIndex: 'rate', width: 43, ellipsis: true },
		{ title: '操作', dataIndex: 'operation', width: 50, ellipsis: true }
	]
	const columns2 = [
		{ title: '序号', dataIndex: 'key', width: 35, align: 'center', ellipsis: true },
		{ title: '关键工作事项', dataIndex: 'title', width: 100, ellipsis: true },
		{ title: '目标', dataIndex: 'goal', width: 150, ellipsis: true },
		{
			title: '完成情况',
			dataIndex: 'complete',
			width: 195,
			ellipsis: true,
			customHeaderCell: () => ({
				style: {
					color: 'red'
				}
			})
		},
		{ title: '权重(%)', dataIndex: 'rate', width: 80, ellipsis: true },
		{
			title: '自评(10)',
			dataIndex: 'selfScore',
			width: 80,
			ellipsis: true,
			customHeaderCell: () => ({
				style: {
					color: 'red'
				}
			})
		},
		{
			title: '评分(10)',
			dataIndex: 'score',
			width: 80,
			ellipsis: true,
			customHeaderCell: () => ({
				style: {
					color: !props.isApproval ? 'red' : ''
				}
			})
		}
	]
	const empTaskSelfScore = ref()
	const empTaskScore = ref()
	const totalRate = ref()
	const taskList = ref([])
	watch(
		() => props.modelValue,
		(newValue, oldValue) => {
			taskList.value = [...newValue]
		},
		{ deep: true, immediate: true }
	)
	const addItem = (index) => {
		if (taskList.value.length >= 10) {
			ElMessage.warning('最多添加10条')
			return
		}
		nextTick(() => {
			taskList.value.push({
				id: snowflake.generate(),
				title: '',
				goal: '',
				rate: null,
				complete: '',
				selfScore: null,
				score: null
			})
			emits('update:modelValue', taskList.value)
		})
	}

	const deleteItem = (index) => {
		if (taskList.value.length === 1) {
			return
		}
		nextTick(() => {
			taskList.value.splice(index, 1)
			emits('update:modelValue', taskList.value)
		})
	}

	watch(
		() => taskList.value,
		(newValue, oldValue) => {
			if (taskList.value && taskList.value.length > 0) {
				totalRate.value = taskList.value.reduce((total, item) => {
					return total + item.rate
				}, 0)
				if (props.actionType == '评分') {
					empTaskSelfScore.value = taskList.value
						.reduce((total, item) => {
							return total + calcFn.mul(Number(item.selfScore), calcFn.divide(Number(item.rate), 100)) * 10
						}, 0)
						.toFixed(1)
					empTaskScore.value = taskList.value
						.reduce((total, item) => {
							return total + calcFn.mul(Number(item.score), calcFn.divide(Number(item.rate), 100)) * 10
						}, 0)
						.toFixed(1)
					totalRate.value = taskList.value.reduce((total, item) => {
						return total + item.rate
					}, 0)
				} else {
				}
			}
		},
		{ deep: true, immediate: true }
	)
	import { export_json_to_excel } from '@/utils/export2Excel'
	function templateDownload() {
		const tHeader = ['关键工作事项', '目标', '权重']
		export_json_to_excel({
			header: tHeader,
			data: [],
			filename: `员工季度目标模板-${moment().format('YYYYMMDD')}`
		})
	}
	function handleSuccess({ header, results }) {
		nextTick(() => {
			taskList.value = []
			const mapInfo = {
				关键工作事项: 'title',
				目标: 'goal',
				权重: 'rate'
			}
			const res = results.map((obj) => {
				const newObj = {}
				// 存储对象每个键为一个数组
				const zhKeys = Object.keys(obj)
				zhKeys.forEach((zhkey) => {
					const enKey = mapInfo[zhkey]
					// if(当前的key是日期相关的，要额外处理)
					newObj[enKey] = obj[zhkey]
					newObj['id'] = snowflake.generate()
				})
				return newObj
			})
			taskList.value = [...res]
		})
	}
	onMounted(() => {})
	defineExpose({
		taskList,
		empTaskSelfScore,
		empTaskScore,
		totalRate
	})
</script>

<style scoped lang="scss">
	.editable-row-operations a {
		margin-right: 8px;
	}
</style>
