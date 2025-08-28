<template>
	<a-table :columns="columns" :data-source="data" class="a-tbale-class" bordered :pagination="false">
		<template #headerCell="{ column }">
			<template v-if="column.key === 'listenerClassName'">
				<span style="color: #1890ff">{{ column.title }}</span>
			</template>
		</template>
		<template #customFilterDropdown="{ setSelectedKeys, selectedKeys, confirm, clearFilters, column }">
			<div style="padding: 8px">
				<a-input
					ref="searchInput"
					:placeholder="`Search ${column.dataIndex}`"
					:value="selectedKeys[0]"
					style="width: 188px; margin-bottom: 8px; display: block"
					@change="(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])"
					@pressEnter="handleSearch(selectedKeys, confirm, column.dataIndex)"
				/>
				<a-button
					type="primary"
					size="small"
					style="width: 90px; margin-right: 8px"
					@click="handleSearch(selectedKeys, confirm, column.dataIndex)"
				>
					<template #icon><SearchOutlined /></template>
					搜索
				</a-button>
				<a-button size="small" style="width: 90px" @click="handleReset(clearFilters)"> 重置 </a-button>
			</div>
		</template>
		<template #customFilterIcon="{ filtered, column }">
			<search-outlined :style="{ color: filtered ? '#108ee9' : undefined }" v-if="column.key !== 'listenerType'" />
			<!-- 默认情况 -->
			<filter-outlined :style="{ color: filtered ? '#108ee9' : undefined }" v-else />
		</template>
		<template #bodyCell="{ column, text, record }">
			<span v-if="state.searchText && state.searchedColumn === column.dataIndex && column.key !== 'listenerRemark'">
				<template
					v-for="(fragment, i) in text
						.toString()
						.split(new RegExp(`(?<=${state.searchText})|(?=${state.searchText})`, 'i'))"
				>
					<mark v-if="fragment.toLowerCase() === state.searchText.toLowerCase()" :key="i" class="highlight">
						{{ fragment }}
					</mark>
					<template v-else>{{ fragment }}</template>
				</template>
			</span>
			<template v-if="column.dataIndex === 'listenerRemark'">
				<div class="editable-cell" @dblclick="edit(record.id)">
					<div v-if="editableData[record.id]" class="editable-cell-input-wrapper">
						<a-input v-model:value="editableData[record.id].listenerRemark" @pressEnter="save(record.id)" />
						<check-outlined class="editable-cell-icon-check" @click="save(record.id)" />
					</div>
					<div v-else class="editable-cell-text-wrapper">
						{{ text || ' ' }}
						<edit-outlined class="editable-cell-icon" @click="edit(record.id)" />
					</div>
				</div>
			</template>
		</template>
	</a-table>
</template>
<script setup>
	import listenerApi from '@/api/flw/listenerApi.js'
	import { cloneDeep } from 'lodash-es'
	const { listenerPage, editListener } = listenerApi
	const searchInput = ref(null)
	const state = reactive({
		searchText: '',
		searchedColumn: ''
	})
	const columns = [
		{
			name: 'listenerClassName',
			title: '监听器类名',
			dataIndex: 'listenerClassName',
			key: 'listenerClassName',
			width: 280 + 'px',
			customFilterDropdown: true,
			onFilter: (value, record) => {
				return record.listenerClassName.toString().toLowerCase().includes(value.toLowerCase())
			},
			onFilterDropdownVisibleChange: (visible) => {
				if (visible) {
					setTimeout(() => {
						searchInput.value.focus()
					}, 100)
				}
			}
		},
		{
			title: '监听器类型',
			dataIndex: 'listenerType',
			key: 'listenerType',
			width: 230 + 'px',
			filters: [
				{
					text: 'executionListener',
					value: 'executionListener'
				},
				{
					text: 'customEventListener',
					value: 'customEventListener'
				},
				{
					text: 'taskListener',
					value: 'taskListener'
				}
			],
			filterMultiple: true,
			onFilter: (value, record) => {
				if (!record.listenerType) return false
				return record.listenerType.indexOf(value) === 0
			}
		},
		{
			title: '监听器类全路径',
			key: 'listenerClass',
			dataIndex: 'listenerClass'
		},
		{
			title: '监听器备注',
			key: 'listenerRemark',
			dataIndex: 'listenerRemark',
			width: 400,
			customFilterDropdown: true,
			onFilter: (value, record) => {
				if (!record.listenerRemark) return false
				return record.listenerRemark.toString().toLowerCase().includes(value.toLowerCase())
			},
			onFilterDropdownVisibleChange: (visible) => {
				if (visible) {
					setTimeout(() => {
						searchInput.value.focus()
					}, 100)
				}
			}
		}
	]

	const handleSearch = (selectedKeys, confirm, dataIndex) => {
		confirm()
		state.searchText = selectedKeys[0]
		state.searchedColumn = dataIndex
	}
	const handleReset = (clearFilters) => {
		clearFilters({
			confirm: true
		})
		state.searchText = ''
	}
	const total = ref(0)
	const elseParam = reactive({
		// 类型
		listenerType: '',
		// 关键词
		searchKey: ''
	})
	const data = ref([])
	const getPageList = async () => {
		const params = { ...elseParam }
		const res = await listenerPage(params)
		total.value = res.total
		data.value = res.records
	}
	const editableData = reactive({})
	const edit = (id) => {
		editableData[id] = cloneDeep(data.value.filter((item) => id === item.id)[0])
	}
	const save = (id) => {
		const currentData = data.value.filter((item) => id === item.id)[0]
		if (editableData[id].listenerRemark !== currentData.listenerRemark) {
			Object.assign(currentData, editableData[id])
			editListener(currentData)
		}
		delete editableData[id]
	}
	getPageList()
</script>
<style lang="scss" scoped>
	.highlight {
		background-color: rgb(255, 192, 105);
		padding: 0px;
	}
	.a-tbale-class {
		margin: 5px 15px;
		display: fixed;
	}
	:global(.ant-table-tbody > tr > td) {
		padding: 8px 16px;
	}
	.editable-cell {
		width: 100%;
		height: 35px;
		.editable-cell-input-wrapper,
		.editable-cell-text-wrapper {
			padding-right: 24px;
		}

		.editable-cell-text-wrapper {
			padding: 5px 24px 5px 5px;
		}

		.editable-cell-icon,
		.editable-cell-icon-check {
			position: absolute;
			right: 0;
			width: 20px;
			cursor: pointer;
		}

		.editable-cell-icon {
			margin-top: 4px;
			display: none;
		}

		.editable-cell-icon-check {
			line-height: 28px;
		}

		.editable-cell-icon:hover,
		.editable-cell-icon-check:hover {
			color: #108ee9;
		}

		.editable-add-btn {
			margin-bottom: 8px;
		}
	}
	.editable-cell:hover .editable-cell-icon {
		display: inline-block;
	}
</style>
