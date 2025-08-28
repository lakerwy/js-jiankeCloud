<template>
	<div>
		<a-space direction="horizontal" size="middle" style="margin-bottom: 20px">
			<a-select
				style="width: 200px"
				show-search
				:filter-option="filterOption"
				v-model:value="searchValue"
				label-in-value
				:options="deptOptions"
				@change="selectChange"
			></a-select>
			<a-button type="primary" plain @click="toExcel">导出Excel</a-button>
			<a-button @click="resetBtn">重置</a-button>
		</a-space>
	</div>
	<div>
		<a-table :columns="columns" :data-source="dataSource" :pagination="false" />
	</div>
</template>

<script setup>
	import { h } from 'vue'
	import { SearchOutlined } from '@ant-design/icons-vue'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import statsApi from '@/api/hr/statsApi'
	import { useGlobalStore } from '@/store/global'
	import moment from 'moment'
	// 对应关系
	const tableCorrespondence = {
		dept: '部门/分公司',
		countNum: '人数',
		countBoy: '男',
		countGirl: '女',
		countDoctor: '博士',
		countMaster: '硕士',
		countBachelor: '本科',
		countAssociate: '专科及以下',
		countAge1: '28岁以下',
		countAge2: '28-35岁',
		countAge3: '35-45岁',
		countAge4: '45岁以上',
		countWorkAge1: '一年以下',
		countWorkAge2: '1-3年',
		countWorkAge3: '3-5年',
		countWorkAge4: '5年及以上'
	}
	const searchValue = ref()
	const { deptDictionary } = useGlobalStore()
	const { getStats } = statsApi
	const totalInfo = ref({})
	const selectValue = ref('')
	const columns = ref([])
	const dataSource = ref([])
	const deptOptions = ref([])
	// 获取人事月报表数据
	const getStatsResult = async () => {
		const result = await getStats()
		totalInfo.value = result
		totalInfo.value[0].dept = 'Null'
		totalInfo.value.forEach((depItem) => {
			dataSource.value.push({ ...depItem })
		})
	}
	const getSearchResult = async (id) => {
		const result = await getStats({ deptId: id })
		dataSource.value = []
		result.forEach((depItem) => {
			dataSource.value.push({ ...depItem })
		})
	}
	const query = () => {
		getStatsResult()
	}
	// 下拉框回调函数,res值为对象包括部门id以及name
	function selectChange(res) {
		selectValue.value = {
			id: res.value,
			name: res.label
		}
		getSearchResult(searchValue.value.value)
	}
	const filterOption = (input, option) => {
		return option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0
	}
	// 按钮回调函数
	function searchBtn() {
		getSearchResult(selectValue.value.id)
	}
	function resetBtn() {
		searchValue.value = ''
		totalInfo.value.forEach((depItem) => {
			dataSource.value.push({ ...depItem })
		})
	}
	// 导出Excel
	function toExcel() {
		const tHeader = Object.values(tableCorrespondence)
		const data = []
		dataSource.value.forEach((item) => {
			const value = Object.values(item)
			value.shift()
			data.push(value)
		})
		const time = moment().format('YYYYMMDD')
		export_json_to_excel({
			header: tHeader, //表头
			data, //具体数据,二维数组
			filename: 'excel-list' + time, //非必填
			autoWidth: true, //非必填
			bookType: 'xlsx' //非必填
		})
	}
	// 设置表格的列名
	function setTable() {
		for (let item in tableCorrespondence) {
			if (item == 'dept') {
				columns.value.push({
					title: tableCorrespondence[item],
					dataIndex: item,
					key: item,
					sorter: false
				})
			} else {
				columns.value.push({
					title: tableCorrespondence[item],
					dataIndex: item,
					key: item,
					sorter: {
						compare: (a, b) => a[item] - b[item]
					}
				})
			}
		}
	}
	// 设置下拉框的选项
	function setSelectOption() {
		for (let deptId in deptDictionary) {
			deptOptions.value.push({
				value: deptId,
				label: deptDictionary[deptId].name
			})
		}
	}
	onMounted(() => {
		query()
		setTable()
		setSelectOption()
	})
	onBeforeMount(() => {
		selectValue.value = ''
	})
</script>
