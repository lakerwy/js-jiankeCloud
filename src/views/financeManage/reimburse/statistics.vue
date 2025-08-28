<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-date-picker v-model="form.yearMonth" type="month" placeholder="选择月份" />
			</el-form-item>

			<el-form-item label="">
				<el-select clearable v-model="form.type" placeholder="请选择费用类型" filterable value-key="id">
					<el-option label="费用报销单" value="FEE"></el-option>
					<el-option label="差旅费用报销单" value="TRAVEL"></el-option>
					<el-option label="借支单" value="DEBIT"></el-option>
				</el-select>
			</el-form-item>

			<el-form-item label="">
				<el-select clearable v-model="form.unit" placeholder="请选择单位" filterable value-key="id">
					<el-option v-for="item in unitOptions" :key="item.id" :label="item.dictLabel" :value="item.name"></el-option>
				</el-select>
			</el-form-item>

			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入职员姓名"></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>

				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<JKTable
			ref="tableRef"
			:isSerial="false"
			:columns="Columuns"
			:jkConfig="{ isPageable: false }"
			:loadData="loadData"
			:span-method="spanMethod"
		>
		</JKTable>
	</div>
</template>

<script setup>
	import dictApi from '@/api/dev/bizDictApi'
	import expApi from '@/api/finance/expApi'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import _ from 'lodash'

	import { useRoute } from 'vue-router'
	const route = useRoute()

	// -----------------------检索部分开始--------------------------
	const unitOptions = ref([{ id: '全部', dictLabel: '全部', name: '' }])
	unitOptions.value = unitOptions.value.concat(tool.dictTypeList('CORP-CODE'))

	const userInfo = ref(tool.data.get('USER_INFO'))
	const drawer = ref(false)
	const tableRef = ref()
	const total = ref(0)
	const formData = ref({})
	const Columuns = ref([
		{
			label: '单位',
			prop: 'unit'
		},
		{
			label: '报销人',
			prop: 'exptor'
		},
		{
			label: '日期',
			prop: 'expDate'
		},
		{
			label: '费用报销金额（总计）',
			prop: 'lowFeeTotal'
		},
		{
			label: '本月职员总计报销金额',
			prop: 'empTotal'
		},
		{
			label: '本月单位总计报销金额',
			prop: 'unitTotal'
		}
	])

	const form = ref({
		searchKey: '',
		type: 'FEE',
		yearMonth: moment().format('YYYY-MM-DD HH:mm:ss'),
		unit: ''
	})

	const tabelList = ref([])
	const unitDataList = ref([])

	const unitCounts = ref({})
	// table 数据
	async function loadData(parameter) {
		let month = form.value.yearMonth ? moment(form.value.yearMonth).format('YYYY-MM') : ''

		let data = {
			searchKey: form.value.searchKey || undefined,
			type: form.value.type || undefined,
			yearMonth: month || undefined,
			unit: form.value.unit || undefined
		}

		return expApi
			.totalPage(
				Object.assign(parameter, {
					...data
				})
			)
			.then((ret) => {
				let res = {
					records: ret.data || [],
					size: 1000,
					total: ret?.data?.length || 0
				}

				tabelList.value = ret.data
				const groupedData = _.groupBy(ret.data, 'unit')

				unitCounts.value = _.mapValues(groupedData, (group) => group.length)

				return res
			})
	}

	function spanMethod({ row, column, rowIndex, columnIndex }) {
		// 上一行数据
		const prevRow = tabelList.value[rowIndex - 1] //上一行数据
		const unitArray = ['单位', '本月单位总计报销金额']
		const personArray = ['报销人', '本月职员总计报销金额']
		// 合并单位
		if (unitArray.includes(column.label)) {
			if (prevRow && prevRow['unit'] == row['unit']) {
				return [0, 0]
			} else {
				return [unitCounts.value[row['unit']], 1]
			}
		}

		// 合并人
		if (personArray.includes(column.label)) {
		}
	}
	// -----------------------检索部分结束--------------------------

	function reset() {
		form.value = {
			searchKey: '',
			type: 'FEE',
			yearMonth: moment().format('YYYY-MM-DD HH:mm:ss'),
			unit: ''
		}
		tableRef.value.refresh()
	}

	async function query() {
		tableRef.value.refresh()
	}

	async function resetInfo() {
		formData.value = {}

		drawer.value = false
	}

	onMounted(async () => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
