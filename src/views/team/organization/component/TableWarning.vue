<template>
	<div class="p-4">
		<el-form :model="form" inline class="relative">
			<el-form-item>
				<el-select v-model="form.assName" placeholder="考核指标" clearable @change="query">
					<el-option
						v-for="(item, index) in indicatorOption"
						:key="index"
						:label="item.label"
						:value="item.value"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-select v-model="form.month" filterable placeholder="请选择月份" clearable @change="query">
					<el-option v-for="item in monthEnum" :key="item" :label="item + '月'" :value="item" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-text type="info">{{ warnText }}</el-text>
			</el-form-item>
			<el-text class="absolute right-1 top-1 cursor-pointer" type="primary" @click="() => tableRef.toExcel()"
				>导出excel</el-text
			>
		</el-form>
		<JkNewTable
			ref="tableRef"
			:columns="Columuns"
			:queryApi="teamSummaryApi.orgDetail"
			:queryParms="form"
			:row-style="getRowStyle"
		>
		</JkNewTable>
	</div>
</template>

<script setup name="TableWarning" lang="jsx">
	import teamSummaryApi from '@/api/team/teamSummaryApi'
	import { indicatorOption } from '@/utils/constants'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { monthEnum } from '@/utils/constants'
	import LightText from '../../company/component/LightText.vue'

	const getRowStyle = (scope) => {
		if (scope.row.compWarning == '红灯预警') {
			return { backgroundColor: '#FFF3F3' }
		} else if (scope.row.compWarning == '黄灯预警') {
			return { backgroundColor: '#FFFBF2' }
		}
		return {} // 默认不设置样式
	}

	const props = defineProps({
		assYear: {
			type: String,
			default: ''
		},
		id: {
			type: String,
			default: ''
		},
		orgId: {
			type: String,
			default: ''
		}
	})

	const form = reactive({
		assYear: props.assYear,
		id: props.id
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '月份',
			prop: 'month',
			render: (h, scope) => {
				return scope.row.assYear + '-' + scope.row.month
			},
			excelFmt: (val, row) => {
				return row.assYear + '-' + row.month
			}
		},
		{
			label: '完成值预警',
			prop: 'compWarning',
			render: (h, scope) => {
				if (scope.row.compWarning) return <LightText text={scope.row.compWarning} />
			}
		},
		{
			label: '考核指标',
			prop: 'assName'
		},
		{
			label: '考核细则',
			prop: 'assRule',
			width: 300
		},
		{
			label: '评分标准',
			prop: 'standard',
			width: 300
		},
		{
			label: '权重',
			prop: 'weight',
			render: (h, scope) => (scope.row.weight ? scope.row.weight + '%' : scope.row.weight)
		},
		{
			label: '目标值',
			prop: 'goalValue',
			render: (h, scope) => (scope.row.goalValue ? scope.row.goalValue + '万元' : scope.row.goalValue)
		},
		{
			label: '实际完成值（累计）',
			prop: 'compValueTotal',
			render: (h, scope) => (scope.row.compValueTotal ? scope.row.compValueTotal + '万元' : scope.row.compValueTotal)
		},
		{
			label: '得分',
			prop: 'score'
		},
		{
			label: '进度',
			prop: 'progress',
			width: 150,
			render: (h, scope) => {
				return <el-progress percentage={scope.row.progress || 0} />
			}
		}
	])
	function query() {
		nextTick(() => {
			tableRef.value.getList()
		})
	}
	const warnText = ref('')
	async function getWarnText() {
		let res = await teamSummaryApi.orgDataUpdateTime({
			assYear: props.assYear,
			orgId: props.orgId
		})
		if (res.code === 200) {
			warnText.value = res.data.desc
		}
	}
	getWarnText()
</script>

<style scoped lang="scss"></style>
