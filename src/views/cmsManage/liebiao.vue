<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default">
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item label="">
				<el-select v-model="form.type" value-key="" placeholder="请选择类型" clearable filterable @change="query">
					<el-option v-for="item in typeOptions" :key="item.label" :label="item.label" :value="item.label"> </el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>

				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<el-table :data="tableList" border style="width: 100%" @row-dblclick="(row) => toEdit(row.id, 'see')">
			<!-- <el-table-column label="ID" prop="id"> </el-table-column> -->
			<el-table-column label="标题" show-overflow-tooltip>
				<template #default="scope"
					><el-tag v-if="scope.row.isTop == 1" type="danger" effect="dark" style="margin-right: 12px">置顶</el-tag
					>{{ scope.row.title }}</template
				>
			</el-table-column>

			<el-table-column label="类型" prop="type" width="60"> </el-table-column>
			<el-table-column label="发布者" prop="createUserName" width="80"> </el-table-column>
			<el-table-column label="点击量" prop="hits" width="80"> </el-table-column>

			<el-table-column label="发布时间" prop="shelfTimeText" sortable width="160"> </el-table-column>
			<el-table-column label="操作" width="200" fixed="right">
				<template #default="scope">
					<el-button type="primary" @click="leaveFor(scope.row.id)" class="op_button_css">查看</el-button>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
	</div>
</template>

<script setup>
	import router from '@/router'
	import { getCmsArticleListpage } from '@/api/yun/cms'
	import _ from 'lodash'
	import moment from 'moment'
	import sysConfig from '@/config/index'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import { globalStore } from '@/store'

	const store = globalStore()
	// 下拉框
	const typeOptions = ref(tool.dictList('CMSCATE'))
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 0,
		total: 0
	})
	const form = ref({
		keyWord: '',
		type: ''
	})
	function reset() {
		form.value = {
			keyWord: '',
			type: ''
		}
		query()
	}
	async function query() {
		queryParms.page = 0
		await getTableList()
	}
	function sizeChange(e) {
		queryParms.page = 0
		queryParms.size = e
		getTableList()
	}
	function pageChange(e) {
		queryParms.page = e
		getTableList()
	}
	const tableList = ref()
	const userDictionary = ref(tool.data.get('userDictionary'))
	async function getTableList() {
		const ret = await getCmsArticleListpage({
			searchKey: form.value.keyWord || undefined,
			type: form.value.type || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.createUserName = v.createUser ? userDictionary.value[v.createUser]?.name : ''
				v.shelfStatus = v.isShelf ? true : false
				v.shelfTimeText = moment(v.shelfTime).format('YYYY-MM-DD HH:mm')

				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// 跳转
	const leaveFor = (id) => {
		router.push({
			path: '/cms/detail',
			query: {
				id: id
			}
		})
	}
	onMounted(async () => {
		await query()
	})
</script>

<style scoped></style>
