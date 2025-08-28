<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="" size="default">
				<el-date-picker
					v-model="form.timeRange"
					type="daterange"
					range-separator="至"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item label="" size="default">
				<el-input v-model="form.title" clearable placeholder="请输入标题"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<!--				<el-button type="primary"plain @click="toExcel">导出Excel</el-button>-->
			</el-form-item>
		</el-form>
		<JKTable
			class="mt-1"
			ref="tableRef"
			:columns="Columuns"
			:loadData="loadData"
			:jkConfig="{ isPageable: true, isToExcel: false }"
		>
			<template #controls="scope">
				<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">查看</el-button>
				<!--								<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css">删除</el-button>-->
			</template>
		</JKTable>
		<ClarifyDrawer
			ref="clarifyDrawerRef"
			:actionType="actionType"
			:clarifyFormData="clarifyFormData"
			@freshData="freshData"
		/>
	</div>
</template>

<script setup>
	import ClarifyDrawer from '../components/ClarifyDrawer.vue'
	import clarifyApi from '@/api/recruitment/clarifyAip'
	import moment from 'moment'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { useRoute } from 'vue-router'
	import { nextTick } from 'vue'

	const route = useRoute()
	const bidType = route.meta.title
	/*------检索部分-------*/
	const form = reactive({
		title: '',
		timeRange: []
	})
	const Columuns = ref([
		{
			type: 'index',
			width: '60',
			label: '序号'
		},
		{
			label: '标题',
			prop: 'title'
		},
		{
			label: '澄清公告发布时间',
			prop: 'publishTime'
		},
		{
			label: '上级公告',
			prop: 'noticeTitle'
		},
		{
			label: '上级公告发布时间',
			prop: 'noticePublishTime'
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200
		}
	])
	function timeFmt(time, isEnd) {
		if (!time) return undefined // 提前返回undefined
		if (isEnd) return moment(time).format('YYYY-MM-DD') + ' 23:59:59'
		return moment(time).format('YYYY-MM-DD HH:mm:ss')
	}
	function loadData(parameter) {
		let formFmt = {
			...form,
			type: bidType,
			startPublishTime: timeFmt(form.timeRange[0]),
			endPublishTime: timeFmt(form.timeRange[1], true)
		}
		delete formFmt.timeRange
		return clarifyApi.page(Object.assign(parameter, formFmt)).then((ret) => {
			let res = ret.data
			return res
		})
	}
	const tableRef = ref()
	function query() {
		tableRef.value.refresh()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.refresh(true)
	}
	const { del } = useDelete(clarifyApi.delete, query)
	// -----------------------抽屉部分--------------------------
	const actionType = ref()
	const clarifyFormData = ref({})

	const clarifyDrawerRef = ref(null)
	function add() {
		clarifyFormData.value = {}
		nextTick(() => {
			actionType.value = ''
			clarifyDrawerRef.value.drawer = true
		})
	}
	async function toEdit(row, type) {
		clarifyFormData.value = {
			...row
		}
		actionType.value = type
		clarifyDrawerRef.value.drawer = true
	}
	function freshData() {
		actionType.value = 'see'
		query()
	}
	onMounted(async () => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped></style>
